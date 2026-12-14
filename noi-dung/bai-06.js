/* ============================================================
   NỘI DUNG BÀI 6. THỰC HÀNH ĐO TỐC ĐỘ CỦA VẬT CHUYỂN ĐỘNG THẲNG
   Thầy/cô sửa CHỮ trong file này (hoặc dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   t = câu hỏi | o = 4 phương án | c = số thứ tự đáp án đúng (đếm từ 0)
   h = gợi ý | e = giải thích | r = câu hỏi "vì sao" | tr = bẫy ứng với từng phương án (đừng sửa)
   MS = lời 3 nhiệm vụ thí nghiệm (con số trong lời phải khớp điều kiện chấm, đừng đổi số)
   TF = 2 câu đúng/sai, mỗi câu 4 ý (v: true = Đúng, false = Sai)
   TRAPS = bẫy tư duy (t: tên, w: cái bẫy, f: cách tránh) | MORE = phần Biết thêm
   ============================================================ */
window.NOI_DUNG = {
  "id": "VL10-06",
  "chapter": "Chương 2 · Động học",
  "title": "Bài 6. Thực hành đo tốc độ của vật chuyển động thẳng",
  "intro": "Cổng quang điện đo thời gian một tấm chắn đi qua. Em sẽ chọn tấm chắn và thời gian để tính tốc độ và xem sai số lớn hay nhỏ. Giả định đồng hồ có sai số 1 ms, thước có sai số 0,1 cm.",
  "END": "Tốc độ đo được đáng tin khi cả quãng đường và thời gian đều đo đủ lớn so với sai số của dụng cụ.",
  "total": 10,
  "MINTH": 9,
  "Q": [
    {
      "t": "Muốn đo tốc độ tức thời của xe tại một vị trí bằng cổng quang điện, ta làm thế nào?",
      "o": [
        "Gắn tấm chắn rộng d lên xe, đo thời gian Δt tấm chắn che tia sáng, tính v ≈ d/Δt",
        "Đo thời gian xe đi hết cả đường ray rồi chia cho độ dài đường ray",
        "Đo khối lượng của xe",
        "Đo độ cao của đường ray"
      ],
      "c": 0,
      "h": "Cổng quang đo thời gian rất ngắn ở một vị trí, nên cho tốc độ gần với giá trị tức thời.",
      "e": "Khi Δt rất nhỏ, d/Δt là tốc độ trung bình trong khoảng thời gian rất ngắn, xấp xỉ tốc độ tức thời. Chia cả đường cho cả thời gian chỉ cho tốc độ trung bình.",
      "tr": [
        -1,
        0,
        -1,
        -1
      ]
    },
    {
      "t": "Tấm chắn rộng 4 cm che tia sáng trong 40 ms. Tốc độ của xe là:",
      "o": [
        "1,0 m/s",
        "0,1 m/s",
        "10 m/s",
        "100 m/s"
      ],
      "c": 0,
      "h": "Đổi 4 cm = 0,04 m và 40 ms = 0,04 s trước khi chia.",
      "e": "v = 0,04 m / 0,04 s = 1,0 m/s. Dùng thẳng cm và ms cho 1 cm/ms = 10 m/s, rất dễ nhầm bậc.",
      "tr": [
        -1,
        1,
        1,
        1
      ]
    },
    {
      "t": "Đồng hồ cổng quang có độ chia 1 ms. Để sai số tương đối do đồng hồ nhỏ, nên:",
      "o": [
        "chọn tấm chắn đủ rộng để Δt lớn hơn nhiều so với 1 ms",
        "chọn tấm chắn thật hẹp để Δt càng nhỏ càng tốt",
        "không cần quan tâm tới Δt",
        "đo bằng thước thay cho đồng hồ"
      ],
      "c": 0,
      "h": "Sai số tương đối do đồng hồ là 1 ms chia cho Δt. Δt lớn hay nhỏ thì tỉ lệ này nhỏ hơn?",
      "e": "δt = 1/Δt. Δt càng lớn, sai số tương đối càng nhỏ. Nhưng tấm chắn quá rộng làm d/Δt xa tốc độ tức thời, nên phải cân bằng.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì sai số tương đối của thời gian bằng 1 ms chia cho Δt",
          "Vì Δt càng nhỏ càng chính xác",
          "Vì đồng hồ không có sai số",
          "Vì d không ảnh hưởng gì"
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
      "t": "Để giảm ảnh hưởng của sai số ngẫu nhiên khi đo tốc độ, nên:",
      "o": [
        "thả xe nhiều lần, đo mỗi lần rồi lấy giá trị trung bình",
        "đo một lần thật cẩn thận",
        "chọn kết quả nhỏ nhất làm đáp án",
        "chọn kết quả lớn nhất làm đáp án"
      ],
      "c": 0,
      "h": "Sai số ngẫu nhiên lúc lệch lên lúc lệch xuống. Làm gì để chúng triệt tiêu bớt?",
      "e": "Đo nhiều lần và lấy trung bình làm các sai lệch ngẫu nhiên bù trừ nhau. Một lần đo, dù cẩn thận, không cho biết độ phân tán.",
      "tr": [
        -1,
        3,
        3,
        3
      ]
    }
  ],
  "MS": [
    {
      "t": "Làm cho tốc độ đo được đúng bằng 1,0 m/s.",
      "h": "v = 10·d/Δt (d tính bằng cm, Δt bằng ms). Chọn d rồi tính Δt.",
      "d": "Ví dụ d = 5 cm, Δt = 50 ms: v = 0,05/0,05 = 1,0 m/s.",
      "k": "Luôn đổi cm về m và ms về s trước khi chia."
    },
    {
      "t": "Chọn Δt sao cho sai số tương đối do đồng hồ (1 ms) không quá 2%.",
      "h": "δt = 1/Δt ≤ 0,02, nên Δt phải lớn hơn một ngưỡng.",
      "d": "Δt ≥ 50 ms thì 1/Δt ≤ 2%.",
      "k": "Thời gian đo càng lớn so với độ chia của đồng hồ thì sai số tương đối càng nhỏ."
    },
    {
      "t": "Đặt d và Δt cho tốc độ 2 m/s mà sai số tương đối của v không quá 5%.",
      "h": "v = 10d/Δt = 2 nên Δt = 5d. Chọn d đủ lớn để δd và δt đều nhỏ.",
      "d": "Ví dụ d = 8 cm, Δt = 40 ms: v = 2 m/s, δv = 1,25% + 2,5% = 3,75%.",
      "k": "Muốn sai số nhỏ, chọn d và Δt đều đủ lớn so với độ chia của thước và đồng hồ."
    }
  ],
  "TF": [
    {
      "t": "Về cổng quang điện và tốc độ:",
      "s": [
        {
          "t": "Cổng quang điện đo thời gian vật che tia sáng.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "d/Δt cho tốc độ trung bình trong khoảng Δt, gần tốc độ tức thời nếu Δt rất nhỏ.",
          "v": true,
          "e": "Đúng."
        },
        {
          "t": "Chỉ cần đo một lần là đủ để có kết quả đáng tin.",
          "v": false,
          "e": "Sai: cần đo nhiều lần."
        },
        {
          "t": "Tấm chắn càng rộng thì d/Δt càng sát tốc độ tức thời.",
          "v": false,
          "e": "Sai: tấm chắn càng hẹp càng sát tốc độ tức thời (nhưng sai số tương đối của Δt tăng)."
        }
      ]
    },
    {
      "t": "Về đổi đơn vị và sai số:",
      "s": [
        {
          "t": "1 cm/ms bằng 10 m/s.",
          "v": true,
          "e": "Đúng: 0,01 m / 0,001 s = 10 m/s."
        },
        {
          "t": "Sai số tương đối của v = d/Δt bằng tổng các sai số tương đối của d và Δt.",
          "v": true,
          "e": "Đúng: thương thì cộng sai số tương đối."
        },
        {
          "t": "Giảm Δt 10 lần thì sai số tương đối do đồng hồ giảm 10 lần.",
          "v": false,
          "e": "Sai: δt = 1/Δt nên tăng 10 lần."
        },
        {
          "t": "Sai số hệ thống không thể giảm bằng cách chỉ đo nhiều lần.",
          "v": true,
          "e": "Đúng: phải hiệu chỉnh dụng cụ."
        }
      ]
    }
  ],
  "TRAPS": [
    {
      "t": "Nhầm tốc độ trung bình với tốc độ tức thời",
      "w": "Lấy chiều dài cả đường chia cho thời gian cả đường rồi gọi là tốc độ tại một điểm.",
      "f": "Tốc độ tức thời đo bằng khoảng thời gian rất ngắn ở đúng vị trí cần xét."
    },
    {
      "t": "Quên đổi đơn vị",
      "w": "Chia 4 (cm) cho 40 (ms) ra 0,1 và ghi 0,1 m/s.",
      "f": "Đổi về m và s: 0,04 m / 0,04 s = 1,0 m/s."
    },
    {
      "t": "Tưởng Δt càng nhỏ càng tốt",
      "w": "Chọn tấm chắn hẹp nhất để gần tốc độ tức thời, bỏ qua sai số đồng hồ.",
      "f": "Δt quá nhỏ thì 1 ms chiếm tỉ lệ lớn, sai số tương đối tăng. Cần cân bằng."
    },
    {
      "t": "Đo một lần rồi kết luận",
      "w": "Đo một lần, ghi kết quả, không xét sai số.",
      "f": "Đo nhiều lần, tính trung bình và sai số."
    }
  ],
  "MORE": "<p><b>Đo bằng camera.</b> Quay video, đo vị trí xe theo từng khung hình rồi tính tốc độ là một cách khác để đo, cùng nguyên tắc quãng đường chia thời gian.</p><p><b>Tấm chắn nhỏ nhưng đo chính xác.</b> Cổng quang chất lượng tốt có độ chia nhỏ hơn 1 ms, cho phép dùng tấm chắn hẹp.</p>"
};
