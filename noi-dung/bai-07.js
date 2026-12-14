/* ============================================================
   NỘI DUNG BÀI 7. GIA TỐC – CHUYỂN ĐỘNG THẲNG BIẾN ĐỔI ĐỀU
   Thầy/cô sửa CHỮ trong file này (hoặc dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   t = câu hỏi | o = 4 phương án | c = số thứ tự đáp án đúng (đếm từ 0)
   h = gợi ý | e = giải thích | r = câu hỏi "vì sao" | tr = bẫy ứng với từng phương án (đừng sửa)
   MS = lời 3 nhiệm vụ thí nghiệm (con số trong lời phải khớp điều kiện chấm, đừng đổi số)
   TF = 2 câu đúng/sai, mỗi câu 4 ý (v: true = Đúng, false = Sai)
   TRAPS = bẫy tư duy (t: tên, w: cái bẫy, f: cách tránh) | MORE = phần Biết thêm
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL10-07",
  "chapter": "Chương 2 · Động học",
  "title": "Bài 7. Gia tốc – Chuyển động thẳng biến đổi đều",
  "intro": "Xe tăng tốc, xe phanh, xe quay đầu: gia tốc nói gì về chúng? Em sẽ đoán, thí nghiệm, rồi tự kiểm tra. Mỗi bài tối đa 10 sao.",
  "END": "Gia tốc không cho biết xe đang nhanh hay chậm. Nó cho biết vận tốc đang đổi nhanh hay chậm, và đổi theo chiều nào.",
  "total": 10,
  "MINTH": 9,
  "Q": [
    {
      "t": "Một xe có gia tốc 2 m/s². Câu nào mô tả đúng điều đó?",
      "o": [
        "Mỗi giây xe đi thêm được 2 m",
        "Mỗi giây vận tốc của xe tăng thêm 2 m/s",
        "Xe đang chạy với vận tốc 2 m/s",
        "Xe chạy được 2 m sau mỗi giây²"
      ],
      "c": 1,
      "h": "Đơn vị m/s² đọc là \"mét trên giây, trên giây\": cái gì đổi bao nhiêu sau mỗi giây?",
      "e": "a = Δv/Δt. Đơn vị m/s² nghĩa là vận tốc (m/s) thay đổi bao nhiêu sau mỗi giây. Gia tốc 2 m/s² là mỗi giây vận tốc tăng thêm 2 m/s.",
      "tr": [
        0,
        -1,
        0,
        0
      ]
    },
    {
      "t": "Xe đang chạy 36 km/h thì tăng tốc, sau 5 s đạt 72 km/h. Gia tốc trung bình của xe là bao nhiêu?",
      "o": [
        "2 m/s²",
        "7,2 m/s²",
        "4 m/s²",
        "10 m/s²"
      ],
      "c": 0,
      "h": "Đổi km/h sang m/s trước (chia 3,6). Rồi lấy độ tăng vận tốc chia cho thời gian.",
      "e": "36 km/h = 10 m/s, 72 km/h = 20 m/s. a = (20 − 10)/5 = 2 m/s². Con số 7,2 là do quên đổi đơn vị; 4 là lấy v chia t thay vì Δv chia t; 10 là quên chia cho thời gian.",
      "tr": [
        -1,
        3,
        0,
        0
      ]
    },
    {
      "t": "Xe xuất phát từ nghỉ, gia tốc không đổi. Trong 2 s đầu xe đi được 6 m. Trong 4 s đầu xe đi được bao nhiêu?",
      "o": [
        "12 m",
        "24 m",
        "16 m",
        "8 m"
      ],
      "c": 1,
      "h": "Xuất phát từ nghỉ thì d = ½at². Thời gian gấp đôi thì d gấp mấy lần?",
      "e": "Với v_0 = 0, d = ½at², nên d tỉ lệ với t². Thời gian gấp đôi thì quãng đường gấp bốn: 6 × 4 = 24 m.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì d = ½at² nên d tỉ lệ với t²",
          "Vì vận tốc không đổi nên d tỉ lệ với t",
          "Vì gia tốc tăng dần theo thời gian",
          "Vì xe đi được 6 m mỗi 2 s"
        ],
        "c": 0
      },
      "tr": [
        2,
        -1,
        -1,
        -1
      ]
    },
    {
      "t": "Một vật có vận tốc v = −4 m/s và gia tốc a = −2 m/s² (chọn một chiều dương cố định). Lúc này vật đang:",
      "o": [
        "chuyển động chậm dần vì a < 0",
        "chuyển động nhanh dần",
        "chuyển động đều",
        "đứng yên"
      ],
      "c": 1,
      "h": "Đừng nhìn dấu của a một mình. So dấu của v với dấu của a.",
      "e": "v và a cùng âm, tức cùng chiều nhau, nên tốc độ |v| tăng: vật chuyển động nhanh dần (theo chiều âm). Nhanh dần hay chậm dần phụ thuộc a cùng hay ngược chiều v, không phụ thuộc a dương hay âm.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì v và a cùng dấu nên tốc độ tăng",
          "Vì a âm luôn làm vật chậm lại",
          "Vì v âm nên vật không chuyển động",
          "Vì gia tốc không ảnh hưởng đến tốc độ"
        ],
        "c": 0
      },
      "tr": [
        1,
        -1,
        -1,
        -1
      ]
    }
  ],
  "MS": [
    {
      "t": "Xe xuất phát từ nghỉ (v_0 = 0). Hãy đặt gia tốc để sau đúng t = 4 s xe đạt v = 12 m/s.",
      "h": "Vận tốc tăng đều từ 0 lên 12 m/s trong 4 s. Mỗi giây tăng thêm bao nhiêu?",
      "d": "a = Δv/Δt = (12 − 0)/4 = 3 m/s². Trên đồ thị v–t, đó là độ dốc của đường thẳng đi lên.",
      "k": "Gia tốc là độ dốc của đồ thị v–t: a = Δv/Δt, đơn vị m/s²."
    },
    {
      "t": "Xe đang chạy 20 m/s thì hãm phanh. Hãy đặt gia tốc để xe dừng hẳn (v = 0) đúng lúc t = 4 s.",
      "h": "Vận tốc phải giảm 20 m/s trong 4 s. Mỗi giây giảm bao nhiêu, và khi giảm thì a mang dấu gì?",
      "d": "a = (0 − 20)/4 = −5 m/s². Quãng đường hãm là d = 20·4 − ½·5·4² = 40 m.",
      "k": "Xe chậm dần thì a ngược chiều v. Ở đây chọn chiều dương theo chiều chạy nên a < 0."
    },
    {
      "t": "Cho xe chạy ngược chiều dương (v_0 < 0) mà vẫn nhanh dần. Chọn v_0, a và đặt t ≥ 2 s.",
      "h": "Nhanh dần khi v và a cùng dấu. Xe đang chạy theo chiều âm thì a phải mang dấu gì?",
      "d": "v_0 < 0 và a < 0: cùng chiều nhau nên |v| tăng dần, xe đi ngược chiều dương và nhanh lên.",
      "k": "Nhanh dần hay chậm dần chỉ phụ thuộc a cùng dấu hay ngược dấu với v, không phụ thuộc a dương hay âm."
    }
  ],
  "TF": [
    {
      "t": "Một xe chuyển động thẳng. Chọn chiều dương theo chiều chuyển động ban đầu.",
      "s": [
        {
          "t": "Gia tốc 3 m/s² nghĩa là mỗi giây vận tốc tăng thêm 3 m/s.",
          "v": true,
          "e": "Đúng: a = Δv/Δt, nên 3 m/s² là mỗi giây v đổi 3 m/s."
        },
        {
          "t": "Vật có a > 0 thì chắc chắn chuyển động nhanh dần.",
          "v": false,
          "e": "Sai: nếu v < 0 thì a > 0 ngược chiều v, vật chậm dần."
        },
        {
          "t": "Xe có v_0 = 10 m/s, phanh với a = −2 m/s², sau 3 s tốc độ còn 4 m/s.",
          "v": true,
          "e": "Đúng: v = 10 − 2·3 = 4 m/s."
        },
        {
          "t": "Đơn vị của gia tốc trong hệ SI là m/s.",
          "v": false,
          "e": "Sai: đơn vị là m/s². m/s là đơn vị của vận tốc."
        }
      ]
    },
    {
      "t": "Xe xuất phát từ nghỉ, chuyển động thẳng nhanh dần đều với a = 2 m/s².",
      "s": [
        {
          "t": "Sau 5 s vận tốc của xe là 10 m/s.",
          "v": true,
          "e": "Đúng: v = a·t = 2·5 = 10 m/s."
        },
        {
          "t": "Quãng đường xe đi trong 5 s đầu là 25 m.",
          "v": true,
          "e": "Đúng: d = ½·2·5² = 25 m."
        },
        {
          "t": "Quãng đường trong 10 s đầu gấp đôi quãng đường trong 5 s đầu.",
          "v": false,
          "e": "Sai: d tỉ lệ với t², gấp bốn lần (100 m so với 25 m)."
        },
        {
          "t": "Khi xe đạt 8 m/s thì nó đã đi được 16 m.",
          "v": true,
          "e": "Đúng: v² = 2ad nên 64 = 2·2·d, d = 16 m."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Gia tốc không phải là vận tốc",
      "w": "Thấy \"gia tốc 2 m/s²\" rồi hiểu xe đang chạy 2 m/s, hoặc mỗi giây đi thêm 2 m. Hoặc tính a bằng v chia t, hoặc lấy v_2 − v_1 mà quên chia cho thời gian.",
      "f": "Luôn viết a = Δv/Δt. Δv là hiệu hai vận tốc, rồi mới chia cho khoảng thời gian."
    },
    {
      "t": "Thấy a < 0 là kết luận chậm dần",
      "w": "Nhiều bạn nghĩ gia tốc âm là xe phanh. Nhưng xe chạy theo chiều âm với a âm thì lại đang nhanh dần.",
      "f": "So dấu v với dấu a. Cùng dấu thì nhanh dần, ngược dấu thì chậm dần."
    },
    {
      "t": "Tưởng quãng đường tỉ lệ với thời gian",
      "w": "Thời gian gấp đôi thì cho rằng quãng đường cũng gấp đôi (như chuyển động đều).",
      "f": "Xuất phát từ nghỉ thì d = ½at², tỉ lệ với t². Thời gian gấp đôi, quãng đường gấp bốn."
    },
    {
      "t": "Quên đổi đơn vị km/h sang m/s",
      "w": "Lấy thẳng 36 km/h và 72 km/h chia cho 5 s rồi ghi đơn vị m/s². Kết quả sai hệ số 3,6.",
      "f": "Đổi về m/s trước (chia 3,6) rồi mới thay vào công thức."
    }
  ],
  "MORE": "<p><b>Độ dịch chuyển và quãng đường.</b> d = v_0·t + ½at² là độ dịch chuyển, có dấu. Nếu xe đổi chiều thì quãng đường đi được lớn hơn |d|. Em thử đặt v_0 = 10, a = −5, t = 4 s trong phòng thí nghiệm: xe đi tới 10 m rồi quay về vị trí 0.</p><p><b>Rơi tự do cũng là biến đổi đều.</b> Gần mặt đất, vật rơi tự do có gia tốc xấp xỉ 9,8 m/s², hướng xuống. Mỗi giây vận tốc rơi tăng thêm khoảng 9,8 m/s.</p><p><b>Đọc đồ thị v–t.</b> Độ dốc là gia tốc, diện tích giữa đồ thị và trục t là độ dịch chuyển. Đó là lí do vùng tô màu trong hình có ghi \"diện tích = d\".</p>"
};
