const { todayLocal } = require('./filters');

/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }

  const today = todayLocal(now);
  const counts = Object.create(null);
  for (const task of tasks) {
    if (task.done === true || !task.due || task.due >= today) continue;

    const name = typeof task.assignee === 'string' ? task.assignee.trim() : '';
    const assignee = name || 'Chưa giao';
    counts[assignee] = (counts[assignee] || 0) + 1;
  }
  return { ...counts };
}
module.exports = { countOverdueByAssignee };
