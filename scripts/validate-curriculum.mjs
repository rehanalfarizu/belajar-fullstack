import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { parse as parseJavaScript } from "@babel/parser";
import { parse as parseYaml } from "yaml";

const root = process.cwd();
const verbose = process.argv.includes("--verbose");
const ignoredDirectories = new Set([
  ".git",
  "node_modules",
  "dist",
  "build",
  "coverage",
  "vendor",
  "target",
  // Arsip berisi materi lama yang tidak dipakai; tautannya boleh rusak.
  "_arsip",
]);
const sourceExtensions = new Set([".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs"]);
const vueExtensions = new Set([".vue"]);
const markdownExtensions = new Set([".md"]);
const htmlExtensions = new Set([".html"]);
const yamlExtensions = new Set([".yml", ".yaml"]);
const jsonExtensions = new Set([".json"]);

const errors = [];
const warnings = [];
const statistics = {
  files: 0,
  lines: 0,
  markdown: 0,
  source: 0,
  vue: 0,
  html: 0,
};

function relative(filePath) {
  return path.relative(root, filePath) || ".";
}

function lineNumberAt(text, index) {
  return text.slice(0, index).split("\n").length;
}

function walk(directory) {
  const entries = fs.readdirSync(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (entry.isDirectory() && ignoredDirectories.has(entry.name)) continue;

    const absolute = path.join(directory, entry.name);
    if (absolute === path.join(root, "progress", "workspace", "praktik")) continue;
    if (entry.isDirectory()) {
      files.push(...walk(absolute));
    } else if (entry.isFile()) {
      files.push(absolute);
    }
  }

  return files;
}

function validateJavaScript(filePath, text) {
  statistics.source += 1;
  // File soal yang sengaja belum sah (latihan memperbaiki sintaks) diberi penanda ini.
  if (text.includes("@sengaja-rusak")) return;

  try {
    parseJavaScript(text, {
      sourceType: "unambiguous",
      allowAwaitOutsideFunction: true,
      errorRecovery: false,
      plugins: [
        "jsx",
        "classProperties",
        "classPrivateProperties",
        "classPrivateMethods",
        "dynamicImport",
        "importMeta",
        "topLevelAwait",
        "typescript",
      ],
    });
  } catch (error) {
    const location = error.loc ? `:${error.loc.line}:${error.loc.column + 1}` : "";
    errors.push(`${relative(filePath)}${location} — sintaks tidak valid: ${error.message}`);
  }
}

function validateVue(filePath, text) {
  statistics.vue += 1;
  const scriptPattern = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
  const scripts = [...text.matchAll(scriptPattern)];

  if (scripts.length === 0) {
    warnings.push(`${relative(filePath)} — Vue SFC tidak memiliki <script>`);
  }

  for (const script of scripts) {
    validateJavaScript(filePath, script[1]);
  }

  if (!/<template\b[^>]*>[\s\S]*<\/template>/i.test(text)) {
    warnings.push(`${relative(filePath)} — Vue SFC tidak memiliki <template>`);
  }
}

function validateMarkdown(filePath, text) {
  statistics.markdown += 1;
  const linkPattern = /!?\[[^\]]*\]\(([^)]+)\)/g;

  for (const match of text.matchAll(linkPattern)) {
    let target = match[1].trim().replace(/^<|>$/g, "");
    if (
      !target ||
      /^(?:https?:|mailto:|tel:|data:|#)/i.test(target) ||
      target.includes("://")
    ) {
      continue;
    }

    target = target.split("#")[0].split("?")[0];
    try {
      target = decodeURIComponent(target);
    } catch {
      errors.push(
        `${relative(filePath)}:${lineNumberAt(text, match.index)} — URL lokal tidak valid: ${match[1]}`,
      );
      continue;
    }

    const resolved = path.resolve(path.dirname(filePath), target);
    if (!fs.existsSync(resolved)) {
      errors.push(
        `${relative(filePath)}:${lineNumberAt(text, match.index)} — tautan lokal tidak ditemukan: ${match[1]}`,
      );
    }
  }
}

function validateHtml(filePath, text) {
  statistics.html += 1;

  if (!/<!doctype html>/i.test(text)) {
    warnings.push(`${relative(filePath)} — tidak memiliki <!DOCTYPE html>`);
  }

  if (/<html\b/i.test(text) && !/<html\b[^>]*\blang=["'][^"']+["']/i.test(text)) {
    warnings.push(`${relative(filePath)} — elemen <html> tidak memiliki atribut lang`);
  }
}

