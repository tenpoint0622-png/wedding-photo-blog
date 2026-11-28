const { test } = require('node:test');
const assert = require('node:assert');
const { buildToc } = require('./toc.js');

test('heading以外のブロックは無視する', () => {
  const body = [
    { type: 'text', text: 'あ' },
    { type: 'photo', url: 'https://example.com/a.jpg' }
  ];
  assert.deepStrictEqual(buildToc(body), []);
});

test('headingブロックをid/labelの配列として抽出する', () => {
  const body = [
    { type: 'heading', id: 'h-01', label: '01｜最初の見出し' },
    { type: 'text', text: 'あ' },
    { type: 'heading', id: 'h-02', label: '02｜次の見出し' }
  ];
  assert.deepStrictEqual(buildToc(body), [
    { id: 'h-01', label: '01｜最初の見出し' },
    { id: 'h-02', label: '02｜次の見出し' }
  ]);
});

test('bodyが配列でない場合は空配列を返す', () => {
  assert.deepStrictEqual(buildToc(null), []);
  assert.deepStrictEqual(buildToc(undefined), []);
});

test('idまたはlabelが無いheadingは除外する', () => {
  const body = [
    { type: 'heading', id: 'h-01' },
    { type: 'heading', label: 'labelのみ' },
    { type: 'heading', id: 'h-03', label: '03｜有効な見出し' }
  ];
  assert.deepStrictEqual(buildToc(body), [
    { id: 'h-03', label: '03｜有効な見出し' }
  ]);
});
