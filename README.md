# Phòng luyện thi Lịch sử 10

## Chạy thử
Mở `index.html` trong trình duyệt (cùng thư mục với `data.js`). Hoặc chạy máy chủ tĩnh cục bộ, ví dụ `python -m http.server 8000`, rồi vào `http://localhost:8000`.

## Đưa lên Internet
1. Tạo repository GitHub, upload `index.html`, `data.js` (và tùy chọn `admin.html`).
2. Vào **Settings > Pages > Build and deployment**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)` rồi Save.
3. Chờ GitHub Pages cấp địa chỉ URL trong Settings > Pages. URL phụ thuộc tên tài khoản và repository, không có sẵn trong gói này.
4. Nếu muốn tên miền riêng, cấu hình DNS và custom domain theo hướng dẫn nhà cung cấp.

## Quyền quản trị
- Quyền cập nhật trang được bảo vệ bằng **quyền ghi của repository GitHub** và tài khoản đăng nhập GitHub. Bật 2FA, chỉ cấp quyền write cho quản trị viên.
- `admin.html` là công cụ chỉnh sửa dữ liệu **ở phía máy người dùng**, KHÔNG có đăng nhập, không thể tự cập nhật máy chủ. Có thể không upload file này, chỉ mở cục bộ để sửa dữ liệu rồi upload `data.js`.
- Không lưu mật khẩu, API key hay thông tin bí mật trong HTML/JavaScript. GitHub Pages là website tĩnh, không có backend hay phân quyền admin trong trang.
- Muốn quản trị qua đăng nhập trực tiếp trên web, lưu bài làm lên server hoặc phân quyền nhiều tài khoản: cần backend, xác thực và cơ sở dữ liệu riêng.

## Chỉnh sửa
- `index.html`: giao diện, bộ đếm giờ, quy tắc chấm, số lượng câu và các chế độ.
- `data.js`: ngân hàng câu hỏi, đáp án. Có thể chỉnh trực tiếp bằng VS Code hoặc dùng `admin.html` rồi xuất file.
- Không sửa nội dung đáp án nếu chưa có tài liệu xác nhận.

## Chấm điểm
- Các mức phân bổ điểm trong website là **quy tắc luyện tập tạm thời**, không phải barem của trường.
- Tự luận chưa có đáp án/barem, do đó không tự động chấm và không được coi điểm khách quan là tổng điểm.
- Bản này lưu bài làm trong phiên trang đang mở, không đồng bộ giữa thiết bị.

## Nguồn dữ liệu
Từ đề cương Lịch sử 10 HK1 2026–2027 người dùng cung cấp. Một số đoạn tư liệu bảng được chuyển thành văn bản để hiển thị. Nên rà soát lại với tài liệu gốc trước khi dùng như đề chính thức.
