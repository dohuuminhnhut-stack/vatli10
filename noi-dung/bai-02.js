/* ============================================================
   NỘI DUNG BÀI 2. VẤN ĐỀ AN TOÀN TRONG VẬT LÍ
   Thầy/cô sửa CHỮ trong file này (hoặc dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   t = câu hỏi | o = 4 phương án | c = số thứ tự đáp án đúng (đếm từ 0)
   h = gợi ý | e = giải thích | r = câu hỏi "vì sao" | tr = bẫy ứng với từng phương án (đừng sửa)
   MS = lời 3 nhiệm vụ thí nghiệm (con số trong lời phải khớp điều kiện chấm, đừng đổi số)
   TF = 2 câu đúng/sai, mỗi câu 4 ý (v: true = Đúng, false = Sai)
   TRAPS = bẫy tư duy (t: tên, w: cái bẫy, f: cách tránh) | MORE = phần Biết thêm
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL10-02",
  "chapter": "Chương 1 · Mở đầu",
  "title": "Bài 2. Vấn đề an toàn trong vật lí",
  "intro": "Phòng thí nghiệm và đời sống đều có rủi ro. Em sẽ tính dòng điện qua cơ thể để thấy vì sao điện áp và độ ẩm của da quan trọng. Các hoạt động điện trong bài chỉ là mô phỏng, không bao giờ thử trên người thật.",
  "END": "An toàn không phải là sợ hãi, mà là biết rủi ro nằm ở đâu và chặn nó trước khi xảy ra.",
  "total": 10,
  "MINTH": 9,
  "Q": [
    {
      "t": "Trước khi làm thí nghiệm, việc nên làm đầu tiên là:",
      "o": [
        "Bắt tay vào làm ngay cho kịp giờ",
        "Đọc hướng dẫn, nhận biết rủi ro và biện pháp an toàn",
        "Hỏi bạn cùng bàn xem có nguy hiểm không rồi tự quyết",
        "Tắt hết đèn để dễ quan sát"
      ],
      "c": 1,
      "h": "Biết rủi ro nằm ở đâu thì mới biết phải chặn nó như thế nào.",
      "e": "An toàn bắt đầu từ việc đọc quy định, nhận biết nguy cơ (điện, nhiệt, hóa chất, vật sắc nhọn...) và chuẩn bị biện pháp phòng tránh trước khi làm.",
      "tr": [
        0,
        -1,
        3,
        -1
      ]
    },
    {
      "t": "Biển cảnh báo hình tia sét trong tam giác vàng cho biết nơi có:",
      "o": [
        "nguy cơ điện giật",
        "nguy cơ cháy",
        "chất độc",
        "tia laser"
      ],
      "c": 0,
      "h": "Hình tia sét thường gắn với điện áp cao.",
      "e": "Tia sét trong tam giác cảnh báo nguy hiểm về điện. Biển cháy là ngọn lửa, chất độc là đầu lâu xương chéo.",
      "tr": [
        -1,
        -1,
        -1,
        -1
      ]
    },
    {
      "t": "Điện áp 12 V đặt lên người có điện trở 4000 Ω (da ẩm). Dòng điện qua người là bao nhiêu?",
      "o": [
        "3 mA",
        "48 mA",
        "333 mA",
        "0,3 mA"
      ],
      "c": 0,
      "h": "I = U/R. Đổi đơn vị đúng: 12/4000 ra ampe, rồi đổi sang mA.",
      "e": "I = 12/4000 = 0,003 A = 3 mA. Nhân thay vì chia cho ra 48 000, và quên đổi A sang mA là lỗi thường gặp.",
      "r": {
        "t": "Vì sao dòng này vẫn cần cẩn thận dù nhỏ?",
        "o": [
          "Vì dòng điện qua người phụ thuộc cả U lẫn R, mà da ướt có R rất nhỏ",
          "Vì điện áp 12 V luôn gây tử vong",
          "Vì dòng điện nào cũng như nhau",
          "Vì điện trở người bằng không"
        ],
        "c": 0
      },
      "tr": [
        -1,
        2,
        2,
        -1
      ]
    },
    {
      "t": "Phát biểu nào đúng khi nói về dòng điện qua cơ thể người?",
      "o": [
        "Cùng một điện áp, da ướt nguy hiểm hơn da khô",
        "Chỉ có điện áp trên 1000 V mới nguy hiểm",
        "Dòng điện nhỏ hơn 1 A thì chắc chắn an toàn",
        "Điện trở của người luôn là một hằng số"
      ],
      "c": 0,
      "h": "Da ướt có điện trở lớn hay nhỏ? Điện áp không đổi thì I thay đổi thế nào?",
      "e": "I = U/R. Da ướt có R nhỏ hơn nên cùng U sẽ có I lớn hơn. Dòng điện chỉ vài chục mA đã có thể rất nguy hiểm, không cần đến 1 A hay 1000 V.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì R nhỏ hơn thì I = U/R lớn hơn",
          "Vì da ướt làm tăng điện áp",
          "Vì nước dẫn nhiệt tốt",
          "Vì da ướt làm người nặng hơn"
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
      "t": "Trong mô phỏng, đặt U = 12 V và R = 100 kΩ (da khô). Chỉ thao tác trên mô phỏng.",
      "h": "Kéo U về 12 V và R lên 100 kΩ.",
      "d": "I = 12/100 000 = 0,12 mA, dưới ngưỡng cảm nhận.",
      "k": "I = U/R: điện áp thấp và điện trở lớn thì dòng điện nhỏ."
    },
    {
      "t": "Đặt điện áp lưới 220 V lên người có da ướt, điện trở 2 kΩ.",
      "h": "U = 220 V, R = 2 kΩ. Nhìn mức độ nguy hiểm.",
      "d": "I = 220/2000 = 0,11 A = 110 mA, rất nguy hiểm.",
      "k": "Da ướt làm điện trở giảm mạnh, cùng một điện áp nhưng dòng điện lớn hơn nhiều."
    },
    {
      "t": "Tìm một cặp (U, R) cho dòng điện nằm trong vùng \"co cơ, khó rời tay\" (từ 10 mA đến dưới 30 mA).",
      "h": "I = U/R. Chọn R = 10 kΩ thì U khoảng bao nhiêu để I thuộc khoảng 10–30 mA?",
      "d": "Trong mô hình, dòng điện ở mức này có thể gây co cơ và làm người bị điện giật khó buông tay. Mức độ nguy hiểm còn phụ thuộc đường đi của dòng điện, thời gian và loại dòng điện.",
      "k": "Ngưỡng nguy hiểm tính theo dòng điện (mA), nên điện trở cơ thể quan trọng không kém điện áp."
    }
  ],
  "TF": [
    {
      "t": "Về an toàn trong phòng thí nghiệm:",
      "s": [
        {
          "t": "Phải đọc hướng dẫn và nội quy trước khi làm thí nghiệm.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Có thể dùng thiết bị điện khi tay ướt nếu làm cẩn thận.",
          "v": false,
          "e": "Sai: tay ướt làm điện trở giảm, dòng điện qua người lớn hơn."
        },
        {
          "t": "Biển tia sét trong tam giác vàng cảnh báo nguy cơ điện.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Chỉ cần quan sát khi thầy cô làm, không cần mặc đồ bảo hộ.",
          "v": false,
          "e": "Sai: dụng cụ bảo hộ (kính, găng, áo choàng) dùng theo yêu cầu của thí nghiệm."
        }
      ]
    },
    {
      "t": "Về dòng điện qua cơ thể (I = U/R):",
      "s": [
        {
          "t": "Cùng điện áp, điện trở người càng nhỏ thì dòng điện càng lớn.",
          "v": true,
          "e": "Đúng: I tỉ lệ nghịch với R."
        },
        {
          "t": "Điện áp 12 V đặt lên điện trở 4 kΩ cho dòng 48 mA.",
          "v": false,
          "e": "Sai: 12/4000 = 3 mA."
        },
        {
          "t": "Dòng điện vài chục mA qua người đã có thể rất nguy hiểm.",
          "v": true,
          "e": "Đúng: trên khoảng 30 mA có thể gây co cơ hô hấp."
        },
        {
          "t": "Chỉ cần điện áp thấp hơn 1000 V là hoàn toàn an toàn.",
          "v": false,
          "e": "Sai: nguy hiểm phụ thuộc dòng điện, mà dòng phụ thuộc cả U và R."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Bắt tay làm ngay rồi mới đọc hướng dẫn",
      "w": "Vội vàng bật nguồn khi chưa biết dụng cụ dùng ra sao.",
      "f": "Đọc hướng dẫn, kiểm tra dụng cụ, rồi mới bật nguồn."
    },
    {
      "t": "Tin rằng điện áp thấp là luôn an toàn",
      "w": "Nghĩ chỉ có điện áp rất cao mới nguy hiểm.",
      "f": "Dòng điện mới gây hại. Da ướt hay vết thương làm điện trở giảm, điện áp thấp vẫn có thể gây dòng nguy hiểm."
    },
    {
      "t": "Lỗi đổi đơn vị khi tính dòng điện",
      "w": "12 V chia 4000 Ω ra 0,003 nhưng ghi là 3 A, hoặc nhân thay vì chia.",
      "f": "I = U/R, kết quả ra ampe, nhân 1000 để thành mA."
    },
    {
      "t": "Chủ quan vì \"đã làm nhiều lần rồi\"",
      "w": "Bỏ bước kiểm tra vì cho rằng quen tay.",
      "f": "Rủi ro không giảm theo thói quen. Luôn kiểm tra dây, thiết bị và ngắt điện trước khi chạm vào mạch."
    }
  ],
  "MORE": "<p><b>Mốc dòng điện ở đây chỉ để tham khảo.</b> Ngưỡng thực tế còn phụ thuộc đường đi của dòng, thời gian và từng người.</p><p><b>Ba lớp bảo vệ.</b> Nhận biết rủi ro, giảm rủi ro (dụng cụ bảo hộ, nối đất, cầu dao) và có kế hoạch ứng phó khi sự cố xảy ra.</p>"
};
