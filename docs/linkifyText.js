// 本文中のhttp/https URLをリンクパーツに分解する純粋関数。
// 原稿の文言(文字そのもの)は一切変えず、表示時にURLだけをaタグ化するために使う。
var TRAILING_PUNCTUATION = /[)\]}、。，,.!?」』》】＞>"'\s]+$/;

function linkifyText(text) {
  if (typeof text !== 'string' || text === '') return [];

  var parts = [];
  var urlPattern = /https?:\/\/[^\s]+/g;
  var lastIndex = 0;
  var match;

  while ((match = urlPattern.exec(text)) !== null) {
    var raw = match[0];
    var trimmed = raw.replace(TRAILING_PUNCTUATION, '');
    if (trimmed === '') continue;

    var start = match.index;
    var end = start + trimmed.length;

    if (start > lastIndex) {
      parts.push({ type: 'text', value: text.slice(lastIndex, start) });
    }
    parts.push({ type: 'link', value: trimmed, url: trimmed });
    lastIndex = end;
    urlPattern.lastIndex = end;
  }

  if (lastIndex < text.length) {
    parts.push({ type: 'text', value: text.slice(lastIndex) });
  }

  if (parts.length === 0) {
    parts.push({ type: 'text', value: text });
  }

  return parts;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { linkifyText };
}
if (typeof window !== 'undefined') {
  window.linkifyText = linkifyText;
}
