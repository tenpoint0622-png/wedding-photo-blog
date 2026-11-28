const { test } = require('node:test');
const assert = require('node:assert');
const { computeBadge } = require('./computeBadge.js');

test('shootDate未設定ならバッジを出さない', () => {
  const post = { postDate: '2026-12-01', daysUntilShoot: 5 };
  const site = { shootDate: null };
  const badge = computeBadge(post, site, new Date('2026-12-01'));
  assert.deepStrictEqual(badge, { type: 'none', label: '' });
});

test('撮影前・今日が撮影日より前ならカウントダウンを表示する', () => {
  const post = { postDate: '2026-12-01', daysUntilShoot: 10 };
  const site = { shootDate: '2026-12-11' };
  const badge = computeBadge(post, site, new Date('2026-12-02'));
  assert.deepStrictEqual(badge, { type: 'countdown', label: '撮影まであと10日' });
});

test('撮影日を過ぎたら、撮影前の記事は固定ラベルに切り替わる', () => {
  const post = { postDate: '2026-12-01', daysUntilShoot: 10 };
  const site = { shootDate: '2026-12-11' };
  const badge = computeBadge(post, site, new Date('2026-12-15'));
  assert.deepStrictEqual(badge, { type: 'retro', label: '撮影までの記録' });
});

test('postDateがshootDate以降(撮影後の記録)はバッジを出さない', () => {
  const post = { postDate: '2026-12-20', daysUntilShoot: null };
  const site = { shootDate: '2026-12-11' };
  const badge = computeBadge(post, site, new Date('2026-12-25'));
  assert.deepStrictEqual(badge, { type: 'none', label: '' });
});

test('postDateがshootDateとちょうど同じ日も撮影後扱い(バッジなし)', () => {
  const post = { postDate: '2026-12-11', daysUntilShoot: null };
  const site = { shootDate: '2026-12-11' };
  const badge = computeBadge(post, site, new Date('2026-12-12'));
  assert.deepStrictEqual(badge, { type: 'none', label: '' });
});

test('今日がちょうど撮影日なら、撮影前の記事は固定ラベルになる(境界値)', () => {
  const post = { postDate: '2026-12-01', daysUntilShoot: 10 };
  const site = { shootDate: '2026-12-11' };
  const badge = computeBadge(post, site, new Date('2026-12-11'));
  assert.deepStrictEqual(badge, { type: 'retro', label: '撮影までの記録' });
});

test('daysUntilShootが未保存(null)でも、postDateとshootDateから計算して日数を出す', () => {
  const post = { postDate: '2026-12-01', daysUntilShoot: null };
  const site = { shootDate: '2026-12-11' };
  const badge = computeBadge(post, site, new Date('2026-12-02'));
  assert.deepStrictEqual(badge, { type: 'countdown', label: '撮影まであと10日' });
});

test('daysUntilShootフィールド自体が無くても、計算した日数を出す', () => {
  const post = { postDate: '2026-12-01' };
  const site = { shootDate: '2026-12-11' };
  const badge = computeBadge(post, site, new Date('2026-12-02'));
  assert.deepStrictEqual(badge, { type: 'countdown', label: '撮影まであと10日' });
});
