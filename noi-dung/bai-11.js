/* ============================================================
   NỘI DUNG BÀI 11. MỘT SỐ LỰC TRONG THỰC TIỄN
   Thầy/cô sửa CHỮ trong file này (hoặc dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   t = câu hỏi | o = 4 phương án | c = số thứ tự đáp án đúng (đếm từ 0)
   h = gợi ý | e = giải thích | r = câu hỏi "vì sao" | tr = bẫy ứng với từng phương án (đừng sửa)
   MS = lời 3 nhiệm vụ thí nghiệm (con số trong lời phải khớp điều kiện chấm, đừng đổi số)
   TF = 2 câu đúng/sai, mỗi câu 4 ý (v: true = Đúng, false = Sai)
   TRAPS = bẫy tư duy (t: tên, w: cái bẫy, f: cách tránh) | MORE = phần Biết thêm
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL10-11",
  "chapter": "Chương 3 · Động lực học",
  "title": "Bài 11. Một số lực trong thực tiễn",
  "intro": "Trọng lực, lực ma sát, lực căng dây và lực đẩy Archimedes. Em sẽ kéo một khối gỗ trên sàn để xem ma sát thay đổi thế nào (lấy g = 10 m/s²). Mặt bàn ngang, lực kéo ngang, vật ban đầu đứng yên; trong mô hình này μ nghỉ bằng μ trượt.",
  "END": "Ma sát nghỉ tự điều chỉnh theo lực kéo cho đến một giới hạn; chỉ khi vượt giới hạn vật mới trượt.",
  "total": 10,
  "MINTH": 9,
  "Q": [
    {
      "t": "Vật 2 kg đứng yên trên mặt bàn ngang (g = 10 m/s²). Độ lớn phản lực của mặt bàn lên vật là:",
      "o": [
        "20 N",
        "2 N",
        "0",
        "200 N"
      ],
      "c": 0,
      "h": "Vật đứng yên theo phương thẳng đứng nên N cân bằng với trọng lượng P = m·g.",
      "e": "N = P = mg = 2·10 = 20 N. Nhầm khối lượng (kg) với trọng lượng (N) cho 2.",
      "tr": [
        -1,
        0,
        -1,
        -1
      ]
    },
    {
      "t": "Vật 5 kg trên sàn ngang, hệ số ma sát 0,4. Kéo bằng lực ngang 15 N, vật vẫn đứng yên. Lực ma sát tác dụng lên vật là:",
      "o": [
        "15 N",
        "20 N",
        "0",
        "5 N"
      ],
      "c": 0,
      "h": "Vật đứng yên thì hợp lực ngang bằng 0. Ma sát nghỉ cân bằng với lực kéo.",
      "e": "Lực ma sát nghỉ cực đại là μN = 0,4·50 = 20 N. Lực kéo 15 N chưa vượt nên ma sát nghỉ bằng 15 N. Con số 20 N chỉ là giới hạn, không phải giá trị lúc này.",
      "tr": [
        -1,
        1,
        -1,
        -1
      ]
    },
    {
      "t": "Vật có thể tích 2 lít chìm hoàn toàn trong nước (ρ = 1000 kg/m³, g = 10 m/s²). Lực đẩy Archimedes là:",
      "o": [
        "20 N",
        "2000 N",
        "200 N",
        "0,2 N"
      ],
      "c": 0,
      "h": "F_A = ρ·V·g. Đổi 2 lít sang m³ trước (1 lít = 0,001 m³).",
      "e": "F_A = 1000 · 0,002 · 10 = 20 N. Quên đổi lít sang m³ cho kết quả lớn gấp 1000 lần.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì lực đẩy bằng trọng lượng phần chất lỏng bị vật chiếm chỗ",
          "Vì lực đẩy bằng trọng lượng của vật",
          "Vì lực đẩy không phụ thuộc thể tích",
          "Vì nước luôn đẩy 10 N"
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
      "t": "Hai vật cùng thể tích cùng chìm hoàn toàn trong nước, vật A nặng gấp ba vật B. Lực đẩy Archimedes lên A so với B:",
      "o": [
        "bằng nhau",
        "gấp ba lần",
        "bằng một phần ba",
        "không xác định"
      ],
      "c": 0,
      "h": "F_A = ρ·V·g chứa đại lượng nào của vật chìm?",
      "e": "F_A chỉ phụ thuộc khối lượng riêng chất lỏng, thể tích phần chìm và g, không phụ thuộc khối lượng của vật. Hai vật cùng V nên F_A bằng nhau.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì F_A phụ thuộc thể tích phần chìm, không phụ thuộc khối lượng vật",
          "Vì vật nặng bị đẩy mạnh hơn",
          "Vì cả hai chìm nên F_A bằng 0",
          "Vì F_A phụ thuộc màu vật"
        ],
        "c": 0
      },
      "tr": [
        -1,
        3,
        3,
        -1
      ]
    }
  ],
  "MS": [
    {
      "t": "Với m = 5 kg và μ = 0,4, đặt lực kéo 15 N sao cho vật vẫn đứng yên. Lực ma sát lúc đó là bao nhiêu?",
      "h": "μN = 0,4·50 = 20 N. Lực kéo phải nhỏ hơn giới hạn này.",
      "d": "F = 15 N < 20 N nên vật không trượt, ma sát nghỉ bằng 15 N.",
      "k": "Ma sát nghỉ bằng lực kéo cho đến giới hạn μN."
    },
    {
      "t": "Với m = 5 kg và μ = 0,4, kéo bằng 30 N. Quan sát gia tốc.",
      "h": "F = 30 > μN = 20: vật trượt, a = (F − μN)/m.",
      "d": "a = (30 − 20)/5 = 2 m/s².",
      "k": "Khi trượt, ma sát bằng μN và a = (F − μN)/m."
    },
    {
      "t": "Chọn m và μ sao cho lực ma sát trượt đúng 10 N, rồi đặt lực kéo lớn hơn 10 N để vật trượt.",
      "h": "μ·m·g = 10 nên μ·m = 1. Ví dụ m = 5, μ = 0,2.",
      "d": "Ví dụ m = 5 kg, μ = 0,2: F_ms = 0,2·5·10 = 10 N.",
      "k": "Ma sát trượt F_ms = μN không phụ thuộc diện tích tiếp xúc hay vận tốc, chỉ phụ thuộc μ và N."
    }
  ],
  "TF": [
    {
      "t": "Về trọng lực, ma sát, lực căng, lực đẩy Archimedes:",
      "s": [
        {
          "t": "Trọng lực có độ lớn P = m·g.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Độ lớn lực ma sát trượt tỉ lệ với áp lực N.",
          "v": true,
          "e": "Đúng: F_ms = μN."
        },
        {
          "t": "Lực căng dây luôn bằng trọng lượng của vật treo.",
          "v": false,
          "e": "Sai: chỉ bằng khi vật cân bằng."
        },
        {
          "t": "Lực đẩy Archimedes phụ thuộc khối lượng riêng của vật chìm.",
          "v": false,
          "e": "Sai: phụ thuộc khối lượng riêng chất lỏng và thể tích phần chìm."
        }
      ]
    },
    {
      "t": "Về ma sát và lực đẩy:",
      "s": [
        {
          "t": "Khi lực kéo chưa đủ để vật trượt, ma sát nghỉ bằng lực kéo.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Ma sát nghỉ cực đại thường không nhỏ hơn ma sát trượt.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Vật nặng 20 N luôn có áp lực lên mọi mặt phẳng bằng 20 N.",
          "v": false,
          "e": "Sai: trên mặt phẳng nghiêng N nhỏ hơn P."
        },
        {
          "t": "Tăng thể tích phần chìm gấp đôi thì lực đẩy Archimedes gấp đôi.",
          "v": true,
          "e": "Đúng: F_A = ρVg."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Nhầm kilôgam với niutơn",
      "w": "Vật 2 kg nên \"trọng lượng 2 N\".",
      "f": "P = m·g = 20 N. Khối lượng đo bằng kg, trọng lượng bằng N."
    },
    {
      "t": "Cho rằng ma sát nghỉ luôn bằng μN",
      "w": "Tính ma sát nghỉ 20 N trong khi kéo mới 15 N.",
      "f": "μN là giới hạn trên. Chưa trượt thì ma sát nghỉ bằng lực kéo."
    },
    {
      "t": "Nghĩ ma sát chỉ có hại",
      "w": "Coi ma sát là lực cản cần loại bỏ.",
      "f": "Không có ma sát nghỉ thì xe không tăng tốc được, người không đi được."
    },
    {
      "t": "Nghĩ lực đẩy Archimedes phụ thuộc trọng lượng vật",
      "w": "Vật nặng gấp ba thì bị đẩy mạnh gấp ba.",
      "f": "F_A = ρVg chỉ phụ thuộc chất lỏng và thể tích phần chìm."
    }
  ],
  "MORE": "<p><b>Vật nổi, vật chìm.</b> Vật nổi khi lực đẩy Archimedes có thể cân bằng với trọng lượng, tức khối lượng riêng nhỏ hơn chất lỏng.</p><p><b>Lực căng dây.</b> Dây nhẹ, không giãn truyền lực căng bằng nhau dọc dây; hướng dọc dây, từ vật về phía dây.</p>"
};
