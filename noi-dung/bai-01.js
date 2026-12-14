/* ============================================================
   NỘI DUNG BÀI 1. KHÁI QUÁT VỀ MÔN VẬT LÍ
   Thầy/cô sửa CHỮ trong file này (hoặc dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   t = câu hỏi | o = 4 phương án | c = số thứ tự đáp án đúng (đếm từ 0)
   h = gợi ý | e = giải thích | r = câu hỏi "vì sao" | tr = bẫy ứng với từng phương án (đừng sửa)
   MS = lời 3 nhiệm vụ thí nghiệm (con số trong lời phải khớp điều kiện chấm, đừng đổi số)
   TF = 2 câu đúng/sai, mỗi câu 4 ý (v: true = Đúng, false = Sai)
   TRAPS = bẫy tư duy (t: tên, w: cái bẫy, f: cách tránh) | MORE = phần Biết thêm
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL10-01",
  "chapter": "Chương 1 · Mở đầu",
  "title": "Bài 1. Khái quát về môn Vật lí",
  "intro": "Vật lí tìm quy luật bằng cách đoán, đo, rồi kiểm tra. Em sẽ làm thí nghiệm với con lắc đơn để thấy cách nhà vật lí làm việc. Dao động với góc lệch nhỏ; chiều dài tính từ điểm treo đến tâm quả nặng; bỏ qua lực cản.",
  "END": "Muốn biết yếu tố nào ảnh hưởng, hãy đổi từng yếu tố một và giữ nguyên các yếu tố còn lại.",
  "total": 10,
  "MINTH": 9,
  "Q": [
    {
      "t": "Em muốn biết khối lượng quả nặng có làm đổi chu kì con lắc đơn hay không. Cách làm hợp lí nhất là:",
      "o": [
        "Đổi cả khối lượng và chiều dài dây cùng lúc rồi so sánh chu kì",
        "Giữ nguyên chiều dài dây, chỉ đổi khối lượng rồi đo chu kì",
        "Hỏi nhiều bạn rồi theo ý kiến của số đông",
        "Chỉ cần tính bằng công thức, không cần đo"
      ],
      "c": 1,
      "h": "Để biết một yếu tố có ảnh hưởng hay không, ta chỉ cho yếu tố đó thay đổi.",
      "e": "Khi đổi hai yếu tố cùng lúc, ta không biết kết quả do yếu tố nào gây ra. Phải khống chế các yếu tố khác, chỉ đổi khối lượng. Công thức hay số đông không thay được phép đo kiểm chứng.",
      "tr": [
        0,
        -1,
        -1,
        3
      ]
    },
    {
      "t": "Nhà vật lí dùng suy luận và mô hình toán để dự đoán một quy luật, sau đó làm thí nghiệm để kiểm tra dự đoán. Cách làm này là sự kết hợp của:",
      "o": [
        "chỉ phương pháp thực nghiệm",
        "chỉ phương pháp lí thuyết",
        "phương pháp lí thuyết và phương pháp thực nghiệm",
        "quan sát ngẫu nhiên và đoán mò"
      ],
      "c": 2,
      "h": "Có hai phương pháp chính và chúng bổ sung cho nhau: một cái dự đoán, một cái kiểm chứng.",
      "e": "Phương pháp lí thuyết đưa ra dự đoán bằng suy luận và toán học, phương pháp thực nghiệm đo đạc để kiểm tra. Hai phương pháp thường đi cùng nhau.",
      "tr": [
        -1,
        3,
        -1,
        -1
      ]
    },
    {
      "t": "Con lắc đơn dài 1 m có chu kì khoảng 2 s. Với con lắc đơn dài 4 m ở cùng nơi, chu kì xấp xỉ:",
      "o": [
        "2 s",
        "4 s",
        "8 s",
        "16 s"
      ],
      "c": 1,
      "h": "Chu kì tỉ lệ với căn bậc hai của chiều dài. Căn của 4 là bao nhiêu?",
      "e": "T = 2π√(L/g), nên T tỉ lệ với √L. L tăng 4 lần thì T tăng √4 = 2 lần: 4 s. Đáp án 8 s hay 16 s là do tưởng T tỉ lệ thuận với L hoặc với L².",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì T tỉ lệ với căn bậc hai của L",
          "Vì T tỉ lệ thuận với L",
          "Vì T không phụ thuộc L",
          "Vì T tỉ lệ nghịch với L"
        ],
        "c": 0
      },
      "tr": [
        -1,
        -1,
        2,
        2
      ]
    },
    {
      "t": "Nhóm em đo chu kì với quả nặng 0,1 kg và 1 kg ở cùng chiều dài, được hai kết quả gần bằng nhau (lệch trong phạm vi sai số). Kết luận hợp lí nhất là:",
      "o": [
        "Chu kì không phụ thuộc rõ rệt vào khối lượng trong thí nghiệm này",
        "Vật nặng hơn thì dao động chậm hơn",
        "Vật nhẹ hơn thì dao động chậm hơn",
        "Thí nghiệm sai vì hai số không giống hệt nhau"
      ],
      "c": 0,
      "h": "Hai số đo gần nhau trong phạm vi sai số thì có đủ cơ sở nói chúng khác nhau không?",
      "e": "Mọi phép đo đều có sai số nên hai kết quả hiếm khi giống hệt. Khi chúng lệch nhau chỉ trong phạm vi sai số, ta kết luận chu kì không phụ thuộc rõ rệt vào khối lượng.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì phép đo luôn có sai số, chỉ nên kết luận khi chênh lệch vượt sai số",
          "Vì khối lượng không bao giờ ảnh hưởng đến bất kì chuyển động nào",
          "Vì hai lần đo là quá ít để đo",
          "Vì chu kì chỉ phụ thuộc vào người đo"
        ],
        "c": 0
      },
      "tr": [
        -1,
        3,
        3,
        1
      ]
    }
  ],
  "MS": [
    {
      "t": "Em cần con lắc có chu kì khoảng 2,0 s. Hãy chọn chiều dài dây L.",
      "h": "T ≈ 2√L (khi g xấp xỉ 9,8). Muốn T = 2 s thì √L bằng bao nhiêu?",
      "d": "L = 1 m cho T = 2π√(1/9,8) ≈ 2,0 s.",
      "k": "T = 2π√(L/g): chiều dài quyết định chu kì."
    },
    {
      "t": "Đặt chiều dài L = 1 m và khối lượng m = 2 kg. So với m = 1 kg, chu kì có đổi không? Đặt đúng hai giá trị rồi chốt.",
      "h": "Đưa L về 1 m, m lên 2 kg, rồi nhìn ô T.",
      "d": "T vẫn ≈ 2,0 s dù khối lượng gấp đôi: chu kì không phụ thuộc khối lượng.",
      "k": "Muốn biết một yếu tố có ảnh hưởng không, chỉ đổi yếu tố đó, giữ nguyên yếu tố khác."
    },
    {
      "t": "Làm cho chu kì gấp đôi so với 2,0 s (khoảng 4,0 s). Chọn L.",
      "h": "Chu kì tăng 2 lần thì chiều dài phải tăng bao nhiêu lần?",
      "d": "L = 4 m cho T ≈ 4,0 s: L gấp 4 lần thì T gấp 2 lần.",
      "k": "T tỉ lệ với √L, không tỉ lệ thuận với L."
    }
  ],
  "TF": [
    {
      "t": "Về đối tượng, mục tiêu và phương pháp của vật lí:",
      "s": [
        {
          "t": "Đối tượng nghiên cứu của vật lí gồm các dạng vận động của vật chất và năng lượng.",
          "v": true,
          "e": "Đúng: vật lí nghiên cứu các dạng vận động của vật chất và năng lượng."
        },
        {
          "t": "Mục tiêu của vật lí là tìm ra các quy luật chi phối sự biến đổi và vận hành của vật chất, năng lượng.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Một dự đoán đã được tính toán chặt chẽ thì không cần thí nghiệm kiểm chứng.",
          "v": false,
          "e": "Sai: dự đoán phải được kiểm tra bằng thực nghiệm."
        },
        {
          "t": "Chỉ cần một lần đo là đủ để kết luận một quy luật.",
          "v": false,
          "e": "Sai: phải đo nhiều lần, xét sai số, rồi mới kết luận."
        }
      ]
    },
    {
      "t": "Về thí nghiệm con lắc đơn trong bài:",
      "s": [
        {
          "t": "Giữ L không đổi, đổi m thì chu kì gần như không đổi.",
          "v": true,
          "e": "Đúng: chu kì không phụ thuộc khối lượng."
        },
        {
          "t": "Khi L tăng 4 lần (cùng nơi), chu kì tăng 4 lần.",
          "v": false,
          "e": "Sai: T tỉ lệ với √L nên chỉ tăng 2 lần."
        },
        {
          "t": "Muốn kiểm tra ảnh hưởng của L tới T, phải giữ nguyên m và nơi làm thí nghiệm.",
          "v": true,
          "e": "Đúng: chỉ đổi một yếu tố mỗi lần."
        },
        {
          "t": "Chu kì con lắc đơn phụ thuộc vào cả m và L như nhau.",
          "v": false,
          "e": "Sai: chỉ phụ thuộc L (và g), không phụ thuộc m."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Đổi nhiều yếu tố cùng lúc",
      "w": "Đổi cả chiều dài lẫn khối lượng rồi kết luận \"khối lượng làm chu kì đổi\".",
      "f": "Mỗi lần chỉ đổi một yếu tố, các yếu tố còn lại giữ nguyên."
    },
    {
      "t": "Kết luận từ một lần đo hoặc một chênh lệch rất nhỏ",
      "w": "Hai số đo lệch nhau 0,01 s liền cho rằng có ảnh hưởng.",
      "f": "Đo nhiều lần, so chênh lệch với sai số rồi mới kết luận."
    },
    {
      "t": "Tưởng chu kì tỉ lệ thuận với chiều dài",
      "w": "Dây dài gấp 4 thì cho chu kì gấp 4.",
      "f": "T tỉ lệ với căn bậc hai của L: dây dài gấp 4, chu kì gấp 2."
    },
    {
      "t": "Nghĩ vật nặng hơn thì dao động chậm hơn",
      "w": "Cảm giác \"nặng thì lề mề\" khiến nhiều bạn chọn khối lượng lớn làm chu kì dài.",
      "f": "Với con lắc đơn, chu kì không phụ thuộc khối lượng. Hãy dựa vào số đo, không dựa vào cảm giác."
    }
  ],
  "MORE": "<p><b>Vì sao không phụ thuộc khối lượng?</b> Khối lượng lớn làm lực kéo về lớn hơn nhưng cũng làm quán tính lớn hơn, hai tác động này triệt tiêu nhau (bài sau sẽ rõ hơn).</p><p><b>Vật lí và các ngành khác.</b> Quy luật vật lí là nền tảng cho cơ khí, điện tử, y học (chụp X-quang, siêu âm) và nhiều công nghệ khác.</p>"
};
