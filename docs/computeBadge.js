// 撮影日カウントダウンバッジの表示ロジック(純粋関数)。
// site/index.html から <script src="computeBadge.js"> で読み込み、
// Node (computeBadge.test.js) からは require() で読み込む。
function computeBadge(post, site, today) {
  if (!site || !site.shootDate) {
    return { type: 'none', label: '' };
  }
  const shootDate = new Date(site.shootDate);
  const postDate = new Date(post.postDate);

  if (postDate >= shootDate) {
    // 撮影後の記録。カウントダウンの対象外。
    return { type: 'none', label: '' };
  }
  if (today < shootDate) {
    var days = Number.isFinite(post.daysUntilShoot)
      ? post.daysUntilShoot
      : Math.round((shootDate - postDate) / 86400000);
    return { type: 'countdown', label: `撮影まであと${days}日` };
  }
  return { type: 'retro', label: '撮影までの記録' };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { computeBadge };
}
if (typeof window !== 'undefined') {
  window.computeBadge = computeBadge;
}
