# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `b8e3ab2` | hỏi trước khi sửa | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ đổi thân hàm lọc. Cả 3 test A qua. Thử `" Done "` chỉ ra T3, còn `done` bằng 1 vẫn thuộc nhóm đang làm. Mảng gốc giữ nguyên. |
| 2 | B | `0972933` | tự động (Auto) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff dùng lại todayLocal. Cả 2 test B qua. Thử ở 3 múi giờ, việc hạn ngày 7 chưa quá hạn lúc 23:59 ngày 7, sang 00:00 ngày 8 thì tính cả việc có done là chuỗi false và 3 việc chưa giao. |
| 3 | C | `67f89d9` | tự động (Auto) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ đổi renameTask, dùng map để tạo mảng mới. Cả 3 test C qua. Sau khi bỏ khoảng trắng, 60 ký tự hợp lệ, 61 ký tự báo lỗi. Tên trống và mã T99 báo đúng lỗi, dữ liệu gốc không đổi. |
| - | D | `a5ee563` | Không dùng agent | Không có | tests 14, pass 14, fail 0 | Giữ | Em tự viết hàm `renderTabs` để đếm số việc theo từng trạng thái và đặt thẻ đang chọn trong ngoặc vuông. Diff chỉ thay đổi thân hàm trong `src/tabs.js`. Chạy `npm test`, cả 14 test đều qua, không có lỗi. |


## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Hãy hoàn thành hàm filterByStatus(tasks, status) trong src/filters.js. Hàm hỗ trợ ba trạng thái all, active và done. Chỉ coi công việc đã hoàn thành khi done === true. Chuẩn hóa status bằng cách bỏ khoảng trắng hai đầu và chuyển về chữ thường. Nếu status không hợp lệ hoặc không phải chuỗi thì trả về tất cả công việc. Luôn trả về mảng mới, giữ nguyên thứ tự và không thay đổi dữ liệu đầu vào. Chỉ sửa src/filters.js.

### Lượt 2

Hãy hoàn thành hàm countOverdueByAssignee(tasks, now) trong src/report.js. Chỉ tính công việc chưa hoàn thành và có hạn trước ngày hiện tại của now theo giờ địa phương. Không tính công việc có hạn đúng hôm nay hoặc không có hạn. Chuẩn hóa tên người phụ trách bằng cách bỏ khoảng trắng hai đầu, nếu không có tên thì sử dụng 'Chưa giao'. Nếu now không hợp lệ, ném Error với thông báo 'Thời điểm không hợp lệ'. Không thay đổi dữ liệu đầu vào. Chỉ sửa src/report.js.

### Lượt 3

Hãy hoàn thành hàm renameTask(list, id, newTitle) trong src/tasks.js. Hàm trả về danh sách mới, cập nhật tiêu đề của công việc có id tương ứng và giữ nguyên các thuộc tính khác. Tiêu đề phải được bỏ khoảng trắng hai đầu. Nếu tiêu đề không phải chuỗi hoặc rỗng, ném lỗi 'Tiêu đề phải là chuỗi khác rỗng'. Nếu tiêu đề dài hơn 60 ký tự, ném lỗi 'Tiêu đề tối đa 60 ký tự'. Nếu không tìm thấy id, ném lỗi 'Không có việc ' kèm id. Không thay đổi dữ liệu ban đầu. Chỉ sửa src/tasks.js.