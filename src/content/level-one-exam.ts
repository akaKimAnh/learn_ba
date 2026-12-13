import type { Item } from "./level-zero-exam";

export const foundationExamForms: Item[][] = [
  [
    {
      id: "exam-1-a01",
      lesson: "ba-01",
      prompt: [
        "Chủ tiệm hoa đề xuất nhắc bằng chuông. Lời mô tả nào để ngỏ giải pháp?",
        "A florist proposes a bell reminder. Which statement leaves the solution open?",
      ],
      options: [
        ["Mua chuông cho bàn đóng gói", "Buy a bell for the packing station"],
        [
          "Nhân viên đóng gói cần thấy đơn sắp trễ để kịp giao",
          "Packers need to spot at-risk orders before dispatch",
        ],
        ["Phát chuông lớn lúc 16 giờ", "Ring a loud bell at 4 p.m."],
      ],
      answer: 1,
      explanations: [
        ["Đó là một phương án.", "That is an option."],
        [
          "Nêu ai cần gì và kết quả muốn đạt.",
          "It names the people and desired outcome.",
        ],
        [
          "Chốt cách làm trước khi xem nguyên nhân trễ.",
          "It prescribes action before investigating delays.",
        ],
      ],
    },
    {
      id: "exam-1-a02",
      lesson: "ba-02",
      prompt: [
        "Biên bản ghi Linh đề nghị hủy được sau 18 giờ, Hương sẽ cân nhắc. Dòng ghi nào đúng?",
        "Linh proposes cancellation after 6 p.m. Hương will consider it. Which note is accurate?",
      ],
      options: [
        ["Đã duyệt hủy sau 18 giờ", "Cancellation after 6 p.m. is approved"],
        [
          "Chưa duyệt; Hương xem ảnh hưởng tới ca tối rồi chốt",
          "Open; Hương will assess the evening shift and decide",
        ],
        ["Lập trình mới vào ngày mai", "Implementation begins tomorrow"],
      ],
      answer: 1,
      explanations: [
        ["Nói sai trạng thái.", "This misstates the status."],
        [
          "Giữ đề xuất và quyết định tách nhau.",
          "This distinguishes proposal and decision.",
        ],
        ["Không có quyết định bàn giao.", "Delivery was not agreed."],
      ],
    },
    {
      id: "exam-1-a03",
      lesson: "ba-04",
      prompt: [
        "Nhóm Scrum chỉ kịp một trong hai cải tiến. BA đem số liệu và đề xuất. Ai chịu trách nhiệm chốt thứ tự Product Backlog?",
        "The Scrum Team can fit one of two changes. The BA presents evidence. Who is accountable for Product Backlog order?",
      ],
      options: [
        ["Project Manager mặc định", "The Project Manager by default"],
        ["Người thiết kế giao diện", "The UI designer"],
        ["Product Owner", "The Product Owner"],
      ],
      answer: 2,
      explanations: [
        [
          "Đây không phải trách nhiệm mặc định của PM theo Scrum.",
          "Scrum does not assign this accountability to a PM.",
        ],
        [
          "Thiết kế có thể góp ý về trải nghiệm.",
          "Design can contribute experience evidence.",
        ],
        [
          "PO chịu trách nhiệm quản lý Product Backlog hiệu quả.",
          "The PO is accountable for effective Product Backlog management.",
        ],
      ],
    },
    {
      id: "exam-1-a04",
      lesson: "ba-05",
      prompt: [
        "Đổi chỗ nhận đồ sang bàn B giờ tối. Ai dễ bị bỏ sót nếu chỉ mời quản lý và ca sáng?",
        "Pickup moves to table B in the evening. Who is easily missed if only management and day staff attend?",
      ],
      options: [
        [
          "Ca tối và khách đã nhận hướng dẫn tới bàn A",
          "Evening staff and guests already directed to table A",
        ],
        ["Chỉ người đặt tên phòng họp", "Only the organizer"],
        [
          "Người chưa từng có đơn và không liên quan",
          "People unrelated to orders",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Họ trực tiếp thực hiện hoặc chịu tác động.",
          "They perform the work or experience the change.",
        ],
        [
          "Việc đặt phòng không liên quan ảnh hưởng.",
          "Room booking does not establish impact.",
        ],
        [
          "Không có mối liên hệ trong tình huống này.",
          "The scenario establishes no connection.",
        ],
      ],
    },
    {
      id: "exam-1-a05",
      lesson: "ba-06",
      prompt: [
        "Số lần hỏi lại giảm từ 8 xuống 4 nhưng lượng đơn giảm một nửa. Nên trình bày thế nào?",
        "Clarification counts fell from 8 to 4 while order volume halved. How should you report it?",
      ],
      options: [
        [
          "Hiệu quả tăng đúng 50%",
          "The solution improved performance by exactly 50%",
        ],
        [
          "Phải so tỷ lệ trên tổng đơn và điều kiện lấy mẫu",
          "Compare rates over total orders under comparable conditions",
        ],
        ["Bỏ mốc trước khi thử", "Discard the baseline"],
      ],
      answer: 1,
      explanations: [
        [
          "Số đếm giảm chưa chứng minh tỷ lệ giảm.",
          "Counts can fall without a rate improvement.",
        ],
        [
          "Có mẫu số giúp giải thích thay đổi số lượng.",
          "The denominator helps explain the volume effect.",
        ],
        ["Cần mốc để đối chiếu.", "You need a starting measurement."],
      ],
    },
    {
      id: "exam-1-a06",
      lesson: "ba-09",
      prompt: [
        "Để minh họa v2 trong nhóm học bên ngoài, điều gì vừa đủ?",
        "What is sufficient when teaching v2 in an external study group?",
      ],
      options: [
        ["Gửi file xuất toàn bộ đơn", "Share the full order export"],
        [
          "Chụp ảnh có số điện thoại, tô đậm phiên bản",
          "Share a photo with the phone number and highlight revision",
        ],
        [
          "Tạo phiếu giả có mã đơn và phiên bản",
          "Make a synthetic ticket with an order code and revision",
        ],
      ],
      answer: 2,
      explanations: [
        ["Vượt mục đích minh họa.", "This exceeds the learning purpose."],
        [
          "Vẫn lộ thông tin định danh.",
          "It still reveals personal information.",
        ],
        [
          "Giữ đủ cấu trúc cần học.",
          "It retains the structure needed for the exercise.",
        ],
      ],
    },
  ],
  [
    {
      id: "exam-1-b01",
      lesson: "ba-01",
      prompt: [
        "Chủ kho muốn thay máy quét. Báo cáo cho biết 9/40 kiện phải dò vì hai tên hàng. Câu đầu của BA nên là gì?",
        "A warehouse wants new scanners. Nine of forty parcels required lookups because items had two names. What should the BA ask first?",
      ],
      options: [
        [
          "Việc dò lại mất bao lâu và xảy ra ở bước nào?",
          "How long do the lookups take and at which step?",
        ],
        ["Mua màu nào đẹp hơn?", "Which scanner color is prettier?"],
        ["Tự kết luận máy quét hỏng", "Assume scanners are broken"],
      ],
      answer: 0,
      explanations: [
        [
          "Làm rõ tác động và nơi phát sinh.",
          "This clarifies impact and its location.",
        ],
        ["Chưa có căn cứ cần mua máy.", "There is no purchase case yet."],
        [
          "Dữ kiện chưa chứng minh lỗi thiết bị.",
          "The evidence does not establish hardware failure.",
        ],
      ],
    },
    {
      id: "exam-1-b02",
      lesson: "ba-03",
      prompt: [
        "Một quy tắc mới yêu cầu ca trưởng đồng ý trước khi sửa đơn đã pha. Hành vi phần mềm nào kiểm tra được?",
        "A new rule requires shift-lead approval for prepared orders. Which software behavior can be tested?",
      ],
      options: [
        ["Giao diện thật chuyên nghiệp", "The interface looks professional"],
        [
          "Đơn M108 đã pha bị chặn sửa khi thiếu phê duyệt",
          "Editing prepared order M108 is blocked when approval is absent",
        ],
        ["Cứ làm theo ca hôm trước", "Follow yesterday’s practice"],
      ],
      answer: 1,
      explanations: [
        [
          "Không thể xác định kết quả đạt.",
          "This does not establish an observable condition.",
        ],
        [
          "Có trạng thái, điều kiện và kết quả kiểm thử.",
          "It specifies a state, condition and expected result.",
        ],
        [
          "Không rõ phải quan sát điều gì.",
          "There is no exact behavior to verify.",
        ],
      ],
    },
    {
      id: "exam-1-b03",
      lesson: "ba-04",
      prompt: [
        "Hai báo cáo đếm khác nhau vì quầy in lại phiếu. Ai giúp xác minh định nghĩa và cách tính?",
        "Two reports disagree after a ticket reprint. Who can clarify the order definition and calculation?",
      ],
      options: [
        ["Chỉ người duyệt giờ làm", "Only the schedule approver"],
        ["Chỉ người gắn máy in", "Only the printer installer"],
        ["BA và người phân tích dữ liệu", "The BA and data analyst"],
      ],
      answer: 2,
      explanations: [
        [
          "Lịch nhân sự không xác định cách đếm.",
          "Scheduling does not explain the aggregation.",
        ],
        [
          "In lại là sự kiện; cách báo cáo đếm nó cần xác minh.",
          "A reprint is an event; the reporting rule needs checking.",
        ],
        [
          "BA làm rõ định nghĩa, người dữ liệu đối chiếu cách tính.",
          "The BA confirms the business definition while the analyst checks the calculation.",
        ],
      ],
    },
    {
      id: "exam-1-b04",
      lesson: "ba-07",
      prompt: [
        "Chi nhánh chỉ dùng phiếu giấy và mạng chập chờn. Khi xem xét màn hình tự đổi bản sửa, điều gì cần ghi thuộc bối cảnh?",
        "A branch works on paper and has intermittent connectivity. Which information belongs to context?",
      ],
      options: [
        [
          "Thiết bị giấy/màn hình và độ ổn định mạng của chi nhánh",
          "The branch’s devices, paper workflow and connectivity",
        ],
        [
          "Tỷ lệ pha lại dự kiến sau thử",
          "The predicted remake rate after the pilot",
        ],
        ["Bản cập nhật màn hình dự kiến", "The proposed screen update"],
      ],
      answer: 0,
      explanations: [
        [
          "Đây là điều kiện ảnh hưởng lựa chọn phương án.",
          "These conditions shape solution options.",
        ],
        ["Đây là kết quả dự kiến.", "That describes an expected outcome."],
        ["Đây là một phương án.", "That is a solution option."],
      ],
    },
    {
      id: "exam-1-b05",
      lesson: "ba-08",
      prompt: [
        "Y04 thêm giờ cập nhật sau khi duyệt. Việc nào giữ được liên hệ từ yêu cầu tới triển khai?",
        "Y04 adds an edit timestamp following approval. What preserves traceability?",
      ],
      options: [
        [
          "Đổi tên Y04 và bỏ ghi chú cũ",
          "Rename Y04 and discard earlier notes",
        ],
        [
          "Ghi bản sửa, người duyệt và ca kiểm tra cần chạy lại",
          "Record the revision, approver and affected test cases",
        ],
        [
          "Chỉ báo trong nhóm chat rồi quên cập nhật tài liệu",
          "Mention it in chat without updating records",
        ],
      ],
      answer: 1,
      explanations: [
        ["Mất đường nối qua các bản.", "This breaks links across revisions."],
        [
          "Giữ dấu vết để xem lý do, quyết định và kiểm thử.",
          "This maintains links to the decision and test.",
        ],
        [
          "Nhóm sau khó tìm căn cứ đáng tin.",
          "Later readers cannot find a reliable record.",
        ],
      ],
    },
    {
      id: "exam-1-b06",
      lesson: "ba-09",
      prompt: [
        "Nhà cung cấp nhờ bạn cho điểm cao và đề nghị quà riêng. Cần làm gì trước khi tiếp tục đánh giá?",
        "A supplier asks for a higher score and offers you a private gift. What should happen before evaluation continues?",
      ],
      options: [
        ["Nhận trước rồi giữ điểm cũ", "Accept it and keep the score"],
        [
          "Ghi điểm cao để dự án dễ duyệt",
          "Raise the score to make approval easier",
        ],
        [
          "Báo người phụ trách và theo quy trình xử lý xung đột",
          "Disclose it and follow the conflict process",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Nhận có thể ảnh hưởng tính độc lập.",
          "Acceptance may affect independence.",
        ],
        [
          "Điểm phải theo tiêu chí và bằng chứng.",
          "Scores need criteria and evidence.",
        ],
        [
          "Xử lý minh bạch trước khi ra quyết định.",
          "Manage the conflict before decisions are made.",
        ],
      ],
    },
  ],
];
