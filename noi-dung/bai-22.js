/* ============================================================
   NỘI DUNG BÀI 22. BIẾN DẠNG CỦA VẬT RẮN. ĐẶC TÍNH CỦA LÒ XO
   Thầy/cô sửa CHỮ trong file này (hoặc dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   t = câu hỏi | o = 4 phương án | c = số thứ tự đáp án đúng (đếm từ 0)
   h = gợi ý | e = giải thích | r = câu hỏi "vì sao" | tr = bẫy ứng với từng phương án (đừng sửa)
   MS = lời 3 nhiệm vụ thí nghiệm (con số trong lời phải khớp điều kiện chấm, đừng đổi số)
   TF = 2 câu đúng/sai, mỗi câu 4 ý (v: true = Đúng, false = Sai)
   TRAPS = bẫy tư duy (t: tên, w: cái bẫy, f: cách tránh) | MORE = phần Biết thêm
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL10-22",
  "chapter": "Chương 7 · Biến dạng của vật rắn",
  "title": "Bài 22. Biến dạng của vật rắn. Đặc tính của lò xo",
  "intro": "Treo vật vào lò xo: lò xo giãn ra. Trong giới hạn đàn hồi, bỏ vật đi thì lò xo về chiều dài ban đầu; vượt giới hạn thì biến dạng vĩnh viễn. Độ cứng k cho biết, trong vùng lò xo còn tuân theo Hooke, muốn giãn thêm 1 m cần lực bao nhiêu N (vật treo đã đứng yên nên mg = kΔl). Lấy g = 10 m/s², giới hạn đàn hồi của lò xo trong bài là Δl = 12 cm.",
  "END": "Vượt giới hạn đàn hồi thì vật không còn trở lại như cũ, kể cả khi đã bỏ lực.",
  "total": 10,
  "MINTH": 9,
  "Q": [
    {
      "t": "Biến dạng đàn hồi là biến dạng mà:",
      "o": [
        "khi bỏ lực tác dụng, vật lấy lại hình dạng và kích thước ban đầu",
        "vật luôn bị dài thêm",
        "vật bị gãy",
        "vật không lấy lại hình dạng ban đầu"
      ],
      "c": 0,
      "h": "Đàn hồi nghĩa là \"trở về như cũ\".",
      "e": "Biến dạng đàn hồi tự mất đi khi bỏ lực, miễn không vượt giới hạn đàn hồi.",
      "tr": [
        -1,
        -1,
        -1,
        0
      ]
    },
    {
      "t": "Lò xo k = 50 N/m treo vật 0,2 kg (g = 10 m/s²). Độ giãn của lò xo là:",
      "o": [
        "4 cm",
        "0,4 cm",
        "40 cm",
        "2 cm"
      ],
      "c": 0,
      "h": "Trọng lượng bằng lực đàn hồi: m·g = k·Δl. Đổi mét ra cm cuối cùng.",
      "e": "Δl = mg/k = 2/50 = 0,04 m = 4 cm.",
      "tr": [
        -1,
        -1,
        -1,
        -1
      ]
    },
    {
      "t": "Kéo lò xo giãn quá giới hạn đàn hồi rồi thả ra. Lò xo:",
      "o": [
        "không trở lại chiều dài ban đầu",
        "luôn trở lại chiều dài ban đầu",
        "co ngắn hơn ban đầu",
        "biến mất"
      ],
      "c": 0,
      "h": "Giới hạn đàn hồi là mốc để phân biệt hai loại biến dạng.",
      "e": "Vượt giới hạn, biến dạng thành dẻo (vĩnh viễn): lò xo giữ lại một phần độ giãn.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì đã vượt giới hạn đàn hồi nên biến dạng dẻo",
          "Vì lò xo nhẹ",
          "Vì thả quá nhanh",
          "Vì mất khối lượng"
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
      "t": "Lò xo k = 100 N/m. Muốn lò xo giãn 2 cm cần lực kéo:",
      "o": [
        "2 N",
        "200 N",
        "0,02 N",
        "50 N"
      ],
      "c": 0,
      "h": "Đổi 2 cm sang m trước: F = k·Δl.",
      "e": "F = 100·0,02 = 2 N. Quên đổi cm sang m cho 200 N.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì phải đổi độ giãn sang mét khi dùng k theo N/m",
          "Vì k tính bằng N/cm",
          "Vì lực bằng độ giãn",
          "Vì đơn vị không quan trọng"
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
      "t": "Treo vật 500 g vào lò xo k = 100 N/m. Đọc độ giãn.",
      "h": "Δl = m·g/k.",
      "d": "Δl = 5/100 = 0,05 m = 5 cm.",
      "k": "Lò xo cứng hơn thì giãn ít hơn."
    },
    {
      "t": "Chọn m và k để lò xo giãn đúng 4 cm.",
      "h": "Δl(cm) = m(g)/k. Cần m/k = 4.",
      "d": "Ví dụ m = 200 g, k = 50 N/m.",
      "k": "Δl tỉ lệ thuận m, tỉ lệ nghịch k."
    },
    {
      "t": "Làm lò xo vượt giới hạn đàn hồi (Δl > 12 cm).",
      "h": "Cần m/k > 12.",
      "d": "Ví dụ m = 1000 g, k = 50: tại ngưỡng 12 cm lực đàn hồi chỉ 6 N, nhỏ hơn trọng lượng 10 N. Vật vượt ngưỡng của mô hình, lò xo biến dạng vĩnh viễn và định luật Hooke không còn cho biết độ giãn thật.",
      "k": "Quá giới hạn đàn hồi thì lò xo không về hình dạng cũ."
    }
  ],
  "TF": [
    {
      "t": "Về biến dạng:",
      "s": [
        {
          "t": "Biến dạng đàn hồi mất đi khi bỏ lực.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Mọi vật bị kéo giãn đều trở lại như cũ khi bỏ lực.",
          "v": false,
          "e": "Sai: vượt giới hạn thì không."
        },
        {
          "t": "Giới hạn đàn hồi của mỗi vật liệu có thể khác nhau.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Biến dạng dẻo là biến dạng không mất đi khi bỏ lực.",
          "v": true,
          "e": "Đúng."
        }
      ]
    },
    {
      "t": "Về lò xo:",
      "s": [
        {
          "t": "Lò xo có k = 50 N/m nghĩa là muốn giãn 1 m cần lực 50 N (mỗi cm cần 0,5 N).",
          "v": true,
          "e": "Đúng: k là lực cần cho mỗi mét biến dạng."
        },
        {
          "t": "Lò xo có k lớn thì giãn nhiều hơn với cùng lực.",
          "v": false,
          "e": "Sai: giãn ít hơn."
        },
        {
          "t": "Khi treo vật đứng yên, lực đàn hồi cân bằng với trọng lực.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Có thể dùng độ giãn tính bằng cm trực tiếp trong F = k·Δl với k theo N/m.",
          "v": false,
          "e": "Sai: phải đổi sang mét."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Quên đổi cm sang mét",
      "w": "Dùng Δl = 2 trong F = kΔl.",
      "f": "k theo N/m thì Δl phải theo mét."
    },
    {
      "t": "Cho rằng lò xo luôn đàn hồi",
      "w": "Kéo bao nhiêu cũng về như cũ.",
      "f": "Có giới hạn đàn hồi."
    },
    {
      "t": "Nhầm độ giãn với chiều dài lò xo",
      "w": "Lấy chiều dài hiện tại làm Δl.",
      "f": "Δl = l − l₀."
    },
    {
      "t": "Nghĩ k phụ thuộc lực kéo",
      "w": "Kéo mạnh hơn thì k lớn hơn.",
      "f": "k là đặc trưng của lò xo, không đổi trong giới hạn đàn hồi."
    }
  ],
  "MORE": "<p><b>Ứng dụng.</b> Cân lò xo, giảm xóc xe, nệm lò xo... đều dùng biến dạng đàn hồi.</p><p><b>Nén và giãn.</b> Lò xo cũng bị nén; lực đàn hồi luôn chống lại biến dạng, hướng về vị trí tự nhiên.</p>"
};
