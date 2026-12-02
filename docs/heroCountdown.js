// トップページのタイトルエリアを、撮影日までのライブカウントダウンに差し替える純粋関数。
// 投稿ごとの固定バッジ(computeBadge.js)とは別物: こちらは「開いた瞬間の今日」から毎回計算し直す。
function computeHeroTitle(cfg, today) {
  var title = cfg ? cfg.title : '';
  if (!cfg || !cfg.shootDate) return title;

  var shootDate = new Date(cfg.shootDate);
  var todayMidnight = new Date(today.toISOString().slice(0, 10));

  if (todayMidnight >= shootDate) return title;

  var daysLeft = Math.ceil((shootDate - todayMidnight) / 86400000);
  return 'ウェディングフォト撮影まであと' + daysLeft + '日';
}

// タイトルが1行に収まるよう、文字数から逆算したフォントサイズ(rem)を返す。
// 定数26は「440px幅コンテナ・1remあたり16px」を前提にしたおおよその目安。
function fitTitleFontSize(text) {
  var len = Math.max((text || '').length, 1);
  var size = 26 / len;
  return Math.max(0.85, Math.min(1.9, size)).toFixed(2) + 'rem';
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { computeHeroTitle, fitTitleFontSize };
}
if (typeof window !== 'undefined') {
  window.computeHeroTitle = computeHeroTitle;
  window.fitTitleFontSize = fitTitleFontSize;
}
