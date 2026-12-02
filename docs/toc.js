// 記事本文のheadingブロックから目次(id/labelの配列)を組み立てる純粋関数。
function buildToc(body) {
  if (!Array.isArray(body)) return [];
  return body
    .filter(function (block) { return block && block.type === 'heading' && block.id && block.label; })
    .map(function (block) { return { id: block.id, label: block.label }; });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { buildToc };
}
if (typeof window !== 'undefined') {
  window.buildToc = buildToc;
}
