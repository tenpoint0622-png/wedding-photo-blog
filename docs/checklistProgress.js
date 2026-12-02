// チェックリストブロックの進捗(完了数/全体数)を数える純粋関数。
function checklistProgress(groups) {
  var done = 0;
  var total = 0;
  (groups || []).forEach(function (group) {
    (group.items || []).forEach(function (item) {
      total += 1;
      if (item.done === true) done += 1;
    });
  });
  return { done: done, total: total };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { checklistProgress };
}
if (typeof window !== 'undefined') {
  window.checklistProgress = checklistProgress;
}
