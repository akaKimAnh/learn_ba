import type { Item } from "./level-zero-exam";

export const productExamForms: Item[][] = [
  [
    {
      id: "exam-10-a01",
      lesson: "ux-01",
      prompt: [
        "Tiệm hoa muốn thêm nút nhắc. Khách đã nhận nhắc nhưng không biết địa điểm. Mô tả vấn đề nào sát bằng chứng?",
        "A florist proposes another reminder, but customers already get reminders and cannot find pickup. Which problem best fits the evidence?",
      ],
      options: [
        ["Thiếu một nút.", "Missing a button."],
        [
          "Khách cần biết nơi lấy khi đã có tin.",
          "Customers need pickup location after notification.",
        ],
        ["Khách ghét điện thoại.", "Customers dislike phones."],
      ],
      answer: 1,
      explanations: [
        ["Đó là đề xuất.", "This prescribes a solution."],
        ["Nêu việc cần làm và trở ngại.", "Names the task and barrier."],
        ["Chưa có bằng chứng.", "Unsupported interpretation."],
      ],
    },
    {
      id: "exam-10-a02",
      lesson: "ux-03",
      prompt: [
        "Hai người hỏi giờ trả phòng, một người đi thẳng. Bản đồ cảm nhận nên ghi gì về lo lắng?",
        "Two guests ask checkout hours while another goes straight to the desk. What should the empathy map say about anxiety?",
      ],
      options: [
        ["Tất cả lo lắng.", "Everyone is worried."],
        [
          "Người không hỏi chắc rất vui.",
          "The quiet guest is certainly happy.",
        ],
        [
          "Chưa rõ cảm xúc, giữ hành vi quan sát được.",
          "Emotions are unknown; retain observed behavior.",
        ],
      ],
      answer: 2,
      explanations: [
        ["Suy quá dữ liệu.", "Overgeneralizes."],
        ["Im lặng không cho biết cảm xúc.", "Silence does not establish mood."],
        ["Giữ đúng mức bằng chứng.", "Matches evidence strength."],
      ],
    },
    {
      id: "exam-10-a03",
      lesson: "ux-05",
      prompt: [
        "Khách có mã bàn nhưng địa chỉ nhà hàng khó tìm. Điều gì phù hợp để kiểm tên mục?",
        "Customers have a table code but cannot find the address. How can you test the navigation labels?",
      ],
      options: [
        [
          "Giao nhiệm vụ tìm địa chỉ qua một cây tên mục.",
          "Ask participants to find the address in a text hierarchy.",
        ],
        ["Chỉ hỏi thích ảnh nào.", "Ask only about photo preferences."],
        ["Làm cơ sở dữ liệu trước.", "Build the database first."],
      ],
      answer: 0,
      explanations: [
        ["Kiểm đường tìm qua tên và nhóm.", "Tests labels and grouping."],
        ["Không kiểm tìm kiếm.", "Does not test findability."],
        [
          "Không giải quyết cấu trúc nội dung.",
          "Does not test information structure.",
        ],
      ],
    },
    {
      id: "exam-10-a04",
      lesson: "ux-06",
      prompt: [
        "Thử giấy danh sách đợi, lỗi mã chỉ có nền đỏ. Chỉnh gì trước khi thử lại?",
        "In a paper waitlist prototype the error is shown only in red. What should you revise?",
      ],
      options: [
        ["Đổ nền đậm hơn.", "Darken the red."],
        [
          "Thêm lời báo và cho sửa mã tại chỗ.",
          "Add text and a correction path.",
        ],
        ["Xóa trường nhập.", "Remove the field."],
      ],
      answer: 1,
      explanations: [
        ["Vẫn chưa biết phải làm gì.", "Recovery is still unclear."],
        ["Có thông tin và hành động.", "Adds feedback and recovery."],
        ["Mất đường phục hồi.", "Removes the correction route."],
      ],
    },
    {
      id: "exam-10-a05",
      lesson: "ux-08",
      prompt: [
        "Bảng kết quả dùng chuột được nhưng khi Tab qua nút không có dấu. Cần kiểm gì?",
        "Results work with a mouse, but Tab has no visible indicator. Which check is most relevant?",
      ],
      options: [
        ["So số lượt tải trang.", "Check page-view counts."],
        ["Chụp nền trắng.", "Capture the white background."],
        [
          "Thử thứ tự bàn phím và dấu tập trung trên bản chạy.",
          "Test keyboard order and visible focus on the running build.",
        ],
      ],
      answer: 2,
      explanations: [
        ["Không đo tương tác.", "It does not test interaction."],
        ["Ảnh không kiểm hành vi.", "A screenshot does not test behavior."],
        ["Đúng cách tương tác bị vướng.", "Covers the affected interaction."],
      ],
    },
    {
      id: "exam-10-a06",
      lesson: "ux-09",
      prompt: [
        "Khách tìm đúng cửa tăng, nhưng bỏ sót phiếu nhận cũng tăng. Khi nào mở rộng?",
        "Correct entrance choice improves but missed claim checks increase. When should expansion proceed?",
      ],
      options: [
        [
          "Sau khi rà và giữ được giới hạn bỏ sót phiếu đã chốt.",
          "After investigating and meeting the agreed claim-check guardrail.",
        ],
        ["Ngay khi một chỉ số tốt lên.", "As soon as one metric improves."],
        [
          "Khi gửi đủ số tin đặt trước.",
          "Once the planned number of messages is sent.",
        ],
      ],
      answer: 0,
      explanations: [
        ["Giữ điều kiện của cả hai mục tiêu.", "Preserves both conditions."],
        ["Bỏ tác động phụ.", "Ignores the side effect."],
        ["Số tin là hoạt động.", "Message count is rollout activity."],
      ],
    },
  ],
  [
    {
      id: "exam-10-b01",
      lesson: "ux-02",
      prompt: [
        "Muốn quan sát người lần đầu dùng tủ lấy đồ. Chọn người tham gia nào?",
        "You want to observe first-time users of a pickup locker. Who should participate?",
      ],
      options: [
        [
          "Người phù hợp bối cảnh, chưa dùng tủ đó và đồng ý tham gia.",
          "Relevant first-time users who consent.",
        ],
        ["Nhân viên đã tập kịch bản.", "Staff who rehearsed the task."],
        ["Người được chỉ đường trước.", "Users given directions in advance."],
      ],
      answer: 0,
      explanations: [
        [
          "Khớp câu hỏi và cách lấy bằng chứng.",
          "Fits the question and obtains evidence.",
        ],
        ["Đã biết đường làm.", "Prior knowledge changes behavior."],
        ["Gợi ý làm lệch kết quả.", "The cue biases results."],
      ],
    },
    {
      id: "exam-10-b02",
      lesson: "ux-04",
      prompt: [
        "Ứng dụng giao hoa xem nhanh nhưng người nhận lạc ở sảnh. Bản đồ cần bổ sung gì?",
        "Delivery status is easy to check but recipients get lost in the lobby. What should the map add?",
      ],
      options: [
        ["Thêm độ phân giải logo.", "Add a sharper logo."],
        [
          "Chặng đi từ thông báo tới sảnh và quầy với điểm khó quan sát được.",
          "Map the notification-to-lobby-to-desk stage and observed friction.",
        ],
        ["Xóa bước gặp nhân viên.", "Remove the staff interaction."],
      ],
      answer: 1,
      explanations: [
        ["Không giải thích đi nhầm.", "Does not explain wayfinding friction."],
        [
          "Có điểm chạm số và vật lý.",
          "Includes digital and physical touchpoints.",
        ],
        ["Bỏ nơi khách cần hỗ trợ.", "Hides a support touchpoint."],
      ],
    },
    {
      id: "exam-10-b03",
      lesson: "ux-05",
      prompt: [
        "Quầy trả sách đóng trước giờ. Luồng tìm sách cần nhánh nào?",
        "The library returns counter has closed. Which branch belongs in the flow?",
      ],
      options: [
        ["Luôn báo đang mở.", "Always report Open."],
        ["Kết thúc mà không nói nữa.", "End without feedback."],
        [
          "Hiện hộp trả thay thế hoặc cách liên hệ theo quy định.",
          "Give the approved drop-box alternative or contact path.",
        ],
      ],
      answer: 2,
      explanations: [
        ["Sai trạng thái.", "Displays false state."],
        ["Người dùng bị kẹt.", "Leaves users stranded."],
        [
          "Giữ được bước tiếp theo có thật.",
          "Provides an authorized next action.",
        ],
      ],
    },
    {
      id: "exam-10-b04",
      lesson: "ux-07",
      prompt: [
        "Nút trên mẫu Figma dẫn tới kết quả đơn được cài sẵn. Bằng chứng nào thu được?",
        "A Figma button opens a scripted order result. What can be established?",
      ],
      options: [
        [
          "Cách người thử đọc và đi tiếp trong trạng thái mẫu.",
          "How participants interpret and navigate the simulated state.",
        ],
        ["Hệ thống lưu đúng đơn trong kho.", "Correct warehouse persistence."],
        [
          "Tải đúng cho một nghìn người.",
          "Performance under a thousand users.",
        ],
      ],
      answer: 0,
      explanations: [
        ["Đúng phạm vi mẫu.", "Within prototype scope."],
        ["Mẫu chưa nối kho.", "It does not establish storage behavior."],
        ["Không thử tải.", "No load was exercised."],
      ],
    },
    {
      id: "exam-10-b05",
      lesson: "ux-09",
      prompt: [
        "Báo cáo có 18 khách tìm đúng trên 24 lượt đủ điều kiện, sáu lượt hỏi nhân viên. Mẫu số là bao nhiêu?",
        "Eighteen of 24 eligible visitors find pickup; six need help. What is the denominator?",
      ],
      options: [
        ["18.", "Eighteen."],
        ["24.", "Twenty-four."],
        ["6.", "Six."],
      ],
      answer: 1,
      explanations: [
        ["Đây là số tự làm được.", "This is the success count."],
        ["Bao gồm cả lượt cần hỗ trợ.", "Includes all eligible visits."],
        ["Chỉ là nhóm cần giúp.", "This is only the assisted group."],
      ],
    },
    {
      id: "exam-10-b06",
      lesson: "ux-10",
      prompt: [
        "Hai đợt thử khác giờ và nhóm khách, kết quả tốt hơn nhưng chưa rõ lý do. Bước tiếp?",
        "Trial conditions and visitor groups differ. Results improved, but the reason is unclear. What next?",
      ],
      options: [
        [
          "Khẳng định thay đổi gây cải thiện.",
          "Confirm the change caused the gain.",
        ],
        ["Bỏ dữ liệu cũ.", "Discard the earlier data."],
        [
          "Ghi giới hạn rồi thử với điều kiện tương đương.",
          "Record limits and retest a comparable cohort.",
        ],
      ],
      answer: 2,
      explanations: [
        ["Không tách được ảnh hưởng bối cảnh.", "Context is confounded."],
        ["Mất dấu vết để so.", "Removes review evidence."],
        ["Giảm bất định còn lại.", "Addresses the unresolved comparison."],
      ],
    },
  ],
];
