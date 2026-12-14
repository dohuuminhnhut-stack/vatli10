/* ============================================================
   NỘI DUNG BÀI 21. LỰC HƯỚNG TÂM VÀ GIA TỐC HƯỚNG TÂM
   Thầy/cô sửa CHỮ trong file này (hoặc dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   t = câu hỏi | o = 4 phương án | c = số thứ tự đáp án đúng (đếm từ 0)
   h = gợi ý | e = giải thích | r = câu hỏi "vì sao" | tr = bẫy ứng với từng phương án (đừng sửa)
   MS = lời 3 nhiệm vụ thí nghiệm (con số trong lời phải khớp điều kiện chấm, đừng đổi số)
   TF = 2 câu đúng/sai, mỗi câu 4 ý (v: true = Đúng, false = Sai)
   TRAPS = bẫy tư duy (t: tên, w: cái bẫy, f: cách tránh) | MORE = phần Biết thêm
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL10-21",
  "chapter": "Chương 6 · Chuyển động tròn",
  "title": "Bài 21. Lực hướng tâm và gia tốc hướng tâm",
  "intro": "Vật chuyển động tròn đều cần một lực hướng vào tâm: F = m·v²/r. Lực này là hợp lực do các lực thật (căng dây, ma sát, hấp dẫn) tạo ra, không phải một lực mới. Các câu hỏi so sánh F khi đổi v hoặc r đều giữ nguyên các đại lượng còn lại.",
  "END": "Lực hướng tâm không phải thêm một lực. Nó là tên gọi của hợp lực hướng vào tâm.",
  "total": 10,
  "MINTH": 9,
  "Q": [
    {
      "t": "Vật 2 kg chuyển động tròn đều với v = 10 m/s trên quỹ đạo bán kính 10 m. Lực hướng tâm là:",
      "o": [
        "20 N",
        "200 N",
        "2 N",
        "100 N"
      ],
      "c": 0,
      "h": "F = m·v²/r.",
      "e": "F = 2·100/10 = 20 N.",
      "tr": [
        -1,
        -1,
        -1,
        -1
      ]
    },
    {
      "t": "Xe đi qua khúc cua tròn nằm ngang. Lực nào đóng vai trò lực hướng tâm?",
      "o": [
        "lực ma sát nghỉ giữa bánh xe và mặt đường",
        "lực kéo của động cơ",
        "trọng lực",
        "phản lực của mặt đường"
      ],
      "c": 0,
      "h": "Lực hướng tâm nằm ngang, hướng vào tâm cua. Lực nào nằm ngang và hướng vào tâm?",
      "e": "Trọng lực và phản lực thẳng đứng cân bằng nhau; chỉ ma sát nghỉ nằm ngang hướng vào tâm.",
      "tr": [
        -1,
        -1,
        -1,
        -1
      ]
    },
    {
      "t": "Giữ nguyên m và r. Tốc độ v tăng gấp đôi thì lực hướng tâm cần thiết:",
      "o": [
        "tăng gấp 4 lần",
        "tăng gấp 2 lần",
        "giảm một nửa",
        "không đổi"
      ],
      "c": 0,
      "h": "F tỉ lệ với v².",
      "e": "F = mv²/r, v gấp đôi thì F gấp bốn. Vì vậy vào cua nhanh rất dễ trượt.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì lực hướng tâm tỉ lệ với bình phương tốc độ",
          "Vì lực tỉ lệ với tốc độ",
          "Vì khối lượng tăng",
          "Vì bán kính tăng"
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
      "t": "Quả cầu quay tròn đều ở đầu dây trên mặt bàn ngang nhẵn (nhìn từ trên xuống), trọng lực và phản lực cân bằng nhau. Dây đứt. Quả cầu sẽ:",
      "o": [
        "bay theo phương tiếp tuyến của quỹ đạo tại điểm đứt",
        "bay thẳng ra xa tâm theo phương bán kính",
        "rơi thẳng xuống",
        "dừng lại ngay"
      ],
      "c": 0,
      "h": "Hết lực hướng tâm, vật giữ nguyên vận tốc tức thời (định luật I).",
      "e": "Không còn lực hướng tâm thì vật chuyển động thẳng đều theo hướng vận tốc tức thời, tức tiếp tuyến.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì vật giữ nguyên vận tốc lúc đó khi không còn lực",
          "Vì lực li tâm đẩy ra",
          "Vì dây đẩy vật",
          "Vì trọng lực"
        ],
        "c": 0
      },
      "tr": [
        -1,
        1,
        -1,
        -1
      ]
    }
  ],
  "MS": [
    {
      "t": "Đặt m = 2 kg, v = 10 m/s, r = 10 m và đọc lực hướng tâm.",
      "h": "F = mv²/r.",
      "d": "F = 2·100/10 = 20 N.",
      "k": "F = m·v²/r."
    },
    {
      "t": "Với m = 1 kg, r = 2 m, chọn v để lực hướng tâm đúng 8 N.",
      "h": "v² = F·r/m = 16.",
      "d": "v = 4 m/s: F = 16/2 = 8 N.",
      "k": "Muốn tăng F gấp bốn chỉ cần tăng gấp đôi v."
    },
    {
      "t": "Chọn m, v, r sao cho lực hướng tâm đúng 50 N với v = 5 m/s.",
      "h": "m·25/r = 50 nên m = 2r.",
      "d": "Ví dụ m = 2, r = 1: F = 2·25/1 = 50 N.",
      "k": "F tỉ lệ nghịch với r: vòng càng gấp, cần lực càng lớn."
    }
  ],
  "TF": [
    {
      "t": "Về lực hướng tâm:",
      "s": [
        {
          "t": "Lực hướng tâm là hợp lực của các lực tác dụng lên vật theo phương bán kính.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Lực hướng tâm là một loại lực mới, thêm vào các lực khác.",
          "v": false,
          "e": "Sai: nó là hợp lực."
        },
        {
          "t": "Lực hướng tâm luôn hướng vào tâm quỹ đạo.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Lực li tâm là lực có thật tác dụng lên vật chuyển động tròn đều.",
          "v": false,
          "e": "Sai: không có lực li tâm trong hệ quy chiếu quán tính."
        }
      ]
    },
    {
      "t": "Về F = mv²/r:",
      "s": [
        {
          "t": "v gấp đôi thì F gấp bốn.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "r gấp đôi thì F giảm một nửa.",
          "v": true,
          "e": "Đúng (m, v giữ nguyên)."
        },
        {
          "t": "Vệ tinh chuyển động tròn quanh Trái Đất có lực hướng tâm là lực hấp dẫn.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Khi dây đứt, vật bay ra theo bán kính.",
          "v": false,
          "e": "Sai: bay theo tiếp tuyến."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Thêm một \"lực hướng tâm\" vào hình vẽ lực",
      "w": "Vẽ cả lực căng và lực hướng tâm.",
      "f": "Lực hướng tâm là tên gọi của hợp lực, không vẽ thêm."
    },
    {
      "t": "Tin vào lực li tâm",
      "w": "Cho rằng có lực đẩy vật ra ngoài.",
      "f": "Vật chỉ có xu hướng giữ vận tốc (quán tính)."
    },
    {
      "t": "Nhầm v² thành v",
      "w": "Tốc độ gấp đôi thì lực gấp đôi.",
      "f": "Lực tăng gấp bốn."
    },
    {
      "t": "Dây đứt thì bay ra theo bán kính",
      "w": "Vật văng thẳng ra xa tâm.",
      "f": "Vận tốc ngay khi dây đứt có phương tiếp tuyến. Nếu không còn lực nào khác theo phương ngang (mặt bàn nhẵn) thì vật chuyển động thẳng đều theo tiếp tuyến."
    }
  ],
  "MORE": "<p><b>Đường cong nghiêng.</b> Cua được làm nghiêng để thành phần phản lực cũng góp vào lực hướng tâm, xe ít phụ thuộc vào ma sát.</p><p><b>Vệ tinh.</b> Lực hấp dẫn đóng vai trò lực hướng tâm: GMm/r² = mv²/r.</p>"
};
