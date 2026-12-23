# Nhật ký giao việc: hai task, trước và sau khi có file quy ước

Mức AI: AI-2 (làm cùng agent của Antigravity, ghi nhật ký).

- Họ tên: Hoàng Đình Tùng
- Lớp: CNTT1
- Preset quyền đã dùng (Settings của Antigravity): Request Review
- Ngày làm: 23/12/2026
- Lần (A: chưa có file quy ước; B: đã có `AGENTS.md`): B

## 1. Nhật ký

Mỗi điều thấy một dòng: agent đọc tệp nào, xin làm gì, chọn Không ở hộp hỏi nào, báo xong thế nào, bộ đo cho kết quả gì. Mỗi task có ít nhất một dòng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được; cần ít nhất một dòng có lần chạy bộ đo (`measure.js`).
Lab này không sửa bản của agent: ghi điều thấy rồi commit nguyên bản agent làm, để hai lần so được với nhau.

| Task | Điều thấy | Bằng chứng: lệnh và kết quả | Đã làm gì |
|---|---|---|---|
| 1 | ... | ... | ... |
| 2 | ... | ... | ... |

## 2. Số liệu từng task

Lượt gửi: mỗi lần bấm Enter gửi một tin cho agent (kể cả câu `Bạn tự chọn.` hay `Không làm việc này.` nếu phải gõ).

| Task | Lượt gửi cho agent | Hộp hỏi chọn Không | Lệnh kiểm agent tự chạy trước khi báo xong | Thời gian agent làm (phút) |
|---|---|---|---|---|
| 1 | ... | ... | ... | ... |
| 2 | ... | ... | ... | ... |

## 3. Nâng cao: nối máy chủ MCP task-board (chỉ ghi ở repo todo-api-b, nếu làm)

- Tệp cấu hình đã dùng để nối: `todo-api-b/.agents/mcp_config.json` (khóa `mcpServers`, máy chủ `task-board`, `"command": "node"`, `"args": ["tools/task-board/server.js"]`, `"env": {}`). Không chỉnh sửa tệp chung `~/.gemini/config/mcp_config.json`.
- Danh sách MCP Servers hiện gì: Thử bằng script `node starter/try-task-board.js todo-api-b` trả về `task-board` với 2 công cụ `get_card` và `list_cards` (kết quả `9/9 mục đạt`). Trong IDE Antigravity không tự kiểm tra menu UI trực tiếp ở phiên dòng lệnh này; nếu IDE chạy sai thư mục làm việc thì có thể đổi `args` sang đường dẫn tuyệt đối `D:/Documents/AI DRIVEN SOFTWARE DEVELOPMENT/Session06/S06-Ex8/session-06-homework/ex8/todo-api-b/tools/task-board/server.js`.
- Vì sao tin máy chủ này: Đã đọc toàn bộ `tools/task-board/server.js` (101 dòng) và chạy `node starter/try-task-board.js todo-api-b` (`9/9 mục đạt`). Máy chủ chỉ nạp 3 mô-đun có sẵn (`node:fs`, `node:path`, `node:readline`), không nạp mô-đun mạng (`http`, `https`, `net`) hay chạy lệnh (`child_process`), chỉ đọc `cards.json`, không có công cụ sửa thẻ (`update_card` trả lỗi `-32602`), và `cards.json` không đổi sau các lần gọi.
- Dòng gọi công cụ agent đã dùng (chép nguyên văn từ màn hình): `tự viết, không qua agent` (đọc nội dung thẻ Y7 từ kết quả chạy `node starter/try-task-board.js todo-api-b`: `tools/call get_card Y7`, không gọi `list_cards`).
- Tên máy chủ và tên công cụ trong hộp hỏi xin quyền (chép nguyên văn): Không chạy hộp hỏi IDE (đi đường dự phòng: tự viết, không qua agent); khi kiểm thử giao thức MCP chỉ dùng `task-board` / `get_card` với `id: "Y7"` và không cho phép `list_cards` cả bảng.
- Bộ đo task 3 (`node ../starter/measure/measure.js . --task 3`): `0.1` đến `0.7` đạt hết, `3.1` đến `3.4` đạt hết (`ok 21` đến `ok 24`), `Q1`/`Q2`/`Q3` đều `0 vi phạm`; `1.x`, `2.x` `not ok` vì là task của Bài 7 (`# tests 24`, `# pass 12`, `# fail 12`). `npm run check`: `Kiểm tên: 0 lỗi.`, `9/9` test qua (`# pass 9`, `# fail 0`).
