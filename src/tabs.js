/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const status = typeof current === 'string' ? current.trim().toLowerCase() : 'all';
  const done = tasks.filter(task => task.done === true).length;
  const tabs = [
    `Tất cả (${tasks.length})`,
    `Đang làm (${tasks.length - done})`,
    `Đã xong (${done})`,
  ];

  let selected = 0;
  if (status === 'active') selected = 1;
  if (status === 'done') selected = 2;
  tabs[selected] = `[${tabs[selected]}]`;
  return tabs.join(' · ');
}
module.exports = { renderTabs };
