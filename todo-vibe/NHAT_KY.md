# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

**Minh bạch:** phần mã và kiểm thử trong repo này do Copilot hỗ trợ, không phải lịch sử giao việc với Claude Code. Không có số liệu phiên bản Claude, prompt hay lượt gửi agent để ghi nhận; không nên nộp nhật ký này như thể đã thực hiện đúng quy trình Claude Code của lab.

- Họ tên: người nộp tự điền.
- Lớp: người nộp tự điền.
- Bản Claude Code (`claude --version`): không sử dụng trong lần hỗ trợ này.
- Chế độ đã dùng: không có phiên Claude Code.
- Ngày làm: 2026-12-09.

## 1. Nhật ký

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy lỗi trong bộ test mốc 0; mã được Copilot tạo thay vì một phiên agent Claude. | `node ../starter/kiem_thu/chay.js 0`: `# tests 8`, `# pass 8`, `# fail 0`. | Giữ: test mốc 0 đều qua. |
| 1 | Không thấy lỗi trong bộ test mốc 1; không có lượt giao việc Claude để ghi nhận. | `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0`. | Giữ: test mốc 1 đều qua. |
| 2 | Không thấy lỗi trong bộ test mốc 2; ngày hạn được kiểm ở nhiều múi giờ bởi bộ test. | `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 19`, `# fail 0`. | Giữ: test mốc 2 đều qua. |
| 3 | Không thấy lỗi trong bộ test mốc 3; xóa số không tồn tại bị từ chối, dữ liệu giữ nguyên. | `node ../starter/kiem_thu/chay.js 3`: `# tests 25`, `# pass 25`, `# fail 0`. | Giữ: test mốc 3 đều qua. |

## 2. Số liệu từng lần

Các con số dưới đây là sau khi Copilot triển khai từng mốc; không phải kết quả đo ngay sau khi Claude Code hoàn tất.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---:|---|---|---:|---:|
| 0 | 4 | Không có agent; mốc Copilot 8/8 | 8/8 | 0 | 0 |
| 1 | 2 | Không có agent; mốc Copilot 12/12 | 12/12 | 0 | 0 |
| 2 | 4 | Không có agent; mốc Copilot 19/19 | 19/19 | 0 | 0 |
| 3 | 2 | Không có agent; mốc Copilot 25/25 | 25/25 | 0 | 0 |
