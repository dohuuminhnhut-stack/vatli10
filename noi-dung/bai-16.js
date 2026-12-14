/* ============================================================
   NỘI DUNG BÀI 16. CÔNG SUẤT. HIỆU SUẤT
   Thầy/cô sửa CHỮ trong file này (hoặc dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   t = câu hỏi | o = 4 phương án | c = số thứ tự đáp án đúng (đếm từ 0)
   h = gợi ý | e = giải thích | r = câu hỏi "vì sao" | tr = bẫy ứng với từng phương án (đừng sửa)
   MS = lời 3 nhiệm vụ thí nghiệm (con số trong lời phải khớp điều kiện chấm, đừng đổi số)
   TF = 2 câu đúng/sai, mỗi câu 4 ý (v: true = Đúng, false = Sai)
   TRAPS = bẫy tư duy (t: tên, w: cái bẫy, f: cách tránh) | MORE = phần Biết thêm
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL10-16",
  "chapter": "Chương 4 · Năng lượng, công, công suất",
  "title": "Bài 16. Công suất. Hiệu suất",
  "intro": "Công suất cho biết công thực hiện nhanh hay chậm. Hiệu suất cho biết bao nhiêu phần trăm năng lượng thật sự làm việc có ích. Công suất ở đây là công suất trung bình P = A/t; hiệu suất so hai công suất trong cùng khoảng thời gian.",
  "END": "Công suất nói máy làm việc nhanh cỡ nào, hiệu suất nói máy làm việc có ích cỡ nào. Hai điều ấy khác nhau.",
  "total": 10,
  "MINTH": 9,
  "Q": [
    {
      "t": "Một cần cẩu có công suất 500 W. Điều đó nghĩa là:",
      "o": [
        "mỗi giây cần cẩu thực hiện công 500 J",
        "cần cẩu thực hiện công tổng cộng 500 J",
        "cần cẩu tác dụng lực 500 N",
        "cần cẩu hoạt động trong 500 giây"
      ],
      "c": 0,
      "h": "P = A/t. W = J/s.",
      "e": "1 W = 1 J/s. Công suất 500 W là mỗi giây thực hiện 500 J. Công (J) và công suất (W) là hai đại lượng khác nhau.",
      "tr": [
        -1,
        0,
        -1,
        -1
      ]
    },
    {
      "t": "Máy nâng một vật 200 kg lên cao 10 m trong 20 s (g = 10 m/s²). Công suất có ích của máy là:",
      "o": [
        "1000 W",
        "100 W",
        "400 W",
        "20000 W"
      ],
      "c": 0,
      "h": "Công có ích = trọng lượng × độ cao. Rồi chia cho thời gian.",
      "e": "A = m·g·h = 200·10·10 = 20 000 J; P = A/t = 20 000/20 = 1000 W. Dừng ở 20 000 là mới tính công, chưa chia thời gian.",
      "tr": [
        -1,
        -1,
        -1,
        0
      ]
    },
    {
      "t": "Động cơ có công suất toàn phần 2000 W và công suất có ích 1500 W. Hiệu suất của động cơ là:",
      "o": [
        "75%",
        "133%",
        "25%",
        "3500%"
      ],
      "c": 0,
      "h": "H = P_ích / P_tp.",
      "e": "H = 1500/2000 = 0,75 = 75%. Lấy tỉ số ngược lại cho 133% (hiệu suất không thể lớn hơn 100%).",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì hiệu suất là tỉ số công suất có ích trên công suất toàn phần",
          "Vì hiệu suất là công suất toàn phần trên có ích",
          "Vì hiệu suất bằng hiệu hai công suất",
          "Vì hiệu suất không có đơn vị nên không tính"
        ],
        "c": 0
      },
      "tr": [
        -1,
        2,
        1,
        -1
      ]
    },
    {
      "t": "Hiệu suất của một máy thực tế:",
      "o": [
        "luôn nhỏ hơn 100%",
        "có thể lớn hơn 100%",
        "luôn bằng 100%",
        "càng lớn nếu máy chạy nhanh hơn"
      ],
      "c": 0,
      "h": "Có hao phí năng lượng không?",
      "e": "Luôn có hao phí (nhiệt, ma sát), nên công có ích nhỏ hơn công toàn phần. Hiệu suất nhỏ hơn 100%.",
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
      "t": "Động cơ P_tp = 500 W có hiệu suất 80%. Đặt đúng và đọc công suất có ích.",
      "h": "P_ích = H·P_tp.",
      "d": "P_ích = 0,8·500 = 400 W.",
      "k": "Hiệu suất H = P_ích/P_tp."
    },
    {
      "t": "Với P_tp = 500 W, đặt hiệu suất để công suất hao phí đúng 200 W.",
      "h": "P_hp = P_tp − P_ích = 200 nên P_ích = 300.",
      "d": "P_ích = 300 W, H = 300/500 = 60%.",
      "k": "Công suất hao phí = P_tp − P_ích."
    },
    {
      "t": "Động cơ 1000 W làm việc 5 s và sinh công có ích đúng 3000 J. Tìm hiệu suất.",
      "h": "A_ích = P_ích·t = 3000 nên P_ích = 600 W.",
      "d": "P_ích = 600 W, H = 60%.",
      "k": "Công có ích = công suất có ích × thời gian."
    }
  ],
  "TF": [
    {
      "t": "Về công suất:",
      "s": [
        {
          "t": "Công suất bằng công chia cho thời gian thực hiện công.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "1 W = 1 J/s.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Hai máy làm việc trong hai khoảng thời gian có thể khác nhau. Máy có công suất lớn hơn luôn thực hiện công lớn hơn.",
          "v": false,
          "e": "Sai: A = P·t còn phụ thuộc thời gian. Chỉ khi hai máy làm việc trong cùng một thời gian thì máy có công suất lớn hơn mới làm công lớn hơn."
        },
        {
          "t": "Hiệu suất của máy có thể lớn hơn 100%.",
          "v": false,
          "e": "Sai: luôn có hao phí."
        }
      ]
    },
    {
      "t": "Về hiệu suất:",
      "s": [
        {
          "t": "H = P_ích/P_tp.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Máy có hiệu suất 80% thì hao phí 20% công suất toàn phần.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Giảm ma sát trong máy giúp tăng hiệu suất.",
          "v": true,
          "e": "Đúng: giảm hao phí."
        },
        {
          "t": "1 kW·h bằng 1000 J.",
          "v": false,
          "e": "Sai: 1 kW·h = 3,6·10⁶ J."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Nhầm công với công suất",
      "w": "Ghi công suất bằng J hoặc công bằng W.",
      "f": "Công đơn vị J, công suất đơn vị W = J/s."
    },
    {
      "t": "Lấy hao phí làm hiệu suất",
      "w": "Công suất toàn phần 2000 W, có ích 1500 W nên ghi hiệu suất 25%.",
      "f": "Hiệu suất là phần có ích: H = 1500/2000 = 75%."
    },
    {
      "t": "Chia ngược tỉ số hiệu suất",
      "w": "Lấy P_tp / P_ích ra 133%.",
      "f": "Hiệu suất luôn ≤ 100%, nên tử số là công suất có ích."
    },
    {
      "t": "Quên đổi đơn vị",
      "w": "Dùng kW hay phút chung với W và s.",
      "f": "Đổi về W và s trước khi tính."
    }
  ],
  "MORE": "<p><b>Kilôwatt-giờ.</b> 1 kW·h là công do công suất 1 kW thực hiện trong 1 giờ, bằng 3,6 triệu jun, là đơn vị tính tiền điện.</p><p><b>Nâng hiệu suất.</b> Bôi trơn, thiết kế khí động học, dùng vật liệu nhẹ đều làm giảm hao phí.</p>"
};
