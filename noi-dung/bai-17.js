/* ============================================================
   NỘI DUNG BÀI 17. ĐỘNG NĂNG, THẾ NĂNG. ĐỊNH LUẬT BẢO TOÀN CƠ NĂNG
   Thầy/cô sửa CHỮ trong file này (hoặc dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   t = câu hỏi | o = 4 phương án | c = số thứ tự đáp án đúng (đếm từ 0)
   h = gợi ý | e = giải thích | r = câu hỏi "vì sao" | tr = bẫy ứng với từng phương án (đừng sửa)
   MS = lời 3 nhiệm vụ thí nghiệm (con số trong lời phải khớp điều kiện chấm, đừng đổi số)
   TF = 2 câu đúng/sai, mỗi câu 4 ý (v: true = Đúng, false = Sai)
   TRAPS = bẫy tư duy (t: tên, w: cái bẫy, f: cách tránh) | MORE = phần Biết thêm
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL10-17",
  "chapter": "Chương 4 · Năng lượng, công, công suất",
  "title": "Bài 17. Động năng, thế năng. Định luật bảo toàn cơ năng",
  "intro": "Thả vật rơi: thế năng giảm bao nhiêu thì động năng tăng bấy nhiêu. Lấy g = 10 m/s², bỏ qua sức cản, mốc thế năng tại mặt đất.",
  "END": "Khi chỉ có trọng lực, năng lượng chỉ đổi chỗ giữa thế năng và động năng; tổng của chúng không đổi.",
  "total": 10,
  "MINTH": 9,
  "Q": [
    {
      "t": "Vật 2 kg ở độ cao 5 m so với mặt đất (g = 10 m/s², mốc thế năng tại mặt đất). Thế năng của vật là:",
      "o": [
        "100 J",
        "10 J",
        "20 J",
        "50 J"
      ],
      "c": 0,
      "h": "W_t = m·g·h. Nhân đủ ba số.",
      "e": "W_t = 2·10·5 = 100 J. Thiếu một thừa số (g hoặc h) cho 10 J hoặc 20 J.",
      "tr": [
        -1,
        0,
        0,
        -1
      ]
    },
    {
      "t": "Vật 2 kg chuyển động với tốc độ 3 m/s. Động năng của vật là:",
      "o": [
        "9 J",
        "18 J",
        "6 J",
        "3 J"
      ],
      "c": 0,
      "h": "W_đ = ½·m·v². Bình phương v trước.",
      "e": "W_đ = ½·2·3² = 9 J. Dùng v thay v² cho 6 J; quên ½ cho 18 J.",
      "tr": [
        -1,
        -1,
        2,
        -1
      ]
    },
    {
      "t": "Tốc độ của vật tăng gấp đôi. Động năng của vật:",
      "o": [
        "tăng gấp 4 lần",
        "tăng gấp 2 lần",
        "tăng gấp 8 lần",
        "không đổi"
      ],
      "c": 0,
      "h": "W_đ tỉ lệ với v².",
      "e": "W_đ = ½mv², v gấp đôi thì v² gấp bốn nên W_đ gấp bốn.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì W_đ tỉ lệ với bình phương tốc độ",
          "Vì W_đ tỉ lệ thuận với tốc độ",
          "Vì khối lượng tăng gấp đôi",
          "Vì thế năng tăng"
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
      "t": "Thả vật rơi tự do từ độ cao 20 m (g = 10 m/s²). Tốc độ lúc chạm đất là:",
      "o": [
        "20 m/s",
        "10 m/s",
        "40 m/s",
        "200 m/s"
      ],
      "c": 0,
      "h": "Cơ năng bảo toàn: m·g·h = ½·m·v² ở mặt đất.",
      "e": "v = √(2gh) = √(2·10·20) = √400 = 20 m/s. Khối lượng vật không ảnh hưởng.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì thế năng ban đầu chuyển hết thành động năng khi chạm đất",
          "Vì vật nhận thêm năng lượng từ không khí",
          "Vì thế năng không đổi",
          "Vì động năng ban đầu bằng thế năng ban đầu"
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
      "t": "Vật 2 kg thả từ 10 m. Đặt h để động năng đúng bằng thế năng.",
      "h": "Động năng bằng thế năng khi h = h₀/2.",
      "d": "h = 5 m: W_t = 2·10·5 = 100 J, W_đ = 100 J, mỗi phần bằng nửa cơ năng.",
      "k": "Cơ năng bảo toàn: W_t + W_đ = const."
    },
    {
      "t": "Thả từ h_0 = 20 m. Đặt h = 0 (chạm đất) để thấy tốc độ lúc chạm đất.",
      "h": "h = 0 nghĩa là toàn bộ thế năng đã thành động năng.",
      "d": "v = √(2·10·20) = 20 m/s, không phụ thuộc khối lượng.",
      "k": "Tốc độ chạm đất v = √(2gh₀), không phụ thuộc m."
    },
    {
      "t": "Đặt h sao cho thế năng gấp ba lần động năng (và h > 0).",
      "h": "W_t = 3W_đ nên h = 3(h₀ − h), tức h = 0,75·h₀.",
      "d": "Ví dụ h₀ = 20, h = 15: W_t = 15mg, W_đ = 5mg.",
      "k": "Tỉ lệ W_t : W_đ chỉ phụ thuộc h so với h₀, không phụ thuộc m."
    }
  ],
  "TF": [
    {
      "t": "Về động năng và thế năng:",
      "s": [
        {
          "t": "Động năng W_đ = ½mv².",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Thế năng trọng trường phụ thuộc vào mốc chọn.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Động năng có thể có giá trị âm.",
          "v": false,
          "e": "Sai: m > 0 và v² ≥ 0."
        },
        {
          "t": "Tốc độ tăng gấp đôi thì động năng tăng gấp đôi.",
          "v": false,
          "e": "Sai: gấp bốn."
        }
      ]
    },
    {
      "t": "Về cơ năng:",
      "s": [
        {
          "t": "Chỉ chịu tác dụng của trọng lực thì cơ năng của vật được bảo toàn.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Vật rơi tự do: thế năng giảm, động năng tăng, tổng không đổi.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Có ma sát thì cơ năng vẫn bảo toàn.",
          "v": false,
          "e": "Sai: một phần chuyển thành nhiệt."
        },
        {
          "t": "Cơ năng bằng tổng động năng và thế năng.",
          "v": true,
          "e": "Đúng."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Thiếu một thừa số khi tính thế năng",
      "w": "Tính W_t = m·h hoặc m·g.",
      "f": "W_t = m·g·h: đủ ba đại lượng."
    },
    {
      "t": "Quên mốc thế năng",
      "w": "Đổi mốc nhưng vẫn giữ nguyên giá trị thế năng.",
      "f": "Thế năng thay đổi theo mốc, nhưng độ biến thiên thế năng thì không."
    },
    {
      "t": "Cho động năng tỉ lệ với v",
      "w": "Tốc độ gấp đôi thì động năng gấp đôi.",
      "f": "W_đ tỉ lệ với v²: gấp bốn."
    },
    {
      "t": "Dùng bảo toàn cơ năng khi có ma sát",
      "w": "Bỏ qua công của lực ma sát.",
      "f": "Có lực cản thì cơ năng giảm một lượng bằng công của lực cản."
    }
  ],
  "MORE": "<p><b>Công và độ biến thiên động năng.</b> Công của hợp lực bằng độ biến thiên động năng: A = W_đ2 − W_đ1.</p><p><b>Tàu lượn siêu tốc.</b> Ở điểm cao nhất tàu chậm, ở đáy tàu nhanh nhất: thế năng đổi thành động năng (bỏ qua ma sát).</p>"
};
