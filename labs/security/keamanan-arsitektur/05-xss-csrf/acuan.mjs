const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

export function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (character) => entities[character]);
}

export function renderNote({ author, text }) {
  return `<li title="${escapeHtml(author)}">${escapeHtml(text)}</li>`;
}

export function isTrustedRequest(method, origin, allowedOrigin) {
  if (["GET", "HEAD", "OPTIONS"].includes(method)) return true;
  return origin === allowedOrigin;
}
