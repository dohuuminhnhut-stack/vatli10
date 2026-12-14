/* ============================================================
   NỘI DUNG BÀI 19. CÁC LOẠI VA CHẠM
   Thầy/cô sửa CHỮ trong file này (hoặc dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   t = câu hỏi | o = 4 phương án | c = số thứ tự đáp án đúng (đếm từ 0)
   h = gợi ý | e = giải thích | r = câu hỏi "vì sao" | tr = bẫy ứng với từng phương án (đừng sửa)
   MS = lời 3 nhiệm vụ thí nghiệm (con số trong lời phải khớp điều kiện chấm, đừng đổi số)
   TF = 2 câu đúng/sai, mỗi câu 4 ý (v: true = Đúng, false = Sai)
   TRAPS = bẫy tư duy (t: tên, w: cái bẫy, f: cách tránh) | MORE = phần Biết thêm
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL10-19",
  "chapter": "Chương 5 · Động lượng",
  "title": "Bài 19. Các loại va chạm",
  "intro": "Trong mọi va chạm của hệ kín, động lượng được bảo toàn. Động năng thì khác: va chạm đàn hồi giữ nguyên, va chạm mềm làm mất bớt. Va chạm thẳng, hệ gần kín, hai vật tiến lại gần nhau.",
  "END": "Động lượng luôn bảo toàn trong va chạm của hệ kín; động năng chỉ bảo toàn khi va chạm đàn hồi.",
  "total": 10,
  "MINTH": 9,
  "Q": [
    {
      "t": "Va chạm mềm: sau va chạm hai vật dính vào nhau. Trong hệ kín, đại lượng nào chắc chắn bảo toàn?",
      "o": [
        "động lượng của hệ",
        "động năng của hệ",
        "cả động lượng lẫn động năng",
        "không đại lượng nào"
      ],
      "c": 0,
      "h": "Hệ kín thì luôn có một đại lượng bảo toàn trong mọi va chạm.",
      "e": "Động lượng bảo toàn trong mọi va chạm của hệ kín. Va chạm mềm làm một phần động năng thành nhiệt và biến dạng, nên động năng giảm.",
      "tr": [
        -1,
        0,
        0,
        -1
      ]
    },
    {
      "t": "Xe A 2 kg chạy 6 m/s đuổi theo xe B 1 kg đang đứng yên, va chạm mềm. Vận tốc hai xe sau va chạm là:",
      "o": [
        "4 m/s",
        "6 m/s",
        "3 m/s",
        "9 m/s"
      ],
      "c": 0,
      "h": "m₁v₁ = (m₁ + m₂)·V.",
      "e": "V = (2·6 + 0)/(2 + 1) = 4 m/s.",
      "tr": [
        -1,
        -1,
        -1,
        -1
      ]
    },
    {
      "t": "Hai quả bi-a cùng khối lượng. Bi 1 chạy tới va chạm đàn hồi chính diện vào bi 2 đang đứng yên. Sau va chạm:",
      "o": [
        "bi 1 dừng lại, bi 2 chạy với vận tốc của bi 1 trước đó",
        "cả hai chạy cùng chiều với nửa vận tốc ban đầu",
        "bi 1 bật ngược lại, bi 2 chạy tới",
        "bi 1 chạy tiếp, bi 2 đứng yên"
      ],
      "c": 0,
      "h": "Dùng bảo toàn động lượng và bảo toàn động năng cho hai vật cùng khối lượng.",
      "e": "Hai vật cùng khối lượng va chạm đàn hồi chính diện thì trao đổi vận tốc cho nhau.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì cùng bảo toàn động lượng và động năng nên hai vật trao đổi vận tốc",
          "Vì bi 2 nặng hơn",
          "Vì không có động lượng",
          "Vì bi 1 không có động năng"
        ],
        "c": 0
      },
      "tr": [
        -1,
        3,
        2,
        -1
      ]
    },
    {
      "t": "Trong va chạm mềm giữa hai xe, động năng của hệ:",
      "o": [
        "giảm, phần mất đi chuyển thành nhiệt và biến dạng",
        "tăng",
        "không đổi",
        "luôn bằng 0"
      ],
      "c": 0,
      "h": "Hai xe dính vào nhau thì có biến dạng, có tỏa nhiệt không?",
      "e": "Va chạm mềm không bảo toàn động năng: một phần chuyển thành nhiệt và công làm biến dạng.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì có năng lượng bị chuyển sang dạng khác (nhiệt, biến dạng)",
          "Vì động lượng giảm",
          "Vì khối lượng giảm",
          "Vì xe dừng lại"
        ],
        "c": 0
      },
      "tr": [
        -1,
        -1,
        0,
        -1
      ]
    }
  ],
  "MS": [
    {
      "t": "Va chạm mềm: xe 2 kg chạy 6 m/s đến va chạm xe 1 kg đứng yên. Đặt đúng và đọc vận tốc sau va chạm.",
      "h": "ty = 0 (mềm), m_1 = 2, v_1 = 6, m_2 = 1, v_2 = 0.",
      "d": "V = (2·6)/(2 + 1) = 4 m/s. Động năng giảm từ 36 J xuống 24 J.",
      "k": "Va chạm mềm: m₁v₁ + m₂v₂ = (m₁ + m₂)V, động năng giảm."
    },
    {
      "t": "Va chạm đàn hồi, hai vật cùng khối lượng, vật 2 đứng yên: quan sát hai vật trao đổi vận tốc.",
      "h": "ty = 1, m_1 = m_2, v_2 = 0, v_1 > 0.",
      "d": "Vật 1 dừng lại, vật 2 chạy với vận tốc của vật 1, động năng được bảo toàn.",
      "k": "Va chạm đàn hồi chính diện giữa hai vật cùng khối lượng: trao đổi vận tốc."
    },
    {
      "t": "Va chạm mềm sao cho hai vật đứng yên sau va chạm (vật 1 phải chuyển động, v_1 > 0).",
      "h": "Tổng động lượng trước va chạm phải bằng 0: m₁v₁ + m₂v₂ = 0.",
      "d": "Ví dụ m₁ = 2, v₁ = 3, m₂ = 2, v₂ = −3: tổng động lượng 0, sau va chạm đứng yên, toàn bộ động năng của hệ giảm về 0 (năng lượng chuyển thành nhiệt, biến dạng, âm thanh).",
      "k": "Tổng động lượng bằng 0 trước thì bằng 0 sau; va chạm mềm khi đó mất hết động năng."
    }
  ],
  "TF": [
    {
      "t": "Về va chạm:",
      "s": [
        {
          "t": "Trong hệ kín, động lượng bảo toàn trong mọi loại va chạm.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Va chạm đàn hồi bảo toàn cả động lượng lẫn động năng.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Va chạm mềm bảo toàn động năng của hệ.",
          "v": false,
          "e": "Sai: động năng giảm."
        },
        {
          "t": "Sau va chạm mềm hai vật có cùng vận tốc.",
          "v": true,
          "e": "Đúng: chúng dính vào nhau."
        }
      ]
    },
    {
      "t": "Về tính toán va chạm:",
      "s": [
        {
          "t": "Xe 2 kg chạy 6 m/s va chạm mềm vào xe 1 kg đứng yên: V = 4 m/s.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Hai vật cùng khối lượng va chạm đàn hồi chính diện (vật 2 đứng yên) thì trao đổi vận tốc.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Xe 2 kg chạy 6 m/s va chạm mềm vào xe 1 kg đứng yên: động năng của hệ giảm từ 36 J xuống 24 J.",
          "v": true,
          "e": "Đúng: ½·2·36 = 36 J; ½·3·16 = 24 J."
        },
        {
          "t": "Trong va chạm mềm, động năng của hệ tăng lên.",
          "v": false,
          "e": "Sai: động năng không thể tăng."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Cho rằng động năng luôn bảo toàn",
      "w": "Dùng bảo toàn động năng cho va chạm mềm.",
      "f": "Chỉ va chạm đàn hồi bảo toàn động năng. Động lượng thì luôn bảo toàn (hệ kín)."
    },
    {
      "t": "Quên dấu của vận tốc",
      "w": "Cộng độ lớn vận tốc khi hai vật chạy ngược chiều.",
      "f": "Chọn chiều dương rồi cộng đại số."
    },
    {
      "t": "Tưởng va chạm đàn hồi thì vật bật lùi như cũ",
      "w": "Vật tới bật ngược khi gặp vật cùng khối lượng đứng yên.",
      "f": "Hai vật cùng khối lượng chính diện đàn hồi thì trao đổi vận tốc."
    },
    {
      "t": "Quên động năng mất đi đã chuyển đi đâu",
      "w": "Cho rằng năng lượng biến mất trong va chạm mềm.",
      "f": "Nó chuyển thành nhiệt, công biến dạng, âm thanh."
    }
  ],
  "MORE": "<p><b>Va chạm đàn hồi chính diện.</b> v₁′ = ((m₁ − m₂)v₁ + 2m₂v₂)/(m₁ + m₂) và v₂′ = ((m₂ − m₁)v₂ + 2m₁v₁)/(m₁ + m₂).</p><p><b>An toàn xe cộ.</b> Vùng hấp thụ xung kích làm tăng thời gian va chạm, giảm lực tác dụng lên người.</p>"
};
