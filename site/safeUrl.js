// db(共有データ)から来るURLは信頼できない値として扱う。
// http/https/dataスキームだけを許可し、javascript: 等のリンク注入を防ぐ純粋関数。
function safeUrl(url) {
  if (typeof url !== 'string') return '';
  var trimmed = url.trim();
  if (/^(https?:|data:)/i.test(trimmed)) return trimmed;
  if (trimmed.indexOf('/_blob/') === 0) return trimmed;
  return '';
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { safeUrl };
}
if (typeof window !== 'undefined') {
  window.safeUrl = safeUrl;
}
