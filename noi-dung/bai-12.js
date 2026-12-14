/* ============================================================
   NỘI DUNG BÀI 12. CHUYỂN ĐỘNG CỦA VẬT TRONG CHẤT LƯU
   Thầy/cô sửa CHỮ trong file này (hoặc dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   t = câu hỏi | o = 4 phương án | c = số thứ tự đáp án đúng (đếm từ 0)
   h = gợi ý | e = giải thích | r = câu hỏi "vì sao" | tr = bẫy ứng với từng phương án (đừng sửa)
   MS = lời 3 nhiệm vụ thí nghiệm (con số trong lời phải khớp điều kiện chấm, đừng đổi số)
   TF = 2 câu đúng/sai, mỗi câu 4 ý (v: true = Đúng, false = Sai)
   TRAPS = bẫy tư duy (t: tên, w: cái bẫy, f: cách tránh) | MORE = phần Biết thêm
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL10-12",
  "chapter": "Chương 3 · Động lực học",
  "title": "Bài 12. Chuyển động của vật trong chất lưu",
  "intro": "Rơi trong không khí khác rơi tự do vì có lực cản. Lực cản tăng theo tốc độ cho đến khi cân bằng với trọng lực. Lấy g = 10 m/s², lực cản F_c = k·v². Vật thả từ nghỉ trong chất lưu đứng yên, bỏ qua lực đẩy nổi; k > 0 đo bằng kg/m.",
  "END": "Vật rơi nhanh dần cho đến khi lực cản bằng trọng lực; từ đó vật rơi đều với vận tốc giới hạn.",
  "total": 10,
  "MINTH": 9,
  "Q": [
    {
      "t": "Vật rơi trong không khí đã đạt vận tốc giới hạn. Lúc này:",
      "o": [
        "Lực cản cân bằng trọng lực, vật rơi đều",
        "Trọng lực lớn hơn lực cản, vật vẫn nhanh dần",
        "Lực cản lớn hơn trọng lực, vật dừng lại",
        "Lực cản biến mất"
      ],
      "c": 0,
      "h": "Vận tốc không đổi thì gia tốc bằng bao nhiêu và hợp lực bằng bao nhiêu?",
      "e": "Vận tốc giới hạn đạt được khi lực cản bằng trọng lực: hợp lực 0, vật chuyển động thẳng đều.",
      "tr": [
        -1,
        -1,
        0,
        1
      ]
    },
    {
      "t": "Thứ tự các giai đoạn khi một vật rơi trong không khí là:",
      "o": [
        "nhanh dần với a gần g, rồi nhanh dần với a giảm, rồi chuyển động đều",
        "chuyển động đều, rồi nhanh dần, rồi chậm dần",
        "nhanh dần đều với a = g suốt thời gian rơi",
        "chậm dần rồi chuyển động đều"
      ],
      "c": 0,
      "h": "Lực cản bắt đầu bằng 0 và tăng theo tốc độ.",
      "e": "Lúc đầu tốc độ nhỏ, lực cản nhỏ nên a ≈ g. Tốc độ tăng làm lực cản tăng, a giảm dần cho đến khi bằng 0.",
      "tr": [
        -1,
        -1,
        1,
        -1
      ]
    },
    {
      "t": "Lực cản của không khí tăng khi:",
      "o": [
        "tốc độ của vật tăng",
        "thời gian rơi tăng, bất kể tốc độ",
        "khối lượng của vật tăng, bất kể hình dạng",
        "độ cao của vật tăng"
      ],
      "c": 0,
      "h": "Lực cản phụ thuộc vào chuyển động tương đối giữa vật và không khí.",
      "e": "Lực cản tăng theo tốc độ (và phụ thuộc hình dạng, diện tích). Thời gian không trực tiếp quyết định lực cản.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì lực cản phụ thuộc tốc độ tương đối so với không khí",
          "Vì không khí nặng hơn ở dưới thấp",
          "Vì vật nhẹ đi theo thời gian",
          "Vì lực cản chỉ phụ thuộc màu sắc"
        ],
        "c": 0
      },
      "tr": [
        -1,
        2,
        -1,
        -1
      ]
    },
    {
      "t": "Hai vật cùng khối lượng. A hình dù (diện tích lớn), B hình cầu nhỏ. Vận tốc giới hạn của A so với B:",
      "o": [
        "nhỏ hơn",
        "lớn hơn",
        "bằng nhau",
        "A không có vận tốc giới hạn"
      ],
      "c": 0,
      "h": "Hình dạng ảnh hưởng đến hệ số cản k. v_gh = √(mg/k).",
      "e": "Dù có k lớn nên v_gh = √(mg/k) nhỏ hơn. Vì vậy dù làm người rơi chậm lại.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì k lớn hơn nên √(mg/k) nhỏ hơn",
          "Vì dù nhẹ hơn",
          "Vì dù không chịu trọng lực",
          "Vì không khí ở trên dù nhiều hơn"
        ],
        "c": 0
      },
      "tr": [
        -1,
        3,
        3,
        3
      ]
    }
  ],
  "MS": [
    {
      "t": "Đặt m và k để vận tốc giới hạn đúng 20 m/s.",
      "h": "v_gh² = mg/k = 400. Thử m = 4.",
      "d": "Ví dụ m = 4 kg, k = 0,1: v_gh = √(40/0,1) = 20 m/s.",
      "k": "Ở vận tốc giới hạn, lực cản = trọng lực: kv² = mg."
    },
    {
      "t": "Với m = 1 kg, chọn hệ số cản k để vận tốc giới hạn đúng 10 m/s.",
      "h": "k = mg/v_gh² = 10/100.",
      "d": "k = 10/100 = 0,1. Hệ số cản lớn hơn (ví dụ mở dù) thì v_gh nhỏ hơn.",
      "k": "k tăng (hình dạng cản nhiều hơn) thì vận tốc giới hạn giảm."
    },
    {
      "t": "Chọn m, k và t để trong không quá 4 s vật đạt ít nhất 95% vận tốc giới hạn.",
      "h": "v/v_gh = tanh(g·t/v_gh). Vật nhẹ, hình cản mạnh thì v_gh nhỏ và đạt nhanh.",
      "d": "Vận tốc giới hạn càng nhỏ thì vật càng nhanh chạm tới nó (ví dụ m = 1, k = 1, t = 1 s).",
      "k": "Vật nhẹ, cản nhiều: v_gh nhỏ và đạt rất nhanh; vật nặng gọn mất nhiều thời gian hơn."
    }
  ],
  "TF": [
    {
      "t": "Về chuyển động trong chất lưu:",
      "s": [
        {
          "t": "Lực cản của chất lưu có chiều ngược với chiều chuyển động của vật.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Khi đạt vận tốc giới hạn, lực cản cân bằng với trọng lực.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Vận tốc giới hạn của mọi vật rơi trong không khí đều bằng nhau.",
          "v": false,
          "e": "Sai: phụ thuộc khối lượng và hình dạng."
        },
        {
          "t": "Lực cản không phụ thuộc hình dạng của vật.",
          "v": false,
          "e": "Sai: hình dạng và diện tích mặt cản ảnh hưởng lớn."
        }
      ]
    },
    {
      "t": "Về vận tốc giới hạn:",
      "s": [
        {
          "t": "Vật nặng, nhỏ gọn thường có vận tốc giới hạn lớn hơn vật nhẹ, rộng.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Mở dù làm lực cản tăng nên vận tốc giới hạn giảm.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Vật rơi trong không khí luôn rơi nhanh dần đều.",
          "v": false,
          "e": "Sai: gia tốc giảm dần rồi bằng 0."
        },
        {
          "t": "Trong chân không không có lực cản nên vật không có vận tốc giới hạn.",
          "v": true,
          "e": "Đúng."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Nghĩ đạt vận tốc giới hạn là vật ngừng chịu lực",
      "w": "Cho rằng không còn lực nào tác dụng nên vật đứng yên.",
      "f": "Vẫn có trọng lực và lực cản, chúng cân bằng nhau, vật rơi đều."
    },
    {
      "t": "Nghĩ vật càng nặng thì càng rơi nhanh mãi",
      "w": "Cho rằng vật nặng nhanh dần mãi, không có giới hạn.",
      "f": "Lực cản tăng theo tốc độ nên mọi vật đều có vận tốc giới hạn (nếu rơi đủ cao)."
    },
    {
      "t": "Cho rằng lực cản tăng theo thời gian",
      "w": "Thấy rơi lâu hơn thì lực cản lớn hơn.",
      "f": "Lực cản tăng theo tốc độ, không trực tiếp theo thời gian."
    },
    {
      "t": "Bỏ qua ảnh hưởng của hình dạng",
      "w": "Hai vật cùng khối lượng thì rơi giống nhau.",
      "f": "Diện tích và hình dạng quyết định hệ số cản k, nên quyết định vận tốc giới hạn."
    }
  ],
  "MORE": "<p><b>Dù và vận động viên nhảy dù.</b> Người nhảy dù có vận tốc giới hạn cỡ 50–60 m/s khi chưa mở dù; mở dù làm k tăng mạnh và vận tốc giới hạn giảm xuống chỉ vài m/s.</p><p><b>Mô hình k·v².</b> Ở tốc độ nhỏ, lực cản có thể tỉ lệ với v (không phải v²). Bài này dùng mô hình v² gần đúng với vật lớn, chạy nhanh trong không khí.</p>"
};
