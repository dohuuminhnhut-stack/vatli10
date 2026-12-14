/* ============================================================
   NỘI DUNG BÀI 18. ĐỘNG LƯỢNG VÀ ĐỊNH LUẬT BẢO TOÀN ĐỘNG LƯỢNG
   Thầy/cô sửa CHỮ trong file này (hoặc dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   t = câu hỏi | o = 4 phương án | c = số thứ tự đáp án đúng (đếm từ 0)
   h = gợi ý | e = giải thích | r = câu hỏi "vì sao" | tr = bẫy ứng với từng phương án (đừng sửa)
   MS = lời 3 nhiệm vụ thí nghiệm (con số trong lời phải khớp điều kiện chấm, đừng đổi số)
   TF = 2 câu đúng/sai, mỗi câu 4 ý (v: true = Đúng, false = Sai)
   TRAPS = bẫy tư duy (t: tên, w: cái bẫy, f: cách tránh) | MORE = phần Biết thêm
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL10-18",
  "chapter": "Chương 5 · Động lượng",
  "title": "Bài 18. Động lượng và định luật bảo toàn động lượng",
  "intro": "Súng giật lùi khi bắn vì tổng động lượng của hệ súng và đạn được bảo toàn. Em sẽ chọn khối lượng súng, khối lượng đạn và vận tốc đạn. Mọi vận tốc đo trong hệ quy chiếu gắn với mặt đất; bỏ qua xung lượng của ngoại lực trong thời gian rất ngắn của vụ bắn.",
  "END": "Trong hệ kín, vật này nhận động lượng bao nhiêu thì vật kia mất bấy nhiêu, nên tổng không đổi.",
  "total": 10,
  "MINTH": 9,
  "Q": [
    {
      "t": "Vật 2 kg chuyển động với vận tốc 3 m/s. Độ lớn động lượng của vật là:",
      "o": [
        "6 kg·m/s",
        "18 kg·m/s",
        "3 kg·m/s",
        "9 kg·m/s"
      ],
      "c": 0,
      "h": "p = m·v.",
      "e": "p = 2·3 = 6 kg·m/s. Bình phương vận tốc (18) hay lấy ½mv² (9 J, là động năng) là nhầm.",
      "tr": [
        -1,
        1,
        -1,
        1
      ]
    },
    {
      "t": "Súng 4 kg bắn viên đạn 20 g với vận tốc 500 m/s (ban đầu đứng yên). Vận tốc giật lùi của súng có độ lớn:",
      "o": [
        "2,5 m/s",
        "2 500 m/s",
        "25 m/s",
        "0,25 m/s"
      ],
      "c": 0,
      "h": "Đổi 20 g sang kg trước. Tổng động lượng bằng 0: M·V = m·v.",
      "e": "m = 0,02 kg; V = m·v/M = 0,02·500/4 = 2,5 m/s. Quên đổi gam sang kilôgam cho 2500 m/s.",
      "tr": [
        -1,
        3,
        -1,
        -1
      ]
    },
    {
      "t": "Hệ kín là hệ:",
      "o": [
        "không có ngoại lực tác dụng, hoặc các ngoại lực cân bằng nhau",
        "không có nội lực",
        "gồm các vật đứng yên",
        "gồm các vật cùng khối lượng"
      ],
      "c": 0,
      "h": "Hệ kín không bị tác động từ bên ngoài (hoặc tổng tác động bên ngoài bằng 0).",
      "e": "Trong hệ kín, các nội lực có thể rất lớn (như lực nổ), nhưng tổng ngoại lực bằng 0, nên tổng động lượng của hệ bảo toàn.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì tổng ngoại lực bằng 0 nên tổng động lượng không đổi",
          "Vì nội lực bằng 0",
          "Vì mọi vật dừng lại",
          "Vì khối lượng không đổi"
        ],
        "c": 0
      },
      "tr": [
        -1,
        -1,
        -1,
        -1
      ]
    },
    {
      "t": "Tên lửa phụt khí mạnh xuống dưới thì bay lên vì:",
      "o": [
        "tổng động lượng của hệ tên lửa và khí được bảo toàn: khí đi xuống thì tên lửa đi lên",
        "khí đẩy vào không khí xung quanh",
        "trọng lực hướng lên",
        "lực nâng của Trái Đất"
      ],
      "c": 0,
      "h": "Tên lửa bay được cả trong chân không, nên không dựa vào không khí.",
      "e": "Chuyển động bằng phản lực: khí phụt ra mang động lượng hướng xuống nên tên lửa nhận động lượng hướng lên.",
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
      "t": "Làm cho vận tốc giật lùi của súng đúng 10 m/s.",
      "h": "V = m·v/M = 10. Thử m = 0,1 và v = 500.",
      "d": "Ví dụ M = 5, m = 0,1, v = 500: V = 50/5 = 10 m/s.",
      "k": "M·V = m·v: súng càng nhẹ, giật càng mạnh."
    },
    {
      "t": "Làm cho vận tốc giật lùi đúng 5 m/s.",
      "h": "Cần m·v/M = 5. Thử M = 10 và m·v = 50.",
      "d": "Ví dụ M = 10, m = 0,1, v = 500: V = 50/10 = 5 m/s: súng nặng gấp đôi thì giật bằng một nửa.",
      "k": "Cùng đạn, M gấp đôi thì V giảm một nửa."
    },
    {
      "t": "Chọn m và v để động lượng của đạn đúng 100 kg·m/s.",
      "h": "p = m·v = 100. Thử m = 0,2.",
      "d": "Ví dụ m = 0,2 kg, v = 500 m/s: p = 100 kg·m/s.",
      "k": "Động lượng p = m·v là vectơ cùng hướng vận tốc."
    }
  ],
  "TF": [
    {
      "t": "Về động lượng:",
      "s": [
        {
          "t": "Động lượng p = m·v là vectơ cùng hướng với vận tốc.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Đơn vị của động lượng là kg·m/s.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Động lượng của hệ kín luôn bảo toàn.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Động lượng của từng vật trong hệ kín luôn bảo toàn.",
          "v": false,
          "e": "Sai: chỉ tổng động lượng của hệ được bảo toàn."
        }
      ]
    },
    {
      "t": "Về súng giật và chuyển động bằng phản lực:",
      "s": [
        {
          "t": "Súng giật lùi do bảo toàn động lượng.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Cùng viên đạn, súng nhẹ hơn thì giật mạnh hơn.",
          "v": true,
          "e": "Đúng: V = mv/M."
        },
        {
          "t": "Sau khi bắn, tổng động lượng của súng và đạn bằng 0 (nếu trước đó đứng yên).",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Động lượng và động năng là cùng một đại lượng.",
          "v": false,
          "e": "Sai: động lượng là vectơ mv, động năng là số vô hướng ½mv²."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Quên động lượng là vectơ",
      "w": "Cộng độ lớn động lượng của đạn và súng thay vì xét chiều.",
      "f": "Chọn chiều dương rồi cộng đại số: p_đạn dương thì p_súng âm."
    },
    {
      "t": "Nhầm động lượng với động năng",
      "w": "Dùng ½mv² thay cho mv.",
      "f": "p = mv (vectơ), W_đ = ½mv² (vô hướng). Hai đại lượng khác nhau."
    },
    {
      "t": "Nghĩ động lượng từng vật bảo toàn",
      "w": "Đạn mất động lượng nên cho là định luật sai.",
      "f": "Chỉ tổng động lượng của hệ kín bảo toàn: vật này mất thì vật kia nhận."
    },
    {
      "t": "Quên đổi gam sang kilôgam",
      "w": "Dùng 20 (g) thay cho 0,02 kg.",
      "f": "Đổi về kg trước khi tính."
    }
  ],
  "MORE": "<p><b>Phản lực.</b> Tên lửa, mực ống bơm nước, ống nước xịt đều chuyển động nhờ đẩy một lượng vật chất theo hướng ngược lại.</p><p><b>Dạng khác của định luật II.</b> Hợp lực bằng tốc độ biến thiên động lượng: F = Δp/Δt.</p>"
};
