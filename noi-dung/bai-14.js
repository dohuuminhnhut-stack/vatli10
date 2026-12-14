/* ============================================================
   NỘI DUNG BÀI 14. MOMEN LỰC. ĐIỀU KIỆN CÂN BẰNG CỦA VẬT
   Thầy/cô sửa CHỮ trong file này (hoặc dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   t = câu hỏi | o = 4 phương án | c = số thứ tự đáp án đúng (đếm từ 0)
   h = gợi ý | e = giải thích | r = câu hỏi "vì sao" | tr = bẫy ứng với từng phương án (đừng sửa)
   MS = lời 3 nhiệm vụ thí nghiệm (con số trong lời phải khớp điều kiện chấm, đừng đổi số)
   TF = 2 câu đúng/sai, mỗi câu 4 ý (v: true = Đúng, false = Sai)
   TRAPS = bẫy tư duy (t: tên, w: cái bẫy, f: cách tránh) | MORE = phần Biết thêm
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL10-14",
  "chapter": "Chương 3 · Động lực học",
  "title": "Bài 14. Momen lực. Điều kiện cân bằng của vật",
  "intro": "Một lực làm vật quay mạnh hay yếu phụ thuộc vào cả độ lớn lực và khoảng cách đến trục. Em sẽ cân bằng bập bênh bằng quy tắc momen (g = 10 m/s²). Bập bênh đối xứng, bỏ qua khối lượng thanh.",
  "END": "Muốn cân bằng, lực nhỏ phải đặt xa trục hơn: tích lực nhân cánh tay đòn hai bên phải bằng nhau.",
  "total": 10,
  "MINTH": 9,
  "Q": [
    {
      "t": "Momen của lực F đối với một trục quay có độ lớn M = F·d. Trong đó d là:",
      "o": [
        "khoảng cách từ trục quay đến giá của lực",
        "khoảng cách từ trục quay đến điểm đặt của lực",
        "chiều dài của vật",
        "độ dài vectơ lực"
      ],
      "c": 0,
      "h": "d là khoảng cách ngắn nhất từ trục đến đường thẳng chứa lực.",
      "e": "d là cánh tay đòn: khoảng cách từ trục đến giá của lực. Khi lực không vuông góc với cán, khoảng cách tới điểm đặt không phải cánh tay đòn.",
      "tr": [
        -1,
        0,
        -1,
        -1
      ]
    },
    {
      "t": "Hai bạn ngồi trên bập bênh đang cân bằng. Bạn A nặng 40 kg ngồi cách trục 1,5 m. Bạn B nặng 60 kg ngồi cách trục:",
      "o": [
        "1 m",
        "2,25 m",
        "1,5 m",
        "0,67 m"
      ],
      "c": 0,
      "h": "Cân bằng khi m₁d₁ = m₂d₂.",
      "e": "40·1,5 = 60·d nên d = 1 m. Người nặng hơn ngồi gần trục hơn.",
      "tr": [
        -1,
        1,
        1,
        -1
      ]
    },
    {
      "t": "Vật có trục quay cố định cân bằng khi:",
      "o": [
        "tổng momen làm quay thuận chiều kim đồng hồ bằng tổng momen ngược chiều",
        "tổng các lực bằng 0 là đủ",
        "các lực có độ lớn bằng nhau",
        "các lực có cùng điểm đặt"
      ],
      "c": 0,
      "h": "Điều kiện nói về momen, không chỉ về lực.",
      "e": "Quy tắc momen: tổng momen thuận bằng tổng momen ngược. Chỉ có tổng lực bằng 0 thì vật vẫn có thể quay (ví dụ cặp lực).",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì vật quay được dù tổng lực bằng 0 nếu momen không triệt tiêu",
          "Vì lực không gây quay",
          "Vì momen luôn bằng 0",
          "Vì trục quay không cần cố định"
        ],
        "c": 0
      },
      "tr": [
        -1,
        3,
        1,
        -1
      ]
    },
    {
      "t": "Cờ lê dài 0,2 m. Tác dụng lực 50 N vuông góc với cán ở đầu cờ lê. Momen đối với đai ốc là:",
      "o": [
        "10 N·m",
        "250 N·m",
        "100 N·m",
        "2,5 N·m"
      ],
      "c": 0,
      "h": "M = F·d với d = 0,2 m.",
      "e": "M = 50 · 0,2 = 10 N·m. Chia 50/0,2 cho 250 là nhầm công thức.",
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
      "t": "Làm bập bênh cân bằng với hai vật có khối lượng khác nhau.",
      "h": "Vật nặng hơn đặt gần trục hơn: m₁d₁ = m₂d₂.",
      "d": "Ví dụ m₁ = 4, d₁ = 3, m₂ = 6, d₂ = 2: 4·3 = 6·2.",
      "k": "Quy tắc momen: m₁d₁ = m₂d₂ khi cân bằng."
    },
    {
      "t": "Làm cân bằng với vật phải nặng gấp ba vật trái (m_2 = 3m_1).",
      "h": "Cánh tay đòn phải ngắn đi 3 lần.",
      "d": "Ví dụ m₁ = 2, d₁ = 3, m₂ = 6, d₂ = 1: 2·3 = 6·1.",
      "k": "Lực gấp ba thì cánh tay đòn phải bằng một phần ba để momen bằng nhau."
    },
    {
      "t": "Đặt sao cho momen bên phải lớn hơn bên trái đúng 20 N·m.",
      "h": "m₂gd₂ − m₁gd₁ = 20, tức m₂d₂ − m₁d₁ = 2.",
      "d": "Ví dụ m₁d₁ = 6 và m₂d₂ = 8: 80 − 60 = 20 N·m, bập bênh nghiêng phải.",
      "k": "Momen tổng khác 0 làm vật quay về phía momen lớn hơn."
    }
  ],
  "TF": [
    {
      "t": "Về momen lực:",
      "s": [
        {
          "t": "Momen lực có đơn vị N·m.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "M = F·d, d là khoảng cách từ trục đến giá của lực.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Lực có giá đi qua trục quay có momen khác 0.",
          "v": false,
          "e": "Sai: d = 0 nên M = 0."
        },
        {
          "t": "Hai lực bằng nhau luôn gây momen bằng nhau.",
          "v": false,
          "e": "Sai: còn phụ thuộc cánh tay đòn."
        }
      ]
    },
    {
      "t": "Về điều kiện cân bằng:",
      "s": [
        {
          "t": "Vật có trục quay cố định cân bằng về quay khi tổng momen theo chiều kim đồng hồ bằng tổng momen ngược chiều.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Trên bập bênh cân bằng, vật nặng hơn phải ngồi gần trục hơn.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Với vật rắn tự do (bài toán phẳng), chỉ cần tổng các lực bằng 0 là vật cân bằng.",
          "v": false,
          "e": "Sai: còn cần tổng momen bằng 0. Ví dụ hai lực bằng nhau, ngược chiều nhưng có giá khác nhau (ngẫu lực) có tổng lực 0 mà vẫn làm vật quay."
        },
        {
          "t": "Cùng một lực, tăng cánh tay đòn gấp đôi thì momen gấp đôi.",
          "v": true,
          "e": "Đúng."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Lấy khoảng cách tới điểm đặt thay cho cánh tay đòn",
      "w": "Đo từ trục đến chỗ cầm tay, dù lực xiên.",
      "f": "Cánh tay đòn là khoảng cách từ trục đến giá của lực."
    },
    {
      "t": "Nghĩ cân bằng khi hai lực bằng nhau",
      "w": "Hai bạn nặng bằng nhau thì ngồi chỗ nào cũng cân bằng.",
      "f": "Phải so momen F·d, không chỉ so F."
    },
    {
      "t": "Quên chiều quay khi cộng momen",
      "w": "Cộng mọi momen với nhau như số thường.",
      "f": "Momen thuận và ngược chiều kim đồng hồ mang dấu khác nhau."
    },
    {
      "t": "Chỉ kiểm tra tổng lực",
      "w": "Tổng lực bằng 0 thì cho rằng vật không quay.",
      "f": "Hai lực song song ngược chiều bằng nhau (ngẫu lực) có tổng 0 nhưng vẫn làm vật quay."
    }
  ],
  "MORE": "<p><b>Ngẫu lực.</b> Hai lực song song, ngược chiều, cùng độ lớn, tác dụng lên vật: tổng lực bằng 0 nhưng momen khác 0, như hai tay vặn vô lăng.</p><p><b>Đòn bẩy.</b> Kìm, kéo, cái mở nắp chai đều dùng quy tắc momen để nhân lực lên.</p>"
};
