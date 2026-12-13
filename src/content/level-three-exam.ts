import type { Item } from "./level-zero-exam";

export const thinkingExamForms: Item[][] = [
  [
    {
      id: "exam-3-a01",
      lesson: "thinking-01",
      prompt: [
        "Quản lý kho xin mua máy in vì nhiều khách nhận muộn. Câu nào là vấn đề cần kiểm?",
        "Warehouse management requests a printer because parcels arrive late. Which problem should you verify?",
      ],
      options: [
        ["Máy in cần đổi thương hiệu", "The printer brand must change"],
        [
          "9/40 kiện ca chiều cửa B trễ giờ xe, làm dời chuyến",
          "9/40 afternoon parcels at door B miss the truck and must wait for another trip",
        ],
        ["Mua thiết bị trong tuần", "Buy equipment this week"],
      ],
      answer: 1,
      explanations: [
        [
          "Đây là một phương án, chưa có căn cứ.",
          "This proposes a solution without evidence.",
        ],
        [
          "Có phạm vi, số liệu và hệ quả.",
          "It gives scope, evidence and an impact.",
        ],
        ["Đây là thời điểm của đề nghị mua.", "This is a purchasing timeline."],
      ],
    },
    {
      id: "exam-3-a02",
      lesson: "thinking-02",
      prompt: [
        "Sáu kiện chờ dò mã; ba kiện đã sẵn trước giờ nhưng xe trễ. Kiểm nguyên nhân thế nào?",
        "Six parcels waited for ID reconciliation; three were ready but the truck was late. How should you analyze their causes?",
      ],
      options: [
        ["Đổ cho cùng máy quét", "Attribute every case to the scanner"],
        ["Bỏ ba kiện khác mẫu", "Discard the three different cases"],
        [
          "Tách nhánh, so giờ quét và giờ xe; thử đổi từng nguyên nhân",
          "Separate the branches, compare scan and truck timestamps, and test separately",
        ],
      ],
      answer: 2,
      explanations: [
        ["Các ca có đường trễ khác nhau.", "The delay patterns differ."],
        [
          "Giữ dữ kiện và tách khi phân tích.",
          "Keep the evidence and analyze it separately.",
        ],
        [
          "Bối cảnh khác cần kiểm chứng riêng.",
          "Different conditions call for distinct checks.",
        ],
      ],
    },
    {
      id: "exam-3-a03",
      lesson: "thinking-04",
      prompt: [
        "Ca chiều ghi bản giấy khi lỗi mạng; tài liệu chỉ mô tả phần mềm. Ghi gì vào As-Is?",
        "The afternoon shift uses paper when the network fails, but the policy only describes software. What belongs in As-Is?",
      ],
      options: [
        [
          "Ghi cả bước giấy, điều kiện mất mạng và người tiếp nhận",
          "Document the paper fallback, outage condition and receiver",
        ],
        [
          "Bỏ sổ giấy vì không chính thức",
          "Ignore the paper because it is unofficial",
        ],
        ["Chỉ vẽ giao diện sẽ mua", "Draw only the future software"],
      ],
      answer: 0,
      explanations: [
        [
          "Hiện trạng phản ánh cách làm thật.",
          "Current-state analysis includes actual work.",
        ],
        [
          "Mất dấu ngoại lệ tác động đến việc bàn giao.",
          "This drops an operational exception.",
        ],
        [
          "Giao diện dự kiến không mô tả hiện tại.",
          "Future screens do not describe current work.",
        ],
      ],
    },
    {
      id: "exam-3-a04",
      lesson: "thinking-05",
      prompt: [
        "Mục tiêu dưới 10% kiện trễ. Kết quả 4/40 ở ca tương đương. Báo thế nào?",
        "The target is below 10% late. The comparable sample has 4/40 late. What should you report?",
      ],
      options: [
        ["Đạt vì số 4 thấp", "Passed because four is small"],
        [
          "Đạt đúng 10%, chưa dưới 10%",
          "Exactly 10%, so the below-10% target is unmet",
        ],
        [
          "Không thể tính vì là mẫu",
          "It cannot be calculated because this is a sample",
        ],
      ],
      answer: 1,
      explanations: [
        ["Dùng tỷ lệ và đúng ngưỡng.", "Apply the rate and exact threshold."],
        [
          "Bằng 10% không thỏa dưới 10%.",
          "Equality does not meet a strict below condition.",
        ],
        ["Mẫu vẫn có tỷ lệ quan sát được.", "The sample rate is calculable."],
      ],
    },
    {
      id: "exam-3-a05",
      lesson: "thinking-06",
      prompt: [
        "Trong phạm vi kho, hãng xe có kế hoạch nhận mã định danh chuẩn. Đây là yếu tố nào?",
        "In an analysis scoped to warehouse operations, the carrier plans to accept standardized IDs. What factor is this?",
      ],
      options: [
        ["Điểm yếu nội bộ", "Internal weakness"],
        ["Tính năng đã giao", "Delivered feature"],
        [
          "Cơ hội bên ngoài, cần xác minh thời điểm",
          "External opportunity with timing to confirm",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Hãng xe nằm ngoài phạm vi kho.",
          "The carrier is outside the selected scope.",
        ],
        [
          "Chưa có giao hàng hay triển khai.",
          "No deployment has been established.",
        ],
        [
          "Nó có thể mở một phương án và vẫn chưa chắc lịch.",
          "It can enable an option but remains an assumption until confirmed.",
        ],
      ],
    },
    {
      id: "exam-3-a06",
      lesson: "thinking-08",
      prompt: [
        "Phương án tốn 4 triệu ban đầu, lợi ích 1,5 triệu/tháng, phí duy trì 0,5 triệu/tháng. Điểm hoàn vốn đơn giản?",
        "An option costs VND 4m upfront, saves VND 1.5m monthly and costs VND 0.5m monthly to run. Simple payback?",
      ],
      options: [
        [
          "4 tháng, nếu lợi ích và phí giữ như ước tính",
          "Four months if the estimates hold",
        ],
        ["2 tháng chắc chắn", "Two months guaranteed"],
        [
          "1 tháng vì lợi ích hơn phí",
          "One month because benefits exceed running costs",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Ròng 1 triệu/tháng; chia 4 triệu cho 1 triệu.",
          "Monthly net is VND 1m, so divide VND 4m by VND 1m.",
        ],
        [
          "Không nêu được căn cứ 2 tháng hay bảo đảm.",
          "Neither two months nor certainty follows.",
        ],
        [
          "Chi phí ban đầu chưa bù sau một kỳ.",
          "One net month does not cover the initial cost.",
        ],
      ],
    },
  ],
  [
    {
      id: "exam-3-b01",
      lesson: "thinking-03",
      prompt: [
        "Bảng xương cá có ba nhánh người, máy, dữ liệu. Nhánh máy chưa có ca nào được ghi. Làm gì trước?",
        "The fishbone has people, equipment and data branches. No recorded cases support equipment yet. What should you do?",
      ],
      options: [
        ["Mua ngay vì có ô Máy", "Buy now because equipment has a branch"],
        [
          "Kiểm nhật ký máy theo mã kiện và giờ chờ",
          "Match equipment logs with parcel IDs and wait times",
        ],
        [
          "Xóa ý kiến về thiết bị mà không kiểm",
          "Remove the equipment hypothesis without checking",
        ],
      ],
      answer: 1,
      explanations: [
        [
          "Một ghi chú chưa chứng minh nguyên nhân.",
          "A diagram node does not establish causation.",
        ],
        [
          "Bằng chứng giúp kiểm giả thuyết cụ thể.",
          "The evidence can verify the hypothesis.",
        ],
        ["Chưa biết giả thuyết sai.", "The hypothesis has not been tested."],
      ],
    },
    {
      id: "exam-3-b02",
      lesson: "thinking-04",
      prompt: [
        "To-Be muốn thấy mã giống nhau trên giấy và máy. Hiện hai bên không có mã chung. Gap chính là gì?",
        "The To-Be uses matching IDs across paper and scanner. Current sources share no IDs. What is the key gap?",
      ],
      options: [
        ["Thiếu một cách liên kết mã ổn định", "No stable identifier mapping"],
        ["Thiếu màu xanh mint", "No mint color"],
        ["Thiếu một bản báo cáo đẹp", "No polished report"],
      ],
      answer: 0,
      explanations: [
        [
          "Cần nối đúng bản ghi để so khớp.",
          "The comparison requires linking equivalent records.",
        ],
        ["Màu không giải quyết mối nối.", "Color does not resolve identity."],
        [
          "Báo cáo không tạo mã chung.",
          "A report is not an identifier strategy.",
        ],
      ],
    },
    {
      id: "exam-3-b03",
      lesson: "thinking-05",
      prompt: [
        "Muốn khách ít nhận muộn. Chỉ số nào phù hợp hơn số lần bấm quét?",
        "To reduce late deliveries, which metric is better than scan clicks?",
      ],
      options: [
        ["Số người dự họp", "Meeting attendance"],
        [
          "Tỷ lệ kiện đủ điều kiện đi sau giờ cắt trong ca tương đương",
          "Eligible parcels missing the cutoff as a share of comparable shipments",
        ],
        ["Số màn hình trong ứng dụng", "Number of app screens"],
      ],
      answer: 1,
      explanations: [
        [
          "Hoạt động họp không nói việc đến trễ.",
          "Attendance does not measure lateness.",
        ],
        [
          "Nối trực tiếp kết quả với mục tiêu và mẫu số.",
          "It measures the goal using a comparable denominator.",
        ],
        [
          "Số màn hình không xác minh kết quả giao.",
          "Display count does not show delivery outcomes.",
        ],
      ],
    },
    {
      id: "exam-3-b04",
      lesson: "thinking-07",
      prompt: [
        "Một phương án phải đóng cửa B trong giờ bán. Đây là điều kiện cấm của thử nghiệm. Xử lý thế nào?",
        "An option closes door B during operations, which the pilot prohibits. How do you handle it?",
      ],
      options: [
        ["Bù điểm bằng chi phí thấp", "Offset with low cost"],
        ["Giữ nguyên bảng để dễ so", "Keep it passing for convenience"],
        [
          "Ghi không thỏa điều kiện, kiểm biến thể tránh dừng cửa",
          "Record the constraint failure and explore a no-closure variant",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Điểm tốt khác không thay điều kiện cấm.",
          "Other strengths cannot override a hard constraint.",
        ],
        [
          "Ghi phù hợp khi chưa phù hợp làm sai lựa chọn.",
          "Misrating the constraint distorts evaluation.",
        ],
        [
          "Có thể tìm cách thực hiện khác vẫn giữ cửa hoạt động.",
          "A variant might preserve operations.",
        ],
      ],
    },
    {
      id: "exam-3-b05",
      lesson: "thinking-08",
      prompt: [
        "Một nhà cung cấp chưa gửi giá bảo trì. Có nên ghi 0 đồng để tính dễ?",
        "A vendor has not quoted maintenance. Should you enter zero to simplify the case?",
      ],
      options: [
        [
          "Ghi chưa biết, yêu cầu báo giá và tính hai kịch bản",
          "Mark unknown, request a quote, and compare scenarios",
        ],
        ["Chắc chắn 0 đồng", "Assume zero"],
        [
          "Bỏ mọi chi phí duy trì ở các phương án",
          "Exclude all operating costs",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Giữ rõ sự không chắc chắn và ảnh hưởng quyết định.",
          "It keeps the uncertainty and decision effect visible.",
        ],
        [
          "Chưa có dữ liệu xác nhận miễn phí.",
          "No evidence establishes zero cost.",
        ],
        [
          "Bỏ chi phí sẽ làm lợi ích ước tính sai.",
          "Omission biases the value comparison.",
        ],
      ],
    },
    {
      id: "exam-3-b06",
      lesson: "thinking-09",
      prompt: [
        "Trước thử có 9/40 kiện trễ giờ chiều, sau thử có 3/40 ca trưa. Bước nào củng cố kết luận?",
        "Before trial, 9/40 were late in an afternoon shift; after, 3/40 in a midday shift. What strengthens the conclusion?",
      ],
      options: [
        ["Loại dữ liệu ban đầu khỏi báo cáo", "Remove baseline data"],
        [
          "Gọi tên giải pháp là nguyên nhân duy nhất",
          "Declare the label the sole cause",
        ],
        [
          "Lặp mẫu ca chiều tương đương và ghi lượng kiện, giờ xe",
          "Repeat comparable afternoon samples and record load and truck timing",
        ],
      ],
      answer: 2,
      explanations: [
        ["Mất căn cứ so sánh.", "The basis for comparison is lost."],
        [
          "Điều kiện mẫu khác có thể giải thích khác biệt.",
          "Different conditions can also explain the result.",
        ],
        [
          "Giảm lệch mẫu và giúp kiểm nguyên nhân cạnh tranh.",
          "This reduces sampling mismatch and examines alternative causes.",
        ],
      ],
    },
  ],
];
