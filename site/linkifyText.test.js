const { test } = require('node:test');
const assert = require('node:assert');
const { linkifyText } = require('./linkifyText.js');

test('URLを含まないテキストはtextパーツ1つになる', () => {
  assert.deepStrictEqual(linkifyText('こんにちは'), [
    { type: 'text', value: 'こんにちは' }
  ]);
});

test('httpsのURLはlinkパーツに分解される', () => {
  assert.deepStrictEqual(linkifyText('見てね→https://example.com/a'), [
    { type: 'text', value: '見てね→' },
    { type: 'link', value: 'https://example.com/a', url: 'https://example.com/a' }
  ]);
});

test('前後にテキストがあるURLも正しく分解される', () => {
  assert.deepStrictEqual(linkifyText('a https://example.com/a b'), [
    { type: 'text', value: 'a ' },
    { type: 'link', value: 'https://example.com/a', url: 'https://example.com/a' },
    { type: 'text', value: ' b' }
  ]);
});

test('複数のURLをそれぞれlinkパーツに分解する', () => {
  assert.deepStrictEqual(linkifyText('https://a.com と https://b.com'), [
    { type: 'link', value: 'https://a.com', url: 'https://a.com' },
    { type: 'text', value: ' と ' },
    { type: 'link', value: 'https://b.com', url: 'https://b.com' }
  ]);
});

test('javascript:スキームなど危険なURLはlink化しない(そのままtext)', () => {
  assert.deepStrictEqual(linkifyText('見てね javascript:alert(1) です'), [
    { type: 'text', value: '見てね javascript:alert(1) です' }
  ]);
});

test('末尾の句読点やかっこはURLに含めない', () => {
  assert.deepStrictEqual(linkifyText('参考(https://example.com/a)。'), [
    { type: 'text', value: '参考(' },
    { type: 'link', value: 'https://example.com/a', url: 'https://example.com/a' },
    { type: 'text', value: ')。' }
  ]);
});

test('空文字やnull/undefinedは空配列を返す', () => {
  assert.deepStrictEqual(linkifyText(''), []);
  assert.deepStrictEqual(linkifyText(null), []);
  assert.deepStrictEqual(linkifyText(undefined), []);
});

test('改行を含むテキストでも分解できる', () => {
  assert.deepStrictEqual(linkifyText('こちら→ @handle\nhttps://www.instagram.com/handle/'), [
    { type: 'text', value: 'こちら→ @handle\n' },
    { type: 'link', value: 'https://www.instagram.com/handle/', url: 'https://www.instagram.com/handle/' }
  ]);
});
