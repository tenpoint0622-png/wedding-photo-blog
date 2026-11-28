const { test } = require('node:test');
const assert = require('node:assert');
const { computeHeroTitle, fitTitleFontSize } = require('./heroCountdown.js');

test('shootDate未設定なら、設定済みのタイトルをそのまま返す', () => {
  const cfg = { title: '家族3人、ドレスを着る日まで。', shootDate: null };
  const title = computeHeroTitle(cfg, new Date('2026-11-28'));
  assert.strictEqual(title, '家族3人、ドレスを着る日まで。');
});

test('撮影日より前なら、今日からの残り日数でカウントダウン表示になる', () => {
  const cfg = { title: '家族3人、ドレスを着る日まで。', shootDate: '2026-12-08' };
  const title = computeHeroTitle(cfg, new Date('2026-11-28'));
  assert.strictEqual(title, 'ウェディングフォト撮影まであと10日');
});

test('撮影前日は「あと1日」になる', () => {
  const cfg = { title: '家族3人、ドレスを着る日まで。', shootDate: '2026-12-08' };
  const title = computeHeroTitle(cfg, new Date('2026-12-07'));
  assert.strictEqual(title, 'ウェディングフォト撮影まであと1日');
});

test('撮影当日は、カウントダウンではなく設定済みのタイトルに戻る', () => {
  const cfg = { title: '家族3人、ドレスを着る日まで。', shootDate: '2026-12-08' };
  const title = computeHeroTitle(cfg, new Date('2026-12-08'));
  assert.strictEqual(title, '家族3人、ドレスを着る日まで。');
});

test('撮影日を過ぎていても、設定済みのタイトルに戻る', () => {
  const cfg = { title: '家族3人、ドレスを着る日まで。', shootDate: '2026-12-08' };
  const title = computeHeroTitle(cfg, new Date('2026-12-20'));
  assert.strictEqual(title, '家族3人、ドレスを着る日まで。');
});

test('タイトルが長いほど、フォントサイズは小さくなる(1行に収めるため)', () => {
  const short = fitTitleFontSize('短いタイトル');
  const long = fitTitleFontSize('ウェディングフォト撮影まであと100日というとても長いタイトル');
  assert.ok(parseFloat(long) < parseFloat(short));
});

test('フォントサイズには上限と下限がある', () => {
  const tiny = fitTitleFontSize('A');
  const huge = fitTitleFontSize('あ'.repeat(200));
  assert.ok(parseFloat(tiny) <= 1.9);
  assert.ok(parseFloat(huge) >= 0.85);
});

test('空文字でも例外にならない', () => {
  assert.doesNotThrow(() => fitTitleFontSize(''));
});
