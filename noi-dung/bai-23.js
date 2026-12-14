/* ============================================================
   NỘI DUNG BÀI 23. ĐỊNH LUẬT HOOKE
   Thầy/cô sửa CHỮ trong file này (hoặc dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   t = câu hỏi | o = 4 phương án | c = số thứ tự đáp án đúng (đếm từ 0)
   h = gợi ý | e = giải thích | r = câu hỏi "vì sao" | tr = bẫy ứng với từng phương án (đừng sửa)
   MS = lời 3 nhiệm vụ thí nghiệm (con số trong lời phải khớp điều kiện chấm, đừng đổi số)
   TF = 2 câu đúng/sai, mỗi câu 4 ý (v: true = Đúng, false = Sai)
   TRAPS = bẫy tư duy (t: tên, w: cái bẫy, f: cách tránh) | MORE = phần Biết thêm
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL10-23",
  "chapter": "Chương 7 · Biến dạng của vật rắn",
  "title": "Bài 23. Định luật Hooke",
  "intro": "Trong giới hạn đàn hồi, lực đàn hồi tỉ lệ thuận với độ biến dạng: F = k·Δl. Độ cứng k cho biết muốn lò xo giãn hoặc nén thêm 1 mét thì cần lực bao nhiêu niutơn (k = 100 N/m: mỗi cm cần 1 N). Lò xo cứng thì k lớn, mỗi cm biến dạng đòi nhiều lực. Trong vùng tuân theo Hooke, đồ thị độ lớn lực F theo độ biến dạng Δl là đường thẳng qua gốc; nếu Δl tính bằng mét thì độ dốc chính là k (N/m), còn trục dưới đây vẽ bằng cm nên độ dốc đọc ra là k/100 N/cm.",
  "END": "k là \"giá\" của mỗi mét biến dạng: k càng lớn, mỗi đoạn giãn càng tốn nhiều lực, lò xo càng cứng.",
  "total": 10,
  "MINTH": 9,
  "Q": [
    {
      "t": "Lò xo A có độ cứng k = 200 N/m, lò xo B có k = 50 N/m. Điều đó cho biết:",
      "o": [
        "để giãn cùng một đoạn, lò xo A cần lực lớn gấp 4 lần lò xo B",
        "lò xo A dài hơn lò xo B 4 lần",
        "lò xo A nặng hơn lò xo B 4 lần",
        "với cùng một lực kéo, lò xo A giãn nhiều hơn lò xo B"
      ],
      "c": 0,
      "h": "k cho biết: muốn làm lò xo giãn (hoặc nén) 1 mét thì cần lực bao nhiêu niutơn.",
      "e": "k = 200 N/m nghĩa là muốn giãn 1 m cần 200 N (giãn 1 cm cần 2 N). Lò xo B: giãn 1 m cần 50 N. Cùng độ giãn thì A cần lực gấp 4 lần: A cứng hơn. Cùng một lực thì A giãn ít hơn, không phải nhiều hơn.",
      "tr": [
        -1,
        -1,
        -1,
        0
      ]
    },
    {
      "t": "Kéo lò xo bằng lực 6 N thì lò xo giãn 3 cm. Độ cứng của lò xo là:",
      "o": [
        "200 N/m",
        "2 N/m",
        "18 N/m",
        "0,5 N/m"
      ],
      "c": 0,
      "h": "k = F/Δl, nhớ đổi cm sang m.",
      "e": "k = 6/0,03 = 200 N/m. Quên đổi cm sang m cho 2 N/m.",
      "tr": [
        -1,
        0,
        -1,
        -1
      ]
    },
    {
      "t": "Với cùng lực kéo, lò xo A giãn gấp đôi lò xo B. So sánh độ cứng:",
      "o": [
        "k_A bằng một nửa k_B",
        "k_A gấp đôi k_B",
        "k_A bằng k_B",
        "không so sánh được"
      ],
      "c": 0,
      "h": "k = F/Δl.",
      "e": "Cùng F, Δl_A = 2Δl_B nên k_A = k_B/2: lò xo A mềm hơn.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì k = F/Δl, cùng F mà giãn nhiều hơn thì k nhỏ hơn",
          "Vì k tỉ lệ với Δl",
          "Vì A dài hơn",
          "Vì F khác nhau"
        ],
        "c": 0
      },
      "tr": [
        -1,
        1,
        -1,
        -1
      ]
    },
    {
      "t": "Trên đồ thị F theo Δl của lò xo, độ dốc của đường thẳng đại diện cho:",
      "o": [
        "độ cứng k",
        "khối lượng vật",
        "chiều dài lò xo",
        "gia tốc"
      ],
      "c": 0,
      "h": "F = k·Δl là dạng y = a·x.",
      "e": "Hệ số góc của đường F–Δl là k. Đường dốc hơn là lò xo cứng hơn.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì F = kΔl nên k là hệ số góc",
          "Vì F không phụ thuộc Δl",
          "Vì đồ thị là hình tròn",
          "Vì k bằng Δl"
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
      "t": "Đặt k = 200 N/m và F = 10 N. Đọc độ giãn.",
      "h": "Δl = F/k.",
      "d": "Mỗi cm cần 200/100 = 2 N nên 10 N giãn 10/2 = 5 cm (hay Δl = 10/200 = 0,05 m).",
      "k": "k = 200 N/m: mỗi mét biến dạng cần 200 N, mỗi cm cần 2 N."
    },
    {
      "t": "Với F = 5 N, chọn k để lò xo giãn đúng 2,5 cm.",
      "h": "k = F/Δl = 5/0,025.",
      "d": "Giãn 2,5 cm mà cần 5 N nên mỗi cm cần 2 N, tức k = 200 N/m.",
      "k": "k là lực cần cho mỗi mét biến dạng: cùng lực, lò xo cứng hơn giãn ít hơn."
    },
    {
      "t": "Chọn k và F sao cho lò xo giãn đúng 10 cm với F = 10 N.",
      "h": "k = 10/0,1.",
      "d": "Giãn 10 cm cần 10 N nên mỗi cm cần 1 N, tức k = 100 N/m.",
      "k": "k = F/Δl: lực ứng với mỗi mét giãn."
    }
  ],
  "TF": [
    {
      "t": "Về định luật Hooke:",
      "s": [
        {
          "t": "F = k·Δl chỉ đúng trong giới hạn đàn hồi.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Đồ thị F theo Δl là đường thẳng qua gốc tọa độ.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Lực đàn hồi càng lớn khi lò xo biến dạng càng ít.",
          "v": false,
          "e": "Sai: tỉ lệ thuận với biến dạng."
        },
        {
          "t": "Độ cứng k phụ thuộc vào lực kéo.",
          "v": false,
          "e": "Sai: k đặc trưng cho lò xo."
        }
      ]
    },
    {
      "t": "Về độ cứng:",
      "s": [
        {
          "t": "k = 100 N/m nghĩa là muốn lò xo giãn 1 m cần lực 100 N (hay 1 N cho mỗi cm).",
          "v": true,
          "e": "Đúng: k là lực ứng với mỗi mét biến dạng."
        },
        {
          "t": "Hai lò xo giống nhau ghép song song có độ cứng tương đương lớn hơn.",
          "v": true,
          "e": "Đúng: k = k₁ + k₂."
        },
        {
          "t": "Lò xo có k lớn thì dễ giãn hơn.",
          "v": false,
          "e": "Sai: khó giãn hơn."
        },
        {
          "t": "Lực đàn hồi luôn có chiều chống lại sự biến dạng.",
          "v": true,
          "e": "Đúng."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Quên giới hạn đàn hồi",
      "w": "Áp dụng F = kΔl cho mọi độ giãn.",
      "f": "Chỉ đúng khi chưa vượt giới hạn đàn hồi."
    },
    {
      "t": "Quên đổi cm sang m",
      "w": "Dùng Δl = 3 trong công thức với k theo N/m.",
      "f": "Đổi sang mét trước."
    },
    {
      "t": "Học k như một chữ trong công thức",
      "w": "Chỉ nhớ k = F/Δl mà không biết k nói lên điều gì.",
      "f": "k là lực cần cho mỗi mét biến dạng: k lớn nghĩa là lò xo \"đắt lực\", khó giãn. Kéo mạnh hơn không làm k tăng; chỉ F tăng theo Δl."
    },
    {
      "t": "Đọc nhầm độ dốc đồ thị",
      "w": "Lấy Δl chia F thay vì F chia Δl.",
      "f": "k = F/Δl là hệ số góc."
    }
  ],
  "MORE": "<p><b>Ghép lò xo.</b> Song song: k = k₁ + k₂. Nối tiếp: 1/k = 1/k₁ + 1/k₂.</p><p><b>Robert Hooke.</b> Phát biểu định luật vào thế kỉ 17 khi nghiên cứu lò xo đồng hồ.</p>"
};
