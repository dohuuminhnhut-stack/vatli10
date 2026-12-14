/* ============================================================
   NỘI DUNG BÀI 5. CHUYỂN ĐỘNG TỔNG HỢP
   Thầy/cô sửa CHỮ trong file này (hoặc dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   t = câu hỏi | o = 4 phương án | c = số thứ tự đáp án đúng (đếm từ 0)
   h = gợi ý | e = giải thích | r = câu hỏi "vì sao" | tr = bẫy ứng với từng phương án (đừng sửa)
   MS = lời 3 nhiệm vụ thí nghiệm (con số trong lời phải khớp điều kiện chấm, đừng đổi số)
   TF = 2 câu đúng/sai, mỗi câu 4 ý (v: true = Đúng, false = Sai)
   TRAPS = bẫy tư duy (t: tên, w: cái bẫy, f: cách tránh) | MORE = phần Biết thêm
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL10-05",
  "chapter": "Chương 2 · Động học",
  "title": "Bài 5. Chuyển động tổng hợp",
  "intro": "Thuyền sang sông vừa tự chạy vừa bị dòng nước cuốn đi. Em sẽ cộng các vận tốc theo hướng để biết thuyền thật sự đi đâu. Sông rộng 100 m, hướng θ đo từ chiều dòng chảy.",
  "END": "Muốn đến đúng điểm đối diện, phải hướng chếch ngược dòng cho phần vận tốc dọc bờ triệt tiêu dòng nước.",
  "total": 10,
  "MINTH": 9,
  "Q": [
    {
      "t": "Thuyền chạy 3 m/s so với nước, hướng vuông góc với dòng chảy. Nước chảy 4 m/s so với bờ. Tốc độ của thuyền so với bờ là:",
      "o": [
        "5 m/s",
        "7 m/s",
        "1 m/s",
        "4 m/s"
      ],
      "c": 0,
      "h": "Hai vận tốc vuông góc nhau thì cộng theo hình bình hành, độ lớn tính bằng định lí Pythagore.",
      "e": "v₁₃ = √(3² + 4²) = 5 m/s. Cộng số học 3 + 4 = 7 chỉ đúng khi hai vận tốc cùng phương, cùng chiều.",
      "tr": [
        -1,
        0,
        -1,
        0
      ]
    },
    {
      "t": "Sông rộng 200 m. Thuyền hướng vuông góc với bờ với tốc độ 4 m/s so với nước, nước chảy 3 m/s. Thời gian thuyền sang bờ bên kia là:",
      "o": [
        "50 s",
        "40 s",
        "67 s",
        "29 s"
      ],
      "c": 0,
      "h": "Thời gian sang sông chỉ do thành phần vận tốc vuông góc với bờ quyết định.",
      "e": "Thành phần vuông góc bờ là 4 m/s nên t = 200/4 = 50 s. Dòng nước chỉ làm thuyền trôi dọc bờ, không đổi thời gian sang sông.",
      "tr": [
        -1,
        1,
        1,
        0
      ]
    },
    {
      "t": "Muốn thuyền đi đúng vuông góc với bờ để tới điểm đối diện, người lái phải:",
      "o": [
        "hướng mũi thuyền vuông góc với bờ",
        "hướng chếch ngược dòng để vận tốc dọc bờ triệt tiêu",
        "hướng chếch xuôi dòng",
        "hướng thẳng ngược dòng"
      ],
      "c": 1,
      "h": "Dòng nước kéo thuyền dọc bờ. Cần một thành phần vận tốc dọc bờ ngược lại để cân bằng.",
      "e": "Thành phần dọc bờ của vận tốc thuyền so với nước phải bằng và ngược với vận tốc dòng nước. Khi đó v₁₃ vuông góc bờ.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì thành phần dọc bờ của v₁₃ phải bằng 0",
          "Vì dòng nước đứng yên",
          "Vì thuyền không chịu ảnh hưởng của nước",
          "Vì tổng vận tốc luôn bằng 0"
        ],
        "c": 0
      },
      "tr": [
        2,
        -1,
        -1,
        -1
      ]
    },
    {
      "t": "Thuyền chạy xuôi dòng với vận tốc 5 m/s so với nước, nước chảy 2 m/s so với bờ. Người đứng trên bờ thấy thuyền chạy với tốc độ:",
      "o": [
        "7 m/s",
        "3 m/s",
        "5 m/s",
        "10 m/s"
      ],
      "c": 0,
      "h": "v₁₃ = v₁₂ + v₂₃. Cùng phương, cùng chiều thì cộng độ lớn.",
      "e": "Thuyền (1), nước (2), bờ (3): v₁₃ = v₁₂ + v₂₃ = 5 + 2 = 7 m/s. Đáp án 5 m/s là bỏ qua dòng nước, 3 m/s là trừ nhầm.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì cùng phương, cùng chiều nên vận tốc cộng nhau",
          "Vì nước luôn làm chậm thuyền",
          "Vì vận tốc so với bờ luôn bằng vận tốc so với nước",
          "Vì phải nhân hai vận tốc"
        ],
        "c": 0
      },
      "tr": [
        -1,
        1,
        1,
        -1
      ]
    }
  ],
  "MS": [
    {
      "t": "Thuyền chạy 3 m/s so với nước, hướng vuông góc với dòng chảy, nước chảy 4 m/s. Đặt đúng các giá trị và đọc v₁₃.",
      "h": "Đặt v_12 = 3, v_23 = 4, hướng = 90° (vuông góc với dòng).",
      "d": "v₁₃ = √(3² + 4²) = 5 m/s.",
      "k": "Hai vận tốc vuông góc thì độ lớn tổng hợp tính bằng Pythagore, không cộng số học."
    },
    {
      "t": "Làm cho thuyền đi đúng vuông góc với bờ (không bị trôi dọc bờ). Nước phải chảy (v_23 > 0).",
      "h": "Thành phần dọc bờ của v₁₃ bằng 0: v_23 + v_12·cosθ = 0. Hướng phải lớn hơn 90°.",
      "d": "Ví dụ v_12 = 4, v_23 = 2, hướng 120°: 2 + 4·cos120° = 0, thuyền đi thẳng sang bờ đối diện.",
      "k": "Muốn tới điểm đối diện, hướng chếch ngược dòng sao cho cosθ = −v_23/v_12 (cần v_12 > v_23)."
    },
    {
      "t": "Với v_12 = 5 m/s, nước chảy 3 m/s và thuyền hướng vuông góc bờ, thuyền trôi bao nhiêu mét? Đặt tham số rồi chốt khi độ trôi bằng 60 m.",
      "h": "Thời gian sang sông là 100/v_12 giây. Trôi = v_23 × thời gian.",
      "d": "t = 100/5 = 20 s, trôi = 3 × 20 = 60 m.",
      "k": "Thời gian sang sông phụ thuộc thành phần vận tốc vuông góc bờ; dòng nước chỉ quyết định độ trôi."
    }
  ],
  "TF": [
    {
      "t": "Về tính tương đối của chuyển động và cộng vận tốc:",
      "s": [
        {
          "t": "Vận tốc của một vật phụ thuộc vào hệ quy chiếu được chọn.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Cùng phương, cùng chiều thì v₁₃ = v₁₂ + v₂₃ về độ lớn.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Hai vận tốc vuông góc luôn cho độ lớn tổng hợp bằng tổng hai độ lớn.",
          "v": false,
          "e": "Sai: phải dùng Pythagore."
        },
        {
          "t": "Thuyền hướng vuông góc bờ sẽ sang sông lâu hơn nếu dòng nước chảy mạnh hơn.",
          "v": false,
          "e": "Sai: thời gian chỉ phụ thuộc v_12 vuông góc bờ."
        }
      ]
    },
    {
      "t": "Thuyền sang sông (v_12 = 3 m/s, v_23 = 4 m/s):",
      "s": [
        {
          "t": "Hướng mũi thuyền vuông góc với bờ thì thuyền bị trôi xuôi dòng.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Muốn đi vuông góc với bờ phải hướng chếch ngược dòng.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Khi hướng vuông góc dòng chảy, v₁₃ = 7 m/s.",
          "v": false,
          "e": "Sai: v₁₃ = 5 m/s."
        },
        {
          "t": "Với v_12 < v_23 thì không thể đi vuông góc bờ.",
          "v": true,
          "e": "Đúng: cần cosθ = −v_23/v_12, vô lí nếu v_23 > v_12."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Cộng số học hai vận tốc vuông góc",
      "w": "3 m/s và 4 m/s vuông góc nhau mà ghi 7 m/s.",
      "f": "Vận tốc là vectơ: vuông góc thì dùng Pythagore, ra 5 m/s."
    },
    {
      "t": "Dùng sai hệ quy chiếu",
      "w": "Dùng v₁₃ để tính thời gian sang sông, hoặc nhầm v₁₂ với v₁₃.",
      "f": "Viết rõ vật nào so với vật nào. Thời gian sang sông dùng thành phần vuông góc bờ."
    },
    {
      "t": "Tưởng hướng vuông góc bờ là tới điểm đối diện",
      "w": "Thuyền hướng thẳng sang bờ kia nhưng bị dòng nước cuốn xuôi.",
      "f": "Phải chếch ngược dòng một góc sao cho thành phần dọc bờ bằng 0."
    },
    {
      "t": "Nghĩ dòng nước làm sang sông lâu hơn",
      "w": "Dòng chảy mạnh nên cho rằng mất nhiều thời gian hơn.",
      "f": "Khi hướng vuông góc bờ, t = bề rộng / v_12, không phụ thuộc dòng nước."
    }
  ],
  "MORE": "<p><b>Công thức tổng quát.</b> v₁₃ = v₁₂ + v₂₃ là phép cộng vectơ. Với hai vận tốc hợp nhau một góc α, độ lớn là √(v₁² + v₂² + 2v₁v₂cosα).</p><p><b>Máy bay và gió.</b> Cùng nguyên tắc: hướng bay so với không khí cộng với vận tốc gió cho hướng bay thật so với mặt đất.</p>"
};
