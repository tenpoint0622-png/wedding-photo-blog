// postDateの昇順で並べたときの、前後の記事を返す純粋関数。
function getPrevNext(posts, currentId) {
  var sorted = (posts || []).slice().sort(function (a, b) {
    return new Date(a.postDate) - new Date(b.postDate);
  });
  var index = sorted.findIndex(function (p) { return p.id === currentId; });
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? sorted[index - 1] : null,
    next: index < sorted.length - 1 ? sorted[index + 1] : null
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { getPrevNext };
}
if (typeof window !== 'undefined') {
  window.getPrevNext = getPrevNext;
}
