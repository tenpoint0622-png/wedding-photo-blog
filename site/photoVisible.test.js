const { test } = require('node:test');
const assert = require('node:assert');
const { shouldRenderPhoto } = require('./photoVisible.js');

test('URLがあれば公開モードでも表示する', () => {
  assert.strictEqual(shouldRenderPhoto('https://example.com/a.jpg', false), true);
});

test('URLが無く公開モードなら表示しない(写真未設定を見せない)', () => {
  assert.strictEqual(shouldRenderPhoto(null, false), false);
  assert.strictEqual(shouldRenderPhoto('', false), false);
  assert.strictEqual(shouldRenderPhoto(undefined, false), false);
});

test('URLが無くてもプレビューモードなら仮枠として表示する', () => {
  assert.strictEqual(shouldRenderPhoto(null, true), true);
  assert.strictEqual(shouldRenderPhoto('', true), true);
});

test('URLがあればプレビューモードでも表示する', () => {
  assert.strictEqual(shouldRenderPhoto('https://example.com/a.jpg', true), true);
});
