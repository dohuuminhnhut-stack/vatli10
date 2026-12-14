/* ============================================================
   NỘI DUNG BÀI 8. THỰC HÀNH ĐO GIA TỐC RƠI TỰ DO
   Thầy/cô sửa CHỮ trong file này (hoặc dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   t = câu hỏi | o = 4 phương án | c = số thứ tự đáp án đúng (đếm từ 0)
   h = gợi ý | e = giải thích | r = câu hỏi "vì sao" | tr = bẫy ứng với từng phương án (đừng sửa)
   MS = lời 3 nhiệm vụ thí nghiệm (con số trong lời phải khớp điều kiện chấm, đừng đổi số)
   TF = 2 câu đúng/sai, mỗi câu 4 ý (v: true = Đúng, false = Sai)
   TRAPS = bẫy tư duy (t: tên, w: cái bẫy, f: cách tránh) | MORE = phần Biết thêm
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL10-08",
  "chapter": "Chương 2 · Động học",
  "title": "Bài 8. Thực hành đo gia tốc rơi tự do",
  "intro": "Thả vật từ độ cao h, đo thời gian rơi t rồi tính g. Em sẽ thấy một sai lệch nhỏ của đồng hồ làm g lệch khá nhiều.",
  "END": "Vì g tính qua t², một sai lệch nhỏ của thời gian bị khuếch đại thành sai lệch lớn của g.",
  "total": 10,
  "MINTH": 9,
  "Q": [
    {
      "t": "Thả vật rơi tự do từ độ cao 1,25 m, đo được thời gian rơi 0,5 s. Gia tốc rơi tự do đo được là:",
      "o": [
        "10 m/s²",
        "5 m/s²",
        "2,5 m/s²",
        "20 m/s²"
      ],
      "c": 0,
      "h": "Vật bắt đầu rơi từ nghỉ: h = ½gt². Giải ra g.",
      "e": "g = 2h/t² = 2·1,25/0,25 = 10 m/s². Quên hệ số 2 cho 5 m/s², và dùng t thay cho t² cho kết quả sai bậc.",
      "tr": [
        -1,
        0,
        0,
        -1
      ]
    },
    {
      "t": "Với vật rơi từ nghỉ, đồ thị h theo t² là đường thẳng đi qua gốc tọa độ. Hệ số góc của đường này bằng:",
      "o": [
        "g/2",
        "g",
        "2g",
        "g²"
      ],
      "c": 0,
      "h": "h = ½gt² có dạng y = k·x với x = t².",
      "e": "h = (g/2)·t², nên hệ số góc là g/2. Đo hệ số góc rồi nhân đôi cho g.",
      "tr": [
        -1,
        0,
        -1,
        -1
      ]
    },
    {
      "t": "Em bấm đồng hồ chậm nên thời gian rơi đo được lớn hơn giá trị thật. Gia tốc g tính ra sẽ:",
      "o": [
        "nhỏ hơn giá trị thật",
        "lớn hơn giá trị thật",
        "đúng bằng giá trị thật",
        "không thể biết"
      ],
      "c": 0,
      "h": "g = 2h/t². Khi t lớn lên thì g thay đổi thế nào?",
      "e": "g tỉ lệ nghịch với t². t lớn hơn thì g nhỏ hơn. Đây là sai số hệ thống vì lệch về một phía.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì g = 2h/t² nên t lớn hơn cho g nhỏ hơn",
          "Vì vật nặng hơn khi bấm chậm",
          "Vì độ cao h giảm đi",
          "Vì g luôn bằng 9,8"
        ],
        "c": 0
      },
      "tr": [
        -1,
        1,
        1,
        1
      ]
    },
    {
      "t": "Để giảm sai số ngẫu nhiên khi đo g, em nên:",
      "o": [
        "thả nhiều lần rồi lấy giá trị trung bình",
        "dùng tờ giấy nhẹ cho dễ thấy",
        "đo một lần nhưng bấm thật nhanh",
        "chọn độ cao thật nhỏ"
      ],
      "c": 0,
      "h": "Sai số ngẫu nhiên giảm khi đo lặp lại. Và vật phải rơi gần như tự do.",
      "e": "Đo nhiều lần và lấy trung bình giảm sai số ngẫu nhiên. Tờ giấy chịu lực cản không khí lớn nên không rơi tự do.",
      "tr": [
        -1,
        3,
        -1,
        -1
      ]
    }
  ],
  "MS": [
    {
      "t": "Chọn h và t sao cho g đo được nằm trong khoảng 9,8 ± 0,3 m/s².",
      "h": "g = 2h/t². Thử h = 1,2 m rồi tìm t.",
      "d": "Ví dụ h = 1,2 m, t = 0,50 s cho g = 9,6 m/s².",
      "k": "g = 2h/t²: đo h và t rồi tính."
    },
    {
      "t": "Thả từ h = 1,0 m. Bấm dừng đồng hồ muộn so với lúc vật chạm đất làm t đo lớn hơn thực. Đặt t đo sao cho g đo thấp hơn 9,8 ít nhất 15% (g đo ≤ 8,33).",
      "h": "Với h = 1,0 m, g = 2/t². Tìm t để g ≤ 8,33.",
      "d": "t ≥ 0,49 s cho g ≤ 8,33 m/s²: t thật là 0,45 s, chỉ chậm 0,04 s đã lệch 15%.",
      "k": "Sai lệch nhỏ của t bị khuếch đại vì g tỉ lệ nghịch với t²."
    },
    {
      "t": "Thả từ h = 2,0 m. Chọn t cho g đo được nằm trong 9,8 ± 0,5 m/s².",
      "h": "t = √(2h/g) = √(4/9,8).",
      "d": "t = 0,64 s cho g = 9,77 m/s².",
      "k": "Độ cao lớn hơn cho thời gian dài hơn, sai số tương đối do thời gian nhỏ hơn."
    }
  ],
  "TF": [
    {
      "t": "Về rơi tự do:",
      "s": [
        {
          "t": "Rơi tự do là chuyển động chỉ chịu tác dụng của trọng lực.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Tại cùng một nơi, mọi vật rơi tự do có cùng gia tốc.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Trong chân không, vật nặng rơi nhanh hơn vật nhẹ.",
          "v": false,
          "e": "Sai: cùng gia tốc, rơi cùng nhanh."
        },
        {
          "t": "Gia tốc rơi tự do có giá trị y hệt nhau tại mọi nơi trên Trái Đất.",
          "v": false,
          "e": "Sai: thay đổi nhẹ theo vĩ độ và độ cao."
        }
      ]
    },
    {
      "t": "Về thí nghiệm đo g:",
      "s": [
        {
          "t": "Vật bắt đầu từ nghỉ thì h = ½gt².",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Tăng độ cao h lên 4 lần thì thời gian rơi tăng 4 lần.",
          "v": false,
          "e": "Sai: t tỉ lệ với √h nên tăng 2 lần."
        },
        {
          "t": "Đồ thị h theo t² là đường thẳng đi qua gốc.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Bấm đồng hồ chậm làm g đo được lớn hơn giá trị thật.",
          "v": false,
          "e": "Sai: t lớn hơn làm g nhỏ hơn."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Quên hệ số 2",
      "w": "Lấy g = h/t² thay vì g = 2h/t².",
      "f": "Từ h = ½gt² suy ra g = 2h/t²: nhớ nhân 2."
    },
    {
      "t": "Bấm đồng hồ trễ hoặc sớm",
      "w": "Phản xạ của người làm t lệch cùng một phía mỗi lần đo.",
      "f": "Đây là sai số hệ thống, đo nhiều lần không sửa được. Dùng cổng quang hoặc cảm biến."
    },
    {
      "t": "Dùng t thay cho t²",
      "w": "Vẽ h theo t và mong đường thẳng.",
      "f": "h tỉ lệ với t². Vẽ h theo t² mới ra đường thẳng."
    },
    {
      "t": "Dùng vật nhẹ, rộng cho dễ nhìn",
      "w": "Thả tờ giấy hay quả bóng bay rồi vẫn tính g = 2h/t².",
      "f": "Lực cản không khí làm vật không còn rơi tự do. Chọn vật nặng, nhỏ gọn."
    }
  ],
  "MORE": "<p><b>Vì sao 9,8?</b> Gia tốc rơi tự do ở Hà Nội và TP. Hồ Chí Minh hơi khác nhau, cỡ 9,78 đến 9,79 m/s². Ở cực lớn hơn xích đạo một chút.</p><p><b>Phép đo lặp.</b> Muốn đo chính xác, lấy nhiều cặp (h, t), vẽ đồ thị h theo t², lấy hệ số góc nhân 2.</p>"
};
