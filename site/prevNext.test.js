const { test } = require('node:test');
const assert = require('node:assert');
const { getPrevNext } = require('./prevNext.js');

const posts = [
  { id: 'day01', postDate: '2026-11-30' },
  { id: 'day02', postDate: '2026-12-01' },
  { id: 'day03', postDate: '2026-12-02' }
];

test('中間の記事はprev/nextどちらも持つ', () => {
  assert.deepStrictEqual(getPrevNext(posts, 'day02'), {
    prev: { id: 'day01', postDate: '2026-11-30' },
    next: { id: 'day03', postDate: '2026-12-02' }
  });
});

test('最初の記事はprevがnull', () => {
  const result = getPrevNext(posts, 'day01');
  assert.strictEqual(result.prev, null);
  assert.strictEqual(result.next.id, 'day02');
});

test('最後の記事はnextがnull', () => {
  const result = getPrevNext(posts, 'day03');
  assert.strictEqual(result.next, null);
  assert.strictEqual(result.prev.id, 'day02');
});

test('入力のpostsの並び順に関わらずpostDateで並べ替えてから判定する', () => {
  const shuffled = [posts[2], posts[0], posts[1]];
  assert.deepStrictEqual(getPrevNext(shuffled, 'day02'), {
    prev: { id: 'day01', postDate: '2026-11-30' },
    next: { id: 'day03', postDate: '2026-12-02' }
  });
});

test('存在しないidはprev/nextともにnull', () => {
  assert.deepStrictEqual(getPrevNext(posts, 'missing'), { prev: null, next: null });
});
