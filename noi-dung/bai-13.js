/* ============================================================
   NỘI DUNG BÀI 13. TỔNG HỢP LỰC – PHÂN TÍCH LỰC
   Thầy/cô sửa CHỮ trong file này (hoặc dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   t = câu hỏi | o = 4 phương án | c = số thứ tự đáp án đúng (đếm từ 0)
   h = gợi ý | e = giải thích | r = câu hỏi "vì sao" | tr = bẫy ứng với từng phương án (đừng sửa)
   MS = lời 3 nhiệm vụ thí nghiệm (con số trong lời phải khớp điều kiện chấm, đừng đổi số)
   TF = 2 câu đúng/sai, mỗi câu 4 ý (v: true = Đúng, false = Sai)
   TRAPS = bẫy tư duy (t: tên, w: cái bẫy, f: cách tránh) | MORE = phần Biết thêm
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL10-13",
  "chapter": "Chương 3 · Động lực học",
  "title": "Bài 13. Tổng hợp lực – Phân tích lực",
  "intro": "Hai lực đồng quy được thay bằng một hợp lực theo quy tắc hình bình hành. Em sẽ đổi độ lớn và góc giữa hai lực để xem hợp lực biến đổi. α là góc giữa hai lực; trên mặt phẳng nghiêng, α là góc nghiêng so với phương ngang.",
  "END": "Hợp lực không phải là phép cộng số: nó phụ thuộc cả độ lớn lẫn góc giữa các lực.",
  "total": 10,
  "MINTH": 9,
  "Q": [
    {
      "t": "Hai lực 3 N và 4 N cùng tác dụng lên một chất điểm, hợp với nhau góc 90°. Độ lớn hợp lực là:",
      "o": [
        "5 N",
        "7 N",
        "1 N",
        "3,5 N"
      ],
      "c": 0,
      "h": "Hai lực vuông góc: hợp lực là đường chéo của hình chữ nhật.",
      "e": "F = √(3² + 4²) = 5 N. Cộng số học 3 + 4 = 7 chỉ đúng khi hai lực cùng phương, cùng chiều.",
      "tr": [
        -1,
        0,
        -1,
        -1
      ]
    },
    {
      "t": "Hai lực có độ lớn 6 N và 8 N. Hợp lực của chúng KHÔNG thể có độ lớn:",
      "o": [
        "2 N",
        "5 N",
        "10 N",
        "15 N"
      ],
      "c": 3,
      "h": "Hợp lực nhỏ nhất khi hai lực ngược chiều, lớn nhất khi cùng chiều.",
      "e": "|F₁ − F₂| ≤ F ≤ F₁ + F₂, tức 2 N ≤ F ≤ 14 N. Chỉ có 15 N nằm ngoài khoảng này.",
      "tr": [
        -1,
        -1,
        -1,
        1
      ]
    },
    {
      "t": "Vật 10 kg đặt trên mặt phẳng nghiêng góc 30° (g = 10 m/s²). Thành phần trọng lực dọc theo mặt phẳng nghiêng là:",
      "o": [
        "50 N",
        "86,6 N",
        "100 N",
        "17 N"
      ],
      "c": 0,
      "h": "Thành phần song song với mặt phẳng nghiêng là P·sinα, thành phần vuông góc là P·cosα.",
      "e": "P = 100 N, thành phần song song = P·sin30° = 50 N. Nhầm sin với cos cho 86,6 N.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì thành phần dọc mặt nghiêng là P·sinα",
          "Vì thành phần dọc mặt nghiêng là P·cosα",
          "Vì trọng lực chỉ có một thành phần",
          "Vì góc nghiêng không ảnh hưởng"
        ],
        "c": 0
      },
      "tr": [
        -1,
        2,
        0,
        -1
      ]
    },
    {
      "t": "Hai lực 5 N và 5 N hợp với nhau góc 120°. Hợp lực có độ lớn:",
      "o": [
        "5 N",
        "10 N",
        "0 N",
        "8,7 N"
      ],
      "c": 0,
      "h": "Hai lực bằng nhau hợp nhau 120° tạo hình thoi gồm hai tam giác đều.",
      "e": "F = √(25 + 25 + 2·25·cos120°) = √25 = 5 N. Hợp lực bằng đúng mỗi lực thành phần.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì hai lực bằng nhau hợp nhau 120° cho hợp lực bằng mỗi lực",
          "Vì hai lực triệt tiêu",
          "Vì cộng độ lớn",
          "Vì góc không quan trọng"
        ],
        "c": 0
      },
      "tr": [
        -1,
        0,
        -1,
        -1
      ]
    }
  ],
  "MS": [
    {
      "t": "Đặt F_1 = 3 N, F_2 = 4 N, α = 90° và đọc hợp lực.",
      "h": "Hai lực vuông góc.",
      "d": "F = √(9 + 16) = 5 N, nhỏ hơn 3 + 4 = 7 N.",
      "k": "Hai lực vuông góc: F = √(F₁² + F₂²)."
    },
    {
      "t": "Với F_1 = 3 N và F_2 = 4 N, làm cho hợp lực nhỏ nhất có thể.",
      "h": "Hợp lực nhỏ nhất khi hai lực ngược chiều.",
      "d": "α = 180°: F = |4 − 3| = 1 N.",
      "k": "Hai lực ngược chiều thì hợp lực bằng hiệu độ lớn."
    },
    {
      "t": "Đặt hai lực bằng nhau F_1 = F_2 = 10 N sao cho hợp lực cũng bằng 10 N.",
      "h": "Cần cosα = −1/2.",
      "d": "α = 120°: F = √(100 + 100 − 100) = 10 N.",
      "k": "Hai lực bằng nhau hợp nhau 120° thì hợp lực bằng mỗi lực."
    }
  ],
  "TF": [
    {
      "t": "Về tổng hợp lực:",
      "s": [
        {
          "t": "Hợp lực của hai lực đồng quy xác định bằng quy tắc hình bình hành.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Hợp lực luôn lớn hơn từng lực thành phần.",
          "v": false,
          "e": "Sai: có thể nhỏ hơn, thậm chí bằng 0."
        },
        {
          "t": "Hai lực cùng phương, cùng chiều có F = F₁ + F₂.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Hai lực vuông góc có F = F₁ + F₂.",
          "v": false,
          "e": "Sai: F = √(F₁² + F₂²)."
        }
      ]
    },
    {
      "t": "Về phân tích lực:",
      "s": [
        {
          "t": "Phân tích lực là thay một lực bằng các lực thành phần có tác dụng tương đương.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Có thể phân tích một lực theo hai phương bất kì không song song.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Thành phần của trọng lực dọc mặt phẳng nghiêng là P·cosα.",
          "v": false,
          "e": "Sai: là P·sinα."
        },
        {
          "t": "Hai lực 3 N và 4 N có thể cho hợp lực 8 N.",
          "v": false,
          "e": "Sai: hợp lực nằm trong khoảng 1 N đến 7 N."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Cộng độ lớn các lực bất kể góc",
      "w": "3 N + 4 N = 7 N dù hai lực vuông góc.",
      "f": "Hợp lực là phép cộng vectơ: phải xét góc."
    },
    {
      "t": "Quên giới hạn của hợp lực",
      "w": "Cho rằng hai lực 6 N và 8 N có thể cho hợp lực 15 N.",
      "f": "|F₁ − F₂| ≤ F ≤ F₁ + F₂, tức 2 N đến 14 N."
    },
    {
      "t": "Nhầm sin và cos khi phân tích lực",
      "w": "Lấy thành phần dọc mặt nghiêng là P·cosα.",
      "f": "Dọc mặt nghiêng là P·sinα, vuông góc là P·cosα (α là góc nghiêng)."
    },
    {
      "t": "Cho rằng hợp lực luôn lớn hơn lực thành phần",
      "w": "Hợp lực chắc chắn \"to hơn\" các lực ghép lại.",
      "f": "Hai lực ngược chiều có hợp lực nhỏ hơn cả hai."
    }
  ],
  "MORE": "<p><b>Hợp lực của nhiều lực.</b> Ghép từng cặp một hoặc dùng phương pháp tọa độ: cộng các thành phần theo từng trục.</p><p><b>Cân bằng của chất điểm.</b> Hợp lực bằng 0. Ba lực đồng quy cân bằng thì lực này bằng và ngược với hợp lực của hai lực kia.</p>"
};
