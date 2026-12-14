/* ============================================================
   NỘI DUNG BÀI 9. CHUYỂN ĐỘNG NÉM
   Thầy/cô sửa CHỮ trong file này (hoặc dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   t = câu hỏi | o = 4 phương án | c = số thứ tự đáp án đúng (đếm từ 0)
   h = gợi ý | e = giải thích | r = câu hỏi "vì sao" | tr = bẫy ứng với từng phương án (đừng sửa)
   MS = lời 3 nhiệm vụ thí nghiệm (con số trong lời phải khớp điều kiện chấm, đừng đổi số)
   TF = 2 câu đúng/sai, mỗi câu 4 ý (v: true = Đúng, false = Sai)
   TRAPS = bẫy tư duy (t: tên, w: cái bẫy, f: cách tránh) | MORE = phần Biết thêm
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL10-09",
  "chapter": "Chương 2 · Động học",
  "title": "Bài 9. Chuyển động ném",
  "intro": "Ném ngang là hai chuyển động chạy song song: đều theo phương ngang, rơi tự do theo phương thẳng đứng. Lấy g = 10 m/s², bỏ qua sức cản không khí.",
  "END": "Thời gian bay chỉ phụ thuộc độ cao; ném mạnh hơn chỉ làm vật bay xa hơn chứ không làm vật rơi lâu hơn.",
  "total": 10,
  "MINTH": 9,
  "Q": [
    {
      "t": "Ném ngang một vật (bỏ qua sức cản không khí). Theo phương ngang, vật chuyển động:",
      "o": [
        "thẳng đều",
        "nhanh dần đều",
        "chậm dần đều",
        "tròn đều"
      ],
      "c": 0,
      "h": "Theo phương ngang có lực nào tác dụng lên vật không?",
      "e": "Chỉ có trọng lực, hướng thẳng đứng. Theo phương ngang không có lực nên vận tốc ngang v₀ không đổi: chuyển động thẳng đều.",
      "tr": [
        -1,
        0,
        0,
        -1
      ]
    },
    {
      "t": "Hai vật cùng độ cao: vật A thả rơi tự do, vật B ném ngang với vận tốc v₀. Vật nào chạm đất trước?",
      "o": [
        "Chạm đất cùng lúc",
        "A chạm đất trước vì không bị đẩy đi xa",
        "B chạm đất trước vì có thêm vận tốc",
        "Không xác định được"
      ],
      "c": 0,
      "h": "Theo phương thẳng đứng, hai vật có điều kiện giống nhau không?",
      "e": "Theo phương thẳng đứng cả hai đều bắt đầu từ nghỉ và chỉ chịu trọng lực, nên cùng thời gian rơi t = √(2h/g).",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì chuyển động theo phương thẳng đứng giống nhau, không phụ thuộc v₀",
          "Vì B nhẹ hơn A",
          "Vì B không chịu trọng lực",
          "Vì v₀ làm B rơi chậm hơn"
        ],
        "c": 0
      },
      "tr": [
        -1,
        1,
        1,
        -1
      ]
    },
    {
      "t": "Ném ngang từ độ cao 20 m (g = 10 m/s²). Thời gian vật bay là:",
      "o": [
        "2 s",
        "4 s",
        "1 s",
        "20 s"
      ],
      "c": 0,
      "h": "t = √(2h/g). Đừng quên lấy căn.",
      "e": "t = √(2·20/10) = √4 = 2 s. Không lấy căn cho 4 s.",
      "tr": [
        -1,
        -1,
        -1,
        -1
      ]
    },
    {
      "t": "Ném ngang từ độ cao 20 m với v₀ = 15 m/s (g = 10 m/s²). Tầm xa của vật là:",
      "o": [
        "30 m",
        "15 m",
        "60 m",
        "300 m"
      ],
      "c": 0,
      "h": "Tầm xa = v₀ × thời gian bay. Thời gian bay là bao nhiêu?",
      "e": "t = 2 s nên L = v₀·t = 15·2 = 30 m. Nhầm t = 4 s (không lấy căn) cho 60 m.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì theo phương ngang vật chuyển động đều nên L = v₀·t",
          "Vì L = ½gt²",
          "Vì tầm xa bằng độ cao",
          "Vì vật bay thẳng xuống"
        ],
        "c": 0
      },
      "tr": [
        -1,
        -1,
        2,
        -1
      ]
    }
  ],
  "MS": [
    {
      "t": "Ném từ độ cao 20 m sao cho tầm xa đúng 30 m.",
      "h": "Thời gian bay là 2 s. L = v₀·t_bay.",
      "d": "t_bay = 2 s, v₀ = 30/2 = 15 m/s. Thanh trượt bước 5 nên v₀ = 15 là giá trị cần.",
      "k": "L = v₀·√(2h/g)."
    },
    {
      "t": "Làm cho thời gian bay đúng 3 s.",
      "h": "t = √(2h/g) nên h = ½·g·t² = 5·9.",
      "d": "h = ½·10·3² = 45 m. Thời gian bay chỉ phụ thuộc độ cao, không phụ thuộc v₀.",
      "k": "Thời gian bay chỉ phụ thuộc h (và g)."
    },
    {
      "t": "Đặt tầm xa đúng 60 m.",
      "h": "L = v₀·√(2h/g). Thử h = 20 hoặc h = 45 và tìm v₀ trong dãy 5, 10, ..., 30.",
      "d": "Có hai cách: h = 20 m (t = 2 s) với v₀ = 30 m/s, hoặc h = 45 m (t = 3 s) với v₀ = 20 m/s.",
      "k": "Cùng tầm xa có thể đạt bằng nhiều cặp (v₀, h) khác nhau."
    }
  ],
  "TF": [
    {
      "t": "Về chuyển động ném ngang (bỏ qua sức cản):",
      "s": [
        {
          "t": "Theo phương ngang là chuyển động thẳng đều.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Theo phương thẳng đứng là rơi tự do.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Thời gian bay phụ thuộc vận tốc ném v₀.",
          "v": false,
          "e": "Sai: chỉ phụ thuộc độ cao."
        },
        {
          "t": "Quỹ đạo là một nhánh của parabol.",
          "v": true,
          "e": "Đúng."
        }
      ]
    },
    {
      "t": "Về tầm xa và thời gian bay:",
      "s": [
        {
          "t": "Tăng độ cao lên 4 lần thì thời gian bay tăng 2 lần.",
          "v": true,
          "e": "Đúng: t ∝ √h."
        },
        {
          "t": "Tăng v₀ gấp đôi (h không đổi) thì tầm xa tăng gấp đôi.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Tăng độ cao gấp đôi thì tầm xa tăng gấp đôi.",
          "v": false,
          "e": "Sai: tăng √2 lần."
        },
        {
          "t": "Khi chạm đất vận tốc của vật có phương nằm ngang.",
          "v": false,
          "e": "Sai: có thêm thành phần thẳng đứng v_y = gt."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Nghĩ theo phương ngang vật cũng nhanh dần",
      "w": "Thấy vật rơi nhanh dần nên cho cả hai phương đều nhanh dần.",
      "f": "Chỉ có trọng lực (thẳng đứng). Phương ngang vận tốc không đổi."
    },
    {
      "t": "Cho rằng ném mạnh hơn thì bay lâu hơn",
      "w": "Tăng v₀ nghĩ vật ở trên không lâu hơn.",
      "f": "Thời gian bay chỉ do độ cao quyết định: t = √(2h/g)."
    },
    {
      "t": "Tưởng tầm xa tỉ lệ thuận với độ cao",
      "w": "Độ cao gấp đôi nên tầm xa gấp đôi.",
      "f": "L = v₀√(2h/g), độ cao gấp đôi chỉ làm L tăng √2 lần."
    },
    {
      "t": "Quên vận tốc tổng hợp khi chạm đất",
      "w": "Chỉ tính v₀ hoặc chỉ tính gt.",
      "f": "v = √(v₀² + (gt)²) vì hai thành phần vuông góc."
    }
  ],
  "MORE": "<p><b>Ném xiên.</b> Khi ném lên một góc α, tầm xa lớn nhất khi α = 45° (cùng độ cao ném và rơi, bỏ qua sức cản).</p><p><b>Sức cản không khí.</b> Trong thực tế bóng và tên lửa chịu lực cản nên quỹ đạo lệch khỏi parabol.</p>"
};
