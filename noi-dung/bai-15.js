/* ============================================================
   NỘI DUNG BÀI 15. NĂNG LƯỢNG VÀ CÔNG
   Thầy/cô sửa CHỮ trong file này (hoặc dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   t = câu hỏi | o = 4 phương án | c = số thứ tự đáp án đúng (đếm từ 0)
   h = gợi ý | e = giải thích | r = câu hỏi "vì sao" | tr = bẫy ứng với từng phương án (đừng sửa)
   MS = lời 3 nhiệm vụ thí nghiệm (con số trong lời phải khớp điều kiện chấm, đừng đổi số)
   TF = 2 câu đúng/sai, mỗi câu 4 ý (v: true = Đúng, false = Sai)
   TRAPS = bẫy tư duy (t: tên, w: cái bẫy, f: cách tránh) | MORE = phần Biết thêm
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL10-15",
  "chapter": "Chương 4 · Năng lượng, công, công suất",
  "title": "Bài 15. Năng lượng và công",
  "intro": "Công của một lực phụ thuộc vào độ lớn lực, độ dời và góc giữa chúng. Em sẽ kéo một khối với các góc khác nhau để thấy công dương, bằng 0 và âm. Lực không đổi; α là góc giữa vectơ lực và vectơ dịch chuyển.",
  "END": "Có lực và có dịch chuyển chưa chắc đã có công: chỉ thành phần của lực dọc theo dịch chuyển mới sinh công.",
  "total": 10,
  "MINTH": 9,
  "Q": [
    {
      "t": "Lực kéo 10 N hợp với phương dịch chuyển một góc 60°, vật dịch chuyển 4 m. Công của lực kéo là:",
      "o": [
        "20 J",
        "40 J",
        "34,6 J",
        "0 J"
      ],
      "c": 0,
      "h": "A = F·s·cosα. cos60° bằng bao nhiêu?",
      "e": "A = 10·4·cos60° = 20 J. Quên cos cho 40 J; dùng sin thay cos cho 34,6 J.",
      "tr": [
        -1,
        0,
        2,
        -1
      ]
    },
    {
      "t": "Người xách thùng nước 10 kg đi ngang đều 20 m trên đường nằm ngang. Công của lực nâng do tay tác dụng lên thùng là:",
      "o": [
        "0",
        "2000 J",
        "200 J",
        "−2000 J"
      ],
      "c": 0,
      "h": "Lực nâng hướng thẳng đứng, dịch chuyển nằm ngang. Góc giữa chúng là bao nhiêu?",
      "e": "Lực vuông góc với dịch chuyển (α = 90°, cos = 0) nên công bằng 0 dù có lực và có dịch chuyển.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì lực vuông góc với phương dịch chuyển nên cosα = 0",
          "Vì thùng đứng yên",
          "Vì tay không có lực",
          "Vì công luôn dương"
        ],
        "c": 0
      },
      "tr": [
        -1,
        3,
        3,
        1
      ]
    },
    {
      "t": "Công của một lực là công âm khi:",
      "o": [
        "lực hợp với dịch chuyển một góc tù (lớn hơn 90°)",
        "lực hợp với dịch chuyển một góc nhọn",
        "lực vuông góc với dịch chuyển",
        "vật đứng yên"
      ],
      "c": 0,
      "h": "Dấu của cosα quyết định dấu của công.",
      "e": "cosα < 0 khi 90° < α ≤ 180°, ví dụ lực ma sát ngược chiều dịch chuyển nên sinh công âm (công cản).",
      "tr": [
        -1,
        1,
        -1,
        -1
      ]
    },
    {
      "t": "Khi đốt nến, hóa năng của sáp chuyển thành nhiệt năng và quang năng. Định luật bảo toàn năng lượng cho biết:",
      "o": [
        "tổng năng lượng được bảo toàn, chỉ chuyển hóa từ dạng này sang dạng khác",
        "năng lượng bị mất đi",
        "năng lượng tự sinh ra thêm",
        "chỉ có nhiệt năng tồn tại"
      ],
      "c": 0,
      "h": "Năng lượng không tự biến mất hay tự sinh ra.",
      "e": "Năng lượng không tự mất đi hoặc tự sinh ra mà chỉ chuyển hóa từ dạng này sang dạng khác hoặc truyền từ vật này sang vật khác.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì tổng năng lượng của hệ cô lập không đổi",
          "Vì nến không tỏa nhiệt",
          "Vì ánh sáng không phải năng lượng",
          "Vì hóa năng biến mất hoàn toàn"
        ],
        "c": 0
      },
      "tr": [
        -1,
        -1,
        -1,
        -1
      ]
    }
  ],
  "MS": [
    {
      "t": "Kéo cùng hướng với dịch chuyển: F = 10 N, s = 5 m. Đọc công.",
      "h": "α = 0°, cos = 1.",
      "d": "A = 10·5·1 = 50 J.",
      "k": "Lực cùng hướng dịch chuyển: A = F·s."
    },
    {
      "t": "Làm cho công của lực bằng 0 dù có lực (F > 0) và có dịch chuyển (s > 0).",
      "h": "Cần cosα = 0.",
      "d": "α = 90°: lực vuông góc với dịch chuyển nên không sinh công.",
      "k": "Lực vuông góc với dịch chuyển không sinh công (ví dụ lực hướng tâm, lực nâng khi đi ngang)."
    },
    {
      "t": "Làm cho lực sinh công âm từ −20 J trở xuống (A ≤ −20 J).",
      "h": "Góc phải lớn hơn 90°. Thử α = 180° và tìm F·s.",
      "d": "Ví dụ F = 10, s = 4, α = 180°: A = −40 J: lực này thực hiện công âm. Nếu tổng công của mọi lực tác dụng lên vật âm thì động năng của vật giảm.",
      "k": "Công âm: lực cản trở chuyển động (như ma sát)."
    }
  ],
  "TF": [
    {
      "t": "Về công cơ học:",
      "s": [
        {
          "t": "Công được đo bằng jun (J).",
          "v": true,
          "e": "Đúng: 1 J = 1 N·m."
        },
        {
          "t": "Công của lực vuông góc với phương dịch chuyển bằng 0.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Công luôn có giá trị không âm.",
          "v": false,
          "e": "Sai: công có thể âm."
        },
        {
          "t": "Vật đứng yên thì mọi lực tác dụng lên nó đều thực hiện công.",
          "v": false,
          "e": "Sai: không có dịch chuyển thì không có công."
        }
      ]
    },
    {
      "t": "Về năng lượng và công:",
      "s": [
        {
          "t": "Năng lượng không tự sinh ra hay mất đi mà chuyển hóa từ dạng này sang dạng khác.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Động cơ biến hóa năng hoặc điện năng thành cơ năng và nhiệt.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Khi ma sát làm xe dừng, năng lượng của xe biến mất hoàn toàn.",
          "v": false,
          "e": "Sai: chuyển thành nhiệt."
        },
        {
          "t": "Công là số đo phần năng lượng được truyền đi khi lực làm vật dịch chuyển.",
          "v": true,
          "e": "Đúng."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Quên nhân cosα",
      "w": "Tính A = F·s dù lực hợp với dịch chuyển một góc.",
      "f": "Chỉ thành phần F·cosα dọc theo dịch chuyển mới sinh công."
    },
    {
      "t": "Cho rằng công luôn dương",
      "w": "Công của ma sát bị ghi là +.",
      "f": "Lực ngược chiều dịch chuyển có công âm."
    },
    {
      "t": "Nhầm sin với cos",
      "w": "Dùng sinα cho công.",
      "f": "Góc α là góc giữa lực và dịch chuyển; công dùng cosα."
    },
    {
      "t": "Có lực và có dịch chuyển thì chắc chắn có công",
      "w": "Xách thùng đi ngang tưởng sinh công dương.",
      "f": "Lực vuông góc với dịch chuyển cho công bằng 0."
    }
  ],
  "MORE": "<p><b>Công thức công tổng quát.</b> A = F·s·cosα chỉ đúng khi lực không đổi. Lực biến đổi thì công bằng diện tích dưới đồ thị F theo s.</p><p><b>Năng lượng của đời sống.</b> Điện năng, nhiệt năng, quang năng, hóa năng... chuyển hóa liên tục; mọi quá trình đều cần năng lượng.</p>"
};
