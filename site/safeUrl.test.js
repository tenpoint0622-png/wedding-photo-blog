const { test } = require('node:test');
const assert = require('node:assert');
const { safeUrl } = require('./safeUrl.js');

test('httpのURLはそのまま返す', () => {
  assert.strictEqual(safeUrl('http://example.com/a'), 'http://example.com/a');
});

test('httpsのURLはそのまま返す', () => {
  assert.strictEqual(safeUrl('https://example.com/a'), 'https://example.com/a');
});

test('data:のURL(画像の埋め込み用)はそのまま返す', () => {
  assert.strictEqual(safeUrl('data:image/png;base64,AAAA'), 'data:image/png;base64,AAAA');
});

test('javascript:スキームは危険なので空文字にする', () => {
  assert.strictEqual(safeUrl('javascript:alert(1)'), '');
});

test('null/undefined/空文字は空文字のまま', () => {
  assert.strictEqual(safeUrl(null), '');
  assert.strictEqual(safeUrl(undefined), '');
  assert.strictEqual(safeUrl(''), '');
});

test('前後の空白や大文字小文字が混ざったjavascript:も弾く', () => {
  assert.strictEqual(safeUrl('  JavaScript:alert(1)'), '');
});

test('/_blob/ で始まるArtifact自身のアップロード画像はそのまま返す', () => {
  assert.strictEqual(safeUrl('/_blob/6421ad898559c9e661633b9836c96c6f'), '/_blob/6421ad898559c9e661633b9836c96c6f');
});
