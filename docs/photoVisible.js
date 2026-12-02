// 写真未設定のブロックを、プレビュー時だけ仮枠として見せるための純粋関数。
// 公開時(isPreview=false)はURLが無ければ何も表示しない。
function shouldRenderPhoto(url, isPreview) {
  if (typeof url === 'string' && url.trim() !== '') return true;
  return !!isPreview;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { shouldRenderPhoto };
}
if (typeof window !== 'undefined') {
  window.shouldRenderPhoto = shouldRenderPhoto;
}
