# Nhật ký phản biện: commit "Thêm lệnh delete và clear"

**Lưu ý về tính trung thực:** phần này đã được hoàn thành với sự hỗ trợ của Copilot. Vì vậy không đáp ứng yêu cầu AI-0 "tự làm, không hỏi AI"; người nộp cần tự quyết định với giảng viên cách xử lý phần vi phạm quy tắc này.

- Họ tên/lớp: người nộp tự điền.
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`.
- Test sau khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 28`, `# fail 0`.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 (`USAGE`) | Giữ | Cập nhật hướng dẫn để có `delete` và `clear`, đúng yêu cầu. | `node todo.js xyz`: in hướng dẫn có `delete <số> \| clear`, mã thoát 1. |
| `todo.js` dòng 11-12 (đăng ký lệnh) | Giữ | Hai lệnh mới được nối vào bộ điều phối hiện có; các lệnh cũ vẫn chạy. | `node ../chay_test.js`: test 3.1, 3.5, 3.6 qua; tổng trước sửa 21/28. |
| `src/store.js` dòng 5 (`DATA_FILE`) | Sửa | Đường dẫn tương đối trỏ theo thư mục gọi lệnh, không cố định cạnh `todo.js`. | `node ../chay_test.js`: test 0.8 thất bại trước sửa; sau sửa test 0.8 qua. |
| `src/tasks.js` dòng 57-60 (`removeTask`) | Sửa | Không kiểm tra số hợp lệ/tồn tại; `splice(-1, 1)` xóa nhầm việc cuối khi nhập thiếu hoặc số không có. | `node ../chay_test.js`: trước sửa test 3.2-3.4 đỏ; `node todo.js delete 9` in `Đã xóa #3: In tài liệu`, mã thoát 0. Sau sửa test lần 3 qua 6/6. |
| `src/tasks.js` dòng 67 (`clearDone`) | Sửa | `node:fs` không có hàm `writeJsonSync`; phải ghi qua hàm lưu của store. | `node ../chay_test.js`: trước sửa test 4.1-4.3 báo `TypeError: fs.writeJsonSync is not a function`; sau sửa cả 3 test clear qua. |
