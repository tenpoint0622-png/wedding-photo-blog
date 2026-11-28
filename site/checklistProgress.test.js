const { test } = require('node:test');
const assert = require('node:assert');
const { checklistProgress } = require('./checklistProgress.js');

test('全グループの項目数とdone:trueの数を数える', () => {
  const groups = [
    { title: 'A', items: [{ label: 'a', done: true }, { label: 'b', done: false }] },
    { title: 'B', items: [{ label: 'c', done: false }, { label: 'd', done: false }] }
  ];
  assert.deepStrictEqual(checklistProgress(groups), { done: 1, total: 4 });
});

test('doneが無い項目はtotalには数えるがdoneには数えない', () => {
  const groups = [{ title: 'A', items: [{ label: 'a' }, { label: 'b', done: true }] }];
  assert.deepStrictEqual(checklistProgress(groups), { done: 1, total: 2 });
});

test('groupsが空配列やundefinedなら0/0', () => {
  assert.deepStrictEqual(checklistProgress([]), { done: 0, total: 0 });
  assert.deepStrictEqual(checklistProgress(undefined), { done: 0, total: 0 });
});

test('itemsが無いグループがあっても落ちない', () => {
  const groups = [{ title: 'A' }, { title: 'B', items: [{ label: 'a', done: true }] }];
  assert.deepStrictEqual(checklistProgress(groups), { done: 1, total: 1 });
});
