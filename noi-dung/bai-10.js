/* ============================================================
   NỘI DUNG BÀI 10. BA ĐỊNH LUẬT NEWTON VỀ CHUYỂN ĐỘNG
   Thầy/cô sửa CHỮ trong file này (hoặc dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   t = câu hỏi | o = 4 phương án | c = số thứ tự đáp án đúng (đếm từ 0)
   h = gợi ý | e = giải thích | r = câu hỏi "vì sao" | tr = bẫy ứng với từng phương án (đừng sửa)
   MS = lời 3 nhiệm vụ thí nghiệm (con số trong lời phải khớp điều kiện chấm, đừng đổi số)
   TF = 2 câu đúng/sai, mỗi câu 4 ý (v: true = Đúng, false = Sai)
   TRAPS = bẫy tư duy (t: tên, w: cái bẫy, f: cách tránh) | MORE = phần Biết thêm
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL10-10",
  "chapter": "Chương 3 · Động lực học",
  "title": "Bài 10. Ba định luật Newton về chuyển động",
  "intro": "Lực không duy trì chuyển động mà làm đổi chuyển động. Em sẽ cho xe chạy với lực kéo và ma sát khác nhau để thấy a = hợp lực / m. Các định luật dùng trong hệ quy chiếu quán tính (gắn với mặt đất).",
  "END": "Lực không giữ cho vật chuyển động. Lực chỉ cần thiết để làm vận tốc thay đổi.",
  "total": 10,
  "MINTH": 9,
  "Q": [
    {
      "t": "Xe đang chạy thẳng đều trên đường ngang. Hợp lực tác dụng lên xe là:",
      "o": [
        "bằng 0",
        "bằng lực kéo của động cơ",
        "có phương chuyển động và khác 0",
        "bằng trọng lượng của xe"
      ],
      "c": 0,
      "h": "Chuyển động thẳng đều có gia tốc không. Theo định luật II, gia tốc liên hệ với đại lượng nào?",
      "e": "Vận tốc không đổi nên a = 0, do đó hợp lực bằng 0. Lực kéo của động cơ cân bằng với lực cản, không phải là hợp lực.",
      "tr": [
        -1,
        0,
        0,
        -1
      ]
    },
    {
      "t": "Xe khối lượng 1000 kg chịu lực kéo 3000 N và lực cản 1000 N cùng phương. Gia tốc của xe là:",
      "o": [
        "2 m/s²",
        "3 m/s²",
        "4 m/s²",
        "1 m/s²"
      ],
      "c": 0,
      "h": "Tính hợp lực (lực kéo trừ lực cản) rồi chia cho khối lượng.",
      "e": "Hợp lực 3000 − 1000 = 2000 N, a = 2000/1000 = 2 m/s². Dùng 3000/1000 = 3 là bỏ qua lực cản.",
      "tr": [
        -1,
        3,
        3,
        -1
      ]
    },
    {
      "t": "Quả bóng đập vào tường. Lực của bóng lên tường và lực của tường lên bóng:",
      "o": [
        "cùng độ lớn, ngược chiều, đặt vào hai vật khác nhau",
        "triệt tiêu nhau nên bóng không chịu lực nào",
        "tường tác dụng lên bóng lớn hơn vì tường cứng",
        "bóng tác dụng lên tường lớn hơn vì bóng đang chuyển động"
      ],
      "c": 0,
      "h": "Lực và phản lực đặt vào vật nào? Chúng có cộng được với nhau để triệt tiêu không?",
      "e": "Định luật III: hai lực luôn cùng độ lớn, ngược chiều, nhưng đặt vào hai vật khác nhau nên không triệt tiêu nhau.",
      "r": {
        "t": "Vì sao hai lực này không triệt tiêu nhau?",
        "o": [
          "Vì chúng đặt vào hai vật khác nhau nên không thể cộng triệt tiêu",
          "Vì tường đứng yên",
          "Vì bóng nhẹ hơn tường",
          "Vì lực chỉ tồn tại một chiều"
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
      "t": "Hai xe chịu cùng một lực kéo, bỏ qua ma sát và các lực cản. Xe A có khối lượng gấp đôi xe B. So sánh gia tốc:",
      "o": [
        "a_A bằng một nửa a_B",
        "a_A gấp đôi a_B",
        "a_A bằng a_B",
        "không so sánh được"
      ],
      "c": 0,
      "h": "a = F/m. Cùng F, khối lượng lớn hơn thì gia tốc thế nào?",
      "e": "a tỉ lệ nghịch với m. Khối lượng gấp đôi thì gia tốc giảm một nửa. Khối lượng đặc trưng cho mức quán tính của vật.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì a = F/m nên m lớn gấp đôi thì a giảm một nửa",
          "Vì xe nặng được kéo mạnh hơn",
          "Vì a không phụ thuộc m",
          "Vì lực khác nhau"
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
      "t": "Không có ma sát. Vật nặng 5 kg. Chọn lực kéo để gia tốc đúng 2 m/s².",
      "h": "F = m·a. Đặt F_ms = 0 và m = 5.",
      "d": "a = F/m = 10/5 = 2 m/s².",
      "k": "Định luật II: a = hợp lực / khối lượng."
    },
    {
      "t": "Xe đang chạy 2 m/s. Cho xe chạy thẳng đều: giữ lực kéo khác 0 và đặt lực ma sát để hợp lực bằng 0.",
      "h": "Hợp lực bằng 0 khi F bằng F_ms.",
      "d": "F = F_ms nên a = 0, vận tốc giữ nguyên 2 m/s: chuyển động thẳng đều dù vẫn có lực kéo.",
      "k": "Chuyển động thẳng đều cần hợp lực bằng 0, không cần hợp lực khác 0."
    },
    {
      "t": "Không có ma sát, lực kéo 12 N. Chọn khối lượng để gia tốc đúng 3 m/s².",
      "h": "m = F/a.",
      "d": "m = 12/3 = 4 kg. Cùng lực, vật nặng hơn có gia tốc nhỏ hơn.",
      "k": "Khối lượng càng lớn, vật càng \"khó thay đổi vận tốc\" (quán tính lớn)."
    }
  ],
  "TF": [
    {
      "t": "Về định luật I và định luật II:",
      "s": [
        {
          "t": "Quán tính là tính chất giữ nguyên vận tốc của vật khi không có lực tác dụng.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Khối lượng là đại lượng đặc trưng cho mức quán tính của vật.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Vật chuyển động thẳng đều phải có lực tác dụng cùng chiều chuyển động.",
          "v": false,
          "e": "Sai: hợp lực bằng 0 là đủ."
        },
        {
          "t": "Khi hợp lực bằng 0, vật đứng yên hoặc chuyển động thẳng đều.",
          "v": true,
          "e": "Đúng."
        }
      ]
    },
    {
      "t": "Về định luật II và III:",
      "s": [
        {
          "t": "Lực và phản lực đặt vào cùng một vật.",
          "v": false,
          "e": "Sai: đặt vào hai vật khác nhau."
        },
        {
          "t": "Lực và phản lực có cùng độ lớn và cùng bản chất.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "a = F_hl/m, với F_hl là hợp lực tác dụng lên vật.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Cùng lực kéo, khối lượng gấp đôi thì gia tốc gấp đôi.",
          "v": false,
          "e": "Sai: gia tốc giảm một nửa."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Nghĩ phải có lực thì vật mới chuyển động",
      "w": "Thấy xe chạy đều nên cho rằng phải có hợp lực cùng chiều giữ cho nó chạy.",
      "f": "Hợp lực bằng 0 vẫn chuyển động thẳng đều. Lực chỉ cần để thay đổi vận tốc."
    },
    {
      "t": "Nhầm khối lượng với trọng lượng",
      "w": "Cho rằng khối lượng đặc trưng cho \"sức nặng\" chứ không phải quán tính.",
      "f": "Khối lượng (kg) đặc trưng cho quán tính, trọng lượng (N) là lực hút của Trái Đất."
    },
    {
      "t": "Lực và phản lực triệt tiêu nhau",
      "w": "Hai lực bằng nhau, ngược chiều nên cho là tổng bằng 0.",
      "f": "Chúng đặt vào hai vật khác nhau, không cộng với nhau được."
    },
    {
      "t": "Dùng lực kéo thay cho hợp lực",
      "w": "Tính a = lực kéo/m, bỏ qua lực ma sát.",
      "f": "a = hợp lực/m: phải lấy lực kéo trừ lực cản trước."
    }
  ],
  "MORE": "<p><b>Newton và Galileo.</b> Định luật I kế thừa ý của Galileo: bỏ ma sát đi thì vật cứ chuyển động đều mãi.</p><p><b>Đơn vị niutơn.</b> 1 N là lực làm vật 1 kg có gia tốc 1 m/s².</p>"
};
