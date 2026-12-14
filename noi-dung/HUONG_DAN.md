# Nhánh NỘI DUNG — sửa câu hỏi, cập nhật kiến thức

Mọi chữ của một bài nằm trong **một file**: `noi-dung/bai-XX.js`. Sửa ở đây không làm hỏng hình thí nghiệm hay cách chấm.

## Cách 1 (khuyên dùng): trang soạn nội dung
1. Mở `noi-dung/soan-noi-dung.html`, hoặc trên mạng: https://dohuuminhnhut-stack.github.io/vatli10/noi-dung/soan-noi-dung.html
2. Chọn bài ở ô trên cùng, sửa chữ trong các ô. Ô đã sửa có **viền vàng**.
   - Đổi đáp án đúng: bấm ô tròn trước phương án.
   - Câu đúng/sai: bấm **Đúng** / **Sai** cạnh từng ý.
   - Khung trên cùng báo **xanh** là cấu trúc hợp lệ, **đỏ** là còn chỗ thiếu (ô trống, hai phương án trùng nhau…).
3. Bấm **👁 Xem thử**: mở bài với bản sửa, có dải vàng "BẢN XEM THỬ". Chỉ máy này thấy, học sinh vẫn thấy bản cũ.
4. Bấm **⬇ Tải file**: được `bai-XX.js`. Chép đè vào thư mục `noi-dung/`.
5. Đưa lên GitHub (nhờ Claude, hoặc github.com → thư mục `noi-dung` → Add file → Upload files).

Trang tự lưu nháp trên máy. Đóng trang giữa chừng, lần sau mở lại sẽ hỏi có mở tiếp bản nháp không.

## Cách 2: sửa thẳng file bằng Notepad / VS Code
Mở `noi-dung/bai-XX.js`. Chỉ sửa chữ **bên trong dấu nháy kép** `"..."`. Giữ nguyên dấu phẩy, ngoặc `[ ] { }`. Trong chữ nếu cần dấu nháy kép thì viết `\"`.

| Khoá | Nghĩa |
|---|---|
| `title`, `chapter`, `intro`, `END` | tên bài, tên chương, giới thiệu đầu bài, câu chốt cuối bài |
| `MINTH` | số giây tối thiểu cho một câu (nhanh hơn bị gắn cờ "có thể đoán") |
| `Q` | 4 câu trắc nghiệm. Câu đầu là câu đoán trước khi thí nghiệm |
| `t` / `o` / `c` | câu hỏi / 4 phương án / **số thứ tự đáp án đúng, đếm từ 0** (0 = A, 1 = B, 2 = C, 3 = D) |
| `h` / `e` | gợi ý khi chọn sai / giải thích đáp án |
| `r` | câu hỏi "Vì sao?" đi kèm, cùng cấu trúc t / o / c |
| `tr` | phương án nào ứng với bẫy tư duy nào (−1 là không). **Không sửa** |
| `MS` | lời 3 nhiệm vụ thí nghiệm: `t` yêu cầu, `h` gợi ý, `d` giải thích khi xong, `k` ghi nhớ |
| `TF` | 2 câu đúng/sai, mỗi câu 4 ý: `t` nội dung ý, `v` = `true` (Đúng) / `false` (Sai), `e` giải thích |
| `TRAPS` | 4 bẫy tư duy: `t` tên, `w` cái bẫy, `f` cách tránh |
| `MORE` | phần Biết thêm (mỗi đoạn trong `<p>…</p>`) |

## Cấu trúc được giữ cố định
Mỗi bài luôn có 4 câu trắc nghiệm × 4 phương án, 3 nhiệm vụ, 2 câu đúng/sai × 4 ý, 4 bẫy. Bài luôn là 10 sao. Trang soạn không cho thêm/bớt câu để giữ đúng cách chấm.

## Lưu ý khi sửa
- **Nhiệm vụ thí nghiệm:** máy chấm theo điều kiện viết sẵn trong phần mã (`he-thong/thi-nghiem/bai-XX.js`). Được sửa câu chữ nhưng **đừng đổi con số** trong yêu cầu (ví dụ "đặt v = 10 m/s").
- **Câu "Kiểm tra lại (đổi số)"** do phần mã sinh ngẫu nhiên, không nằm trong file nội dung.
- **Ký hiệu:** chỉ số dưới viết `v_0`, `v_{tb}`; mũ dùng ký tự sẵn `²`, `³`; chữ đậm `<b>…</b>`; dấu nhân `·`, dấu trừ `−`.
- Thứ tự 4 bẫy gắn với phương án sai của các câu hỏi: chỉ sửa chữ, đừng đổi chỗ các bẫy.
