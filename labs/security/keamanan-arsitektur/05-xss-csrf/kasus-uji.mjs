import assert from "node:assert/strict";
import test from "node:test";

export function check({ escapeHtml, renderNote, isTrustedRequest }) {
  const home = "http://localhost:3000";
  test("lima karakter khusus diganti", () => {
    assert.equal(escapeHtml(`&<>"'`), "&amp;&lt;&gt;&quot;&#39;");
  });
  test("semua kemunculan diganti dan & tidak diganti dua kali", () => {
    assert.equal(escapeHtml("<<a>>"), "&lt;&lt;a&gt;&gt;");
    assert.equal(escapeHtml("a & b < c"), "a &amp; b &lt; c");
  });
  test("teks biasa tidak berubah", () => {
    assert.equal(escapeHtml("Suhu 25 derajat"), "Suhu 25 derajat");
  });
  test("tag di isi catatan tampil sebagai teks", () => {
    assert.equal(
      renderNote({ author: "Nina", text: "<img src=x onerror=alert(1)>" }),
      '<li title="Nina">&lt;img src=x onerror=alert(1)&gt;</li>',
    );
  });
  test("nama tidak bisa keluar dari atribut", () => {
    assert.equal(
      renderNote({ author: '" onmouseover="alert(1)', text: "halo" }),
      '<li title="&quot; onmouseover=&quot;alert(1)">halo</li>',
    );
  });
  test("permintaan baca boleh dari mana saja", () => {
    assert.equal(isTrustedRequest("GET", undefined, home), true);
    assert.equal(isTrustedRequest("HEAD", "https://lain.test", home), true);
  });
  test("perubahan hanya dari asal yang sama persis", () => {
    assert.equal(isTrustedRequest("POST", home, home), true);
    for (const origin of ["https://lain.test", `${home}.lain.test`, "http://localhost:3001", "null", undefined]) {
      assert.equal(isTrustedRequest("POST", origin, home), false, `origin ${origin}`);
      assert.equal(isTrustedRequest("DELETE", origin, home), false, `origin ${origin}`);
    }
  });
}
