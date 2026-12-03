// トップページのタイトルエリアを、撮影日までのライブカウントダウンに差し替える純粋関数。
// 投稿ごとの固定バッジ(computeBadge.js)とは別物: こちらは「開いた瞬間の今日」から毎回計算し直す。
function computeHeroTitle(cfg, today) {
  var title = cfg ? cfg.title : '';
  if (!cfg || !cfg.shootDate) return title;

  var shootDate = new Date(cfg.shootDate);
  var todayMidnight = new Date(today.toISOString().slice(0, 10));

  if (todayMidnight >= shootDate) return title;

  // 記事側の固定日数バッジ(computeBadge.js)と数字が食い違って見えるとの指摘(2026-12-03)を受け、
  // トップの見出しは日数を出さない固定の文言にする。
  return 'ウェディングフォト撮影までの全記録';
}

// タイトルが1行に収まるよう、文字数から逆算したフォントサイズ(rem)を返す。
// 定数16は「スマホの狭い画面幅(320px機種、左右20pxずつの余白を引いた280px)・
// 1remあたり16px・全角1文字=1em幅」を前提にした、最も厳しいケースに合わせた目安。
// 以前は440px(PC/タブレット幅のコンテナ)を前提にしており、実機のスマホ幅では
// 見出しが1行に収まらず「…」で切れてしまっていた(2026-12-03 スマホで文字が切れる指摘)。
function fitTitleFontSize(text) {
  var len = Math.max((text || '').length, 1);
  var size = 16 / len;
  return Math.max(0.85, Math.min(1.9, size)).toFixed(2) + 'rem';
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { computeHeroTitle, fitTitleFontSize };
}
if (typeof window !== 'undefined') {
  window.computeHeroTitle = computeHeroTitle;
  window.fitTitleFontSize = fitTitleFontSize;
}
