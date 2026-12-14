/* ============================================================
   NỘI DUNG BÀI 4. CHUYỂN ĐỘNG THẲNG
   Thầy/cô sửa CHỮ trong file này (hoặc dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   t = câu hỏi | o = 4 phương án | c = số thứ tự đáp án đúng (đếm từ 0)
   h = gợi ý | e = giải thích | r = câu hỏi "vì sao" | tr = bẫy ứng với từng phương án (đừng sửa)
   MS = lời 3 nhiệm vụ thí nghiệm (con số trong lời phải khớp điều kiện chấm, đừng đổi số)
   TF = 2 câu đúng/sai, mỗi câu 4 ý (v: true = Đúng, false = Sai)
   TRAPS = bẫy tư duy (t: tên, w: cái bẫy, f: cách tránh) | MORE = phần Biết thêm
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL10-04",
  "chapter": "Chương 2 · Động học",
  "title": "Bài 4. Chuyển động thẳng",
  "intro": "Độ dịch chuyển, quãng đường, tốc độ trung bình và vận tốc trung bình nghe giống nhau nhưng khác nhau. Em sẽ cho xe đi tiến rồi lùi để thấy. Chọn một chiều dương cố định. Hai giai đoạn có thời gian bằng nhau (mỗi giai đoạn t/2).",
  "END": "Quãng đường chỉ tăng, còn độ dịch chuyển có thể giảm về 0. Hai đại lượng ấy kể hai câu chuyện khác nhau.",
  "total": 10,
  "MINTH": 9,
  "Q": [
    {
      "t": "Một người đi từ nhà đến chợ cách 300 m rồi đi thẳng về nhà. Độ dịch chuyển d và quãng đường s của cả chuyến đi là:",
      "o": [
        "d = 0, s = 600 m",
        "d = 600 m, s = 600 m",
        "d = 300 m, s = 300 m",
        "d = 0, s = 0"
      ],
      "c": 0,
      "h": "Độ dịch chuyển chỉ quan tâm vị trí đầu và vị trí cuối. Quãng đường cộng mọi đoạn đã đi.",
      "e": "Người về đúng chỗ xuất phát nên d = 0. Quãng đường là 300 + 300 = 600 m.",
      "tr": [
        -1,
        0,
        -1,
        0
      ]
    },
    {
      "t": "Xe đi nửa quãng đường đầu với tốc độ 10 m/s và nửa quãng đường sau với 30 m/s. Tốc độ trung bình trên cả quãng đường là:",
      "o": [
        "20 m/s",
        "15 m/s",
        "40 m/s",
        "12 m/s"
      ],
      "c": 1,
      "h": "Không lấy trung bình cộng. Tốc độ trung bình = tổng quãng đường / tổng thời gian.",
      "e": "Gọi nửa quãng đường là s: t₁ = s/10, t₂ = s/30, tổng 2s/(s/10 + s/30) = 15 m/s. Xe ở lâu hơn trong đoạn chậm nên tốc độ trung bình nhỏ hơn 20.",
      "tr": [
        1,
        -1,
        -1,
        -1
      ]
    },
    {
      "t": "Trên đồ thị độ dịch chuyển – thời gian, đoạn thẳng nằm ngang (song song trục thời gian) cho biết vật:",
      "o": [
        "đứng yên",
        "chuyển động thẳng đều",
        "chuyển động nhanh dần",
        "đang quay về"
      ],
      "c": 0,
      "h": "Đoạn nằm ngang nghĩa là d không đổi theo thời gian.",
      "e": "d không đổi nghĩa là vật không đổi vị trí: đứng yên. Độ dốc của đồ thị d–t mới cho vận tốc.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì độ dốc của đồ thị d–t là vận tốc, nằm ngang thì vận tốc bằng 0",
          "Vì đồ thị nằm ngang nên d tăng đều",
          "Vì d càng lớn thì vận tốc càng lớn",
          "Vì đồ thị chỉ cho biết thời gian"
        ],
        "c": 0
      },
      "tr": [
        -1,
        3,
        3,
        -1
      ]
    },
    {
      "t": "Xe đi thẳng 100 m trong 10 s rồi quay đầu đi ngược lại 100 m trong 10 s. Vận tốc trung bình trong cả 20 s là:",
      "o": [
        "0 m/s",
        "10 m/s",
        "5 m/s",
        "20 m/s"
      ],
      "c": 0,
      "h": "Vận tốc trung bình = độ dịch chuyển / thời gian.",
      "e": "Độ dịch chuyển cả chuyến là 0 nên vận tốc trung bình bằng 0, dù tốc độ trung bình là 200/20 = 10 m/s.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì độ dịch chuyển bằng 0 nên d/t = 0",
          "Vì xe dừng lại",
          "Vì tốc độ luôn bằng vận tốc",
          "Vì thời gian đi bằng thời gian về nên triệt tiêu thời gian"
        ],
        "c": 0
      },
      "tr": [
        -1,
        2,
        -1,
        -1
      ]
    }
  ],
  "MS": [
    {
      "t": "Cho xe chạy thẳng đều 10 m/s suốt 10 s (cả hai giai đoạn cùng v = 10).",
      "h": "Đặt v_1 = 10, v_2 = 10, t = 10 s.",
      "d": "d = s = 100 m. Khi xe không đổi chiều, độ dịch chuyển bằng quãng đường.",
      "k": "Chuyển động thẳng theo một chiều: d = s, vận tốc trung bình bằng tốc độ trung bình."
    },
    {
      "t": "Cho xe quay về đúng chỗ xuất phát sau 10 s: giai đoạn đầu đi 10 m/s.",
      "h": "Giai đoạn sau phải có vận tốc ngược dấu và cùng độ lớn. Đặt t = 10 s.",
      "d": "d = 50 − 50 = 0, s = 100 m: vận tốc trung bình bằng 0 trong khi tốc độ trung bình là 10 m/s.",
      "k": "Vận tốc trung bình = d/t, tốc độ trung bình = s/t. Khi đổi chiều, hai giá trị này khác nhau."
    },
    {
      "t": "Cuối 10 s xe nằm phía sau điểm xuất phát (d < 0) mà tốc độ trung bình vẫn ít nhất 5 m/s. Đặt t = 10 s.",
      "h": "Giai đoạn sau phải lùi nhiều hơn giai đoạn đầu tiến. Tốc độ trung bình = s/10.",
      "d": "Ví dụ v_1 = 4, v_2 = −12: d = 20 − 60 = −40 m, s = 80 m, tốc độ trung bình 8 m/s.",
      "k": "Độ dịch chuyển có dấu (âm nghĩa là ở phía âm so với gốc), quãng đường luôn dương."
    }
  ],
  "TF": [
    {
      "t": "Về độ dịch chuyển và quãng đường:",
      "s": [
        {
          "t": "Độ dịch chuyển có thể bằng 0 dù vật đã đi một quãng đường dài.",
          "v": true,
          "e": "Đúng: đi rồi quay về đúng chỗ cũ."
        },
        {
          "t": "Quãng đường luôn lớn hơn hoặc bằng độ lớn của độ dịch chuyển.",
          "v": true,
          "e": "Đúng: đường thẳng giữa hai điểm là ngắn nhất."
        },
        {
          "t": "Độ dịch chuyển là đại lượng luôn không âm.",
          "v": false,
          "e": "Sai: độ dịch chuyển có hướng nên có thể âm."
        },
        {
          "t": "Tốc độ trung bình bằng trung bình cộng của hai tốc độ trên hai nửa quãng đường.",
          "v": false,
          "e": "Sai: phải lấy tổng quãng đường chia tổng thời gian."
        }
      ]
    },
    {
      "t": "Về đồ thị độ dịch chuyển – thời gian (d–t) của chuyển động thẳng:",
      "s": [
        {
          "t": "Độ dốc của đồ thị d–t cho biết vận tốc.",
          "v": true,
          "e": "Đúng: v = Δd/Δt."
        },
        {
          "t": "Đoạn nằm ngang cho biết vật đang chuyển động đều.",
          "v": false,
          "e": "Sai: đoạn nằm ngang là đứng yên."
        },
        {
          "t": "Đoạn đi xuống cho biết vận tốc âm.",
          "v": true,
          "e": "Đúng: d giảm theo thời gian."
        },
        {
          "t": "Vận tốc trung bình bằng 0 thì vật đứng yên suốt thời gian đó.",
          "v": false,
          "e": "Sai: vật có thể đi rồi quay về."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Nhầm độ dịch chuyển với quãng đường",
      "w": "Đi 300 m rồi về nhà nhưng ghi độ dịch chuyển 600 m.",
      "f": "Độ dịch chuyển chỉ nhìn vị trí đầu và cuối, quãng đường cộng mọi đoạn đã đi."
    },
    {
      "t": "Lấy trung bình cộng hai tốc độ",
      "w": "Nửa đường đầu 10 m/s, nửa sau 30 m/s thì cho tốc độ trung bình là 20 m/s.",
      "f": "Tổng quãng đường chia tổng thời gian. Xe ở lâu hơn trong đoạn chậm nên kết quả nhỏ hơn 20."
    },
    {
      "t": "Vận tốc trung bình bằng 0 nghĩa là đứng yên",
      "w": "Thấy v tb = 0 liền cho rằng xe không chạy.",
      "f": "v tb = d/t. Xe có thể đã đi rồi quay về đúng chỗ cũ."
    },
    {
      "t": "Đọc đồ thị d–t như hình ảnh đường đi",
      "w": "Thấy đồ thị đi lên rồi xuống nghĩ xe leo dốc rồi xuống dốc.",
      "f": "Trục tung là vị trí d, không phải độ cao. Độ dốc mới là vận tốc."
    }
  ],
  "MORE": "<p><b>Tốc độ tức thời.</b> Tốc độ trung bình trong khoảng thời gian rất nhỏ là tốc độ tức thời, giá trị mà đồng hồ tốc độ trên xe hiển thị.</p><p><b>Vận tốc có hướng.</b> Trong chuyển động thẳng, hướng được biểu diễn bằng dấu cộng hoặc trừ sau khi chọn chiều dương.</p>"
};