function validateYaml(filePath, text) {
  try {
    parseYaml(text);
  } catch (error) {
    errors.push(`${relative(filePath)} — YAML tidak valid: ${error.message}`);
  }
}

function validateJson(filePath, text) {
  try {
    JSON.parse(text);
  } catch (error) {
    errors.push(`${relative(filePath)} — JSON tidak valid: ${error.message}`);
  }
}

function validateUnexpectedCharacters(filePath, text) {
  if (!/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(text)) return;

  const allowedContexts = [
    /Hello,? 世界/u,
    /["']中文["']/u,
    /karakter seperti ["'][^"']*中/u,
  ];

  const lines = text.split("\n");
  lines.forEach((line, index) => {
    if (
      /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(line) &&
      !allowedContexts.some((pattern) => pattern.test(line))
    ) {
      warnings.push(
        `${relative(filePath)}:${index + 1} — periksa karakter CJK yang mungkin tidak disengaja`,
      );
    }
  });
}

function validateCurriculumDirectories() {
  const required = [
    "START-HERE.md", "CURRICULUM.md", "LEARNING-ROADMAP.md", "LEARNING-RULES.md",
    "academy/curriculum/catalog.json", "academy/prerequisites/README.md",
    "academy/learning-paths/README.md", "academy/assessments/README.md",
    "docs/README.md", "lessons/README.md", "labs/README.md", "projects/README.md",
    "assessments/README.md", "troubleshooting/README.md", "templates/README.md",
    "career/README.md", "progress/README.md", "tools/README.md",
  ];
  for (const entry of required) {
    if (!fs.statSync(path.join(root, entry), { throwIfNoEntry: false })?.isFile()) {
      errors.push(entry + " — berkas utama akademi tidak ditemukan");
    }
  }
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (entry.isDirectory() && /^(?:level-[0-5]-|modul-)/.test(entry.name)) {
      errors.push(entry.name + " — materi harus berada di struktur akademi");
    }
  }
}

const binaryExtensions = new Set([
  ".png", ".jpg", ".jpeg", ".gif", ".webp", ".avif", ".ico",
  ".mp3", ".mp4", ".webm", ".ogg", ".wav", ".pdf", ".zip", ".gz",
]);

const files = walk(root);

for (const filePath of files) {
  const extension = path.extname(filePath).toLowerCase();
  // file media (gambar, audio, video) bukan teks, jangan dibaca sebagai UTF-8
  if (binaryExtensions.has(extension)) continue;
  const text = fs.readFileSync(filePath, "utf8");

  statistics.files += 1;
  statistics.lines += text === "" ? 0 : text.split("\n").length;

  if (sourceExtensions.has(extension)) validateJavaScript(filePath, text);
  if (vueExtensions.has(extension)) validateVue(filePath, text);
  if (markdownExtensions.has(extension)) validateMarkdown(filePath, text);
  if (htmlExtensions.has(extension)) validateHtml(filePath, text);
  if (yamlExtensions.has(extension)) validateYaml(filePath, text);
  if (jsonExtensions.has(extension)) validateJson(filePath, text);

  if (!filePath.includes(`${path.sep}scripts${path.sep}`)) {
    validateUnexpectedCharacters(filePath, text);
  }
}

validateCurriculumDirectories();

console.log("Validasi Akademi Rekayasa Perangkat Lunak");
console.log(
  `Berkas: ${statistics.files} | Baris: ${statistics.lines} | Markdown: ${statistics.markdown} | Skrip: ${statistics.source} | Vue: ${statistics.vue} | HTML: ${statistics.html}`,
);

if (errors.length > 0) {
  console.error(`\nGALAT (${errors.length})`);
  errors.forEach((error) => console.error(`- ${error}`));
}

if (warnings.length > 0 && (verbose || errors.length === 0)) {
  console.warn(`\nPERINGATAN (${warnings.length})`);
  warnings.forEach((warning) => console.warn(`- ${warning}`));
}

if (errors.length === 0) {
  console.log("\nLULUS — tidak ada galat struktural.");
}

process.exitCode = errors.length > 0 ? 1 : 0;
