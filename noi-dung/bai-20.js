/* ============================================================
   NỘI DUNG BÀI 20. ĐỘNG HỌC CỦA CHUYỂN ĐỘNG TRÒN
   Thầy/cô sửa CHỮ trong file này (hoặc dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   t = câu hỏi | o = 4 phương án | c = số thứ tự đáp án đúng (đếm từ 0)
   h = gợi ý | e = giải thích | r = câu hỏi "vì sao" | tr = bẫy ứng với từng phương án (đừng sửa)
   MS = lời 3 nhiệm vụ thí nghiệm (con số trong lời phải khớp điều kiện chấm, đừng đổi số)
   TF = 2 câu đúng/sai, mỗi câu 4 ý (v: true = Đúng, false = Sai)
   TRAPS = bẫy tư duy (t: tên, w: cái bẫy, f: cách tránh) | MORE = phần Biết thêm
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL10-20",
  "chapter": "Chương 6 · Chuyển động tròn",
  "title": "Bài 20. Động học của chuyển động tròn",
  "intro": "Vật chuyển động tròn đều có tốc độ không đổi nhưng hướng vận tốc luôn đổi, nên vẫn có gia tốc hướng vào tâm. Em sẽ chỉnh bán kính và chu kì. Góc quay đo từ vị trí ban đầu, đơn vị độ hoặc rad cho rõ từng chỗ.",
  "END": "Tốc độ không đổi chưa chắc gia tốc bằng 0: hướng đổi cũng là một kiểu gia tốc.",
  "total": 10,
  "MINTH": 9,
  "Q": [
    {
      "t": "Chu kì T = 4 s của chuyển động tròn đều có nghĩa là:",
      "o": [
        "vật đi hết một vòng trong 4 s",
        "vật đi được 4 vòng trong 1 s",
        "vật đi được 4 m trong 1 s",
        "vật quay 4 rad trong 1 s"
      ],
      "c": 0,
      "h": "Chu kì là thời gian đi hết một vòng.",
      "e": "T là thời gian đi hết một vòng. Số vòng trong 1 s là tần số f = 1/T = 0,25 Hz.",
      "tr": [
        -1,
        1,
        -1,
        -1
      ]
    },
    {
      "t": "Vật chuyển động tròn đều bán kính 2 m, chu kì 4 s. Tốc độ góc ω bằng:",
      "o": [
        "π/2 rad/s",
        "π rad/s",
        "2π rad/s",
        "0,25 rad/s"
      ],
      "c": 0,
      "h": "ω = 2π/T.",
      "e": "ω = 2π/4 = π/2 ≈ 1,57 rad/s. Bán kính không ảnh hưởng đến ω.",
      "tr": [
        -1,
        -1,
        -1,
        -1
      ]
    },
    {
      "t": "Trong chuyển động tròn đều, vectơ gia tốc:",
      "o": [
        "hướng vào tâm quỹ đạo, độ lớn không đổi",
        "bằng 0 vì tốc độ không đổi",
        "hướng theo tiếp tuyến",
        "hướng ra xa tâm"
      ],
      "c": 0,
      "h": "Hướng của vận tốc thay đổi liên tục. Thay đổi vận tốc nghĩa là có gia tốc.",
      "e": "Tốc độ không đổi nhưng hướng vận tốc đổi nên có gia tốc hướng tâm a = v²/r = ω²r.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì hướng của vận tốc luôn thay đổi",
          "Vì tốc độ thay đổi",
          "Vì vật chịu lực cản",
          "Vì bán kính thay đổi"
        ],
        "c": 0
      },
      "tr": [
        -1,
        0,
        -1,
        -1
      ]
    },
    {
      "t": "Hai điểm trên cùng một đĩa quay đều. Điểm A ở xa tâm hơn điểm B. So sánh:",
      "o": [
        "cùng ω, nhưng v_A lớn hơn v_B",
        "ω_A lớn hơn, v bằng nhau",
        "cùng v, nhưng ω_A nhỏ hơn",
        "cùng ω và cùng v"
      ],
      "c": 0,
      "h": "v = ω·r. Hai điểm cùng đĩa thì quay cùng một góc trong cùng thời gian.",
      "e": "Cùng đĩa thì ω bằng nhau, v = ωr nên điểm xa tâm có tốc độ dài lớn hơn.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì cùng góc quay trong cùng thời gian nhưng A đi quãng đường dài hơn",
          "Vì A nặng hơn",
          "Vì B quay chậm hơn",
          "Vì đĩa không đều"
        ],
        "c": 0
      },
      "tr": [
        -1,
        2,
        3,
        3
      ]
    }
  ],
  "MS": [
    {
      "t": "Đặt r = 1 m và chu kì T = 2 s để tốc độ góc đúng π rad/s.",
      "h": "ω = 2π/T.",
      "d": "ω = 2π/2 = π ≈ 3,14 rad/s, v = ωr ≈ 3,14 m/s.",
      "k": "ω = 2π/T."
    },
    {
      "t": "Đặt r = 5 m, T = 10 s và để t = 2,5 s: vật quay được 1/4 vòng (90°).",
      "h": "t/T = 1/4.",
      "d": "Góc = 360°·t/T = 90°.",
      "k": "Góc quay tỉ lệ với thời gian, quay đủ vòng sau một chu kì."
    },
    {
      "t": "Giữ T = 2 s, chọn bán kính lớn nhất để thấy tốc độ dài lớn nhất. Đặt r = 5 m.",
      "h": "v = ωr: r lớn thì v lớn khi ω cố định.",
      "d": "v = π·5 ≈ 15,7 m/s, a = ω²r ≈ 49,3 m/s².",
      "k": "Cùng ω thì điểm xa tâm có v và a lớn hơn."
    }
  ],
  "TF": [
    {
      "t": "Về chuyển động tròn đều:",
      "s": [
        {
          "t": "Tốc độ dài không đổi.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Vận tốc (vectơ) không đổi.",
          "v": false,
          "e": "Sai: hướng đổi liên tục."
        },
        {
          "t": "Gia tốc hướng vào tâm và có độ lớn a = ω²r.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Vật có gia tốc bằng 0 vì tốc độ không đổi.",
          "v": false,
          "e": "Sai: vẫn có gia tốc hướng tâm."
        }
      ]
    },
    {
      "t": "Về chu kì, tần số, tốc độ góc:",
      "s": [
        {
          "t": "f = 1/T.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "ω = 2π/T.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "v = ωr.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Tăng bán kính (giữ ω) thì tốc độ góc tăng theo.",
          "v": false,
          "e": "Sai: ω không đổi, v tăng."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Nghĩ tốc độ không đổi thì không có gia tốc",
      "w": "Chuyển động tròn đều ghi a = 0.",
      "f": "Có gia tốc hướng tâm vì hướng vận tốc đổi."
    },
    {
      "t": "Nhầm độ dài cung với góc",
      "w": "Dùng độ làm ω.",
      "f": "ω đo bằng rad/s, 360° = 2π rad."
    },
    {
      "t": "Nhầm chu kì với tần số",
      "w": "Lấy f = T.",
      "f": "f = 1/T, đơn vị Hz."
    },
    {
      "t": "Cho rằng ω phụ thuộc bán kính",
      "w": "Điểm xa tâm quay \"nhanh\" hơn.",
      "f": "ω giống nhau, chỉ v khác nhau."
    }
  ],
  "MORE": "<p><b>Radian.</b> 1 rad là góc ở tâm chắn cung có độ dài bằng bán kính.</p><p><b>Vệ tinh địa tĩnh.</b> Chu kì 24 h bằng chu kì tự quay của Trái Đất nên luôn nằm trên một điểm cố định.</p>"
};
