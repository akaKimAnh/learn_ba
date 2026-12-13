import type { Item } from "./level-zero-exam";

export const requirementsExamForms: Item[][] = [
  [
    {
      id: "exam-5-a01",
      lesson: "requirements-01",
      prompt: [
        "Quán cơm đề nghị làm máy đặt món vì khách phải chờ mới biết bếp còn món. Dòng nào là yêu cầu kinh doanh?",
        "A restaurant requests ordering kiosks because customers wait to learn what is available. Which is a business requirement?",
      ],
      options: [
        ["Lắp hai máy tại quầy.", "Install two counter kiosks."],
        [
          "Trong tháng thử, giảm lượt hủy vì hết món từ 12 xuống 4 trên 100 đơn.",
          "Reduce cancellations due to sold-out dishes from 12 to 4 per 100 orders in the pilot month.",
        ],
        ["Dùng nút màu cam.", "Use orange buttons."],
      ],
      answer: 1,
      explanations: [
        ["Đây là một cách triển khai.", "This proposes an implementation."],
        ["Có giá trị và cách đếm.", "States an outcome and measure."],
        ["Đây là ý định trình bày.", "This is a design preference."],
      ],
    },
    {
      id: "exam-5-a02",
      lesson: "requirements-02",
      prompt: [
        "Ở ga xe khách, người mua nhập mã chuyến và thấy điểm đón. Đề nghị nào là chất lượng?",
        "A coach traveler enters a booking code and sees the boarding stop. Which is a quality requirement?",
      ],
      options: [
        ["Hiện điểm đón.", "Show the boarding stop."],
        ["Báo khi mã không tồn tại.", "Report unknown codes."],
        [
          "Với bốn quầy chạy cùng lúc, ít nhất 98/100 lần tra cho kết quả trong ba giây.",
          "With four counters active, at least 98 of 100 searches return within three seconds.",
        ],
      ],
      answer: 2,
      explanations: [
        ["Đây là hành vi.", "This states behavior."],
        ["Đây là đường thay thế.", "This states an error behavior."],
        ["Có ngưỡng và tải.", "States threshold and workload."],
      ],
    },
    {
      id: "exam-5-a03",
      lesson: "requirements-03",
      prompt: [
        "Rạp dự kiến máy in dự phòng sẽ dùng được, chưa cắm thử. BA làm gì?",
        "A cinema expects its backup printer to work, but has not tried it. What should the BA do?",
      ],
      options: [
        [
          "Ghi giả định, nhờ trưởng ca in thử trước khi bán vé và chuẩn bị phiếu tay nếu lỗi.",
          "Record the assumption, assign a pre-sale print check and prepare a paper fallback.",
        ],
        ["Báo đã xác minh.", "Report it as confirmed."],
        ["Dùng làm quy tắc giá vé.", "Make it a pricing rule."],
      ],
      answer: 0,
      explanations: [
        [
          "Có chủ, cách kiểm và ứng phó.",
          "Includes ownership, verification and contingency.",
        ],
        ["Chưa có bằng chứng.", "There is no evidence yet."],
        ["Không mô tả điều chỉnh giá.", "It does not govern pricing."],
      ],
    },
    {
      id: "exam-5-a04",
      lesson: "requirements-04",
      prompt: [
        "Kho viết “khóa sửa sau khi giao” và “cho sửa địa chỉ sau khi giao”. Cặp này đang thiếu điều gì?",
        "A warehouse says “lock changes after delivery” and “allow address edits after delivery.” What does the pair lack?",
      ],
      options: [
        ["Mốc hiện báo cáo tài chính.", "A finance widget schedule."],
        [
          "Tính nhất quán về quyền sửa sau giao.",
          "Consistency on post-delivery edit permission.",
        ],
        ["Thêm tính từ cho cụ thể.", "More adjectives."],
      ],
      answer: 1,
      explanations: [
        ["Không liên quan quyền sửa.", "Does not resolve editing authority."],
        [
          "Cần làm rõ trường nào, vai nào và lúc nào.",
          "Clarify which fields, roles and conditions apply.",
        ],
        [
          "Thêm chữ không giải mâu thuẫn.",
          "Wording alone does not settle policy.",
        ],
      ],
    },
    {
      id: "exam-5-a05",
      lesson: "requirements-05",
      prompt: [
        "Thư viện thêm đánh dấu sao để giảm trả sách nhầm quầy, rồi hỏi người dùng thấy biểu tượng rõ chưa. Tiếp theo nên làm gì?",
        "A library adds star icons to reduce wrong-counter returns and asks if the icon is clear. What next?",
      ],
      options: [
        ["Chọn sao lớn hơn ngay.", "Immediately enlarge the star."],
        ["Tính số ngôi sao được hiển thị.", "Count visible stars."],
        [
          "Cho người dùng làm thử trả một sách ở hai quầy và xem họ chọn quầy nào.",
          "Rehearse a return with two counters and observe which one people choose.",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Chưa biết vì sao chọn sai.",
          "The cause of wrong choice is unverified.",
        ],
        [
          "Số hiện biểu tượng không đo đúng quầy.",
          "Icon counts do not measure routing.",
        ],
        [
          "Diễn thử kiểm tác động vào việc cần làm.",
          "Rehearsal tests the intended behavior.",
        ],
      ],
    },
    {
      id: "exam-5-a06",
      lesson: "requirements-06",
      prompt: [
        "Cửa hàng sửa đồ có thể gửi thông báo qua điện thoại trong một tuần, nhưng gọi thủ công tốn nửa giờ mỗi ca. Nhãn nào phù hợp cho gửi tự động nếu rất hữu ích nhưng đợt này vẫn chạy được?",
        "A repair shop can call for one week at a cost of thirty minutes per shift. Automated notices matter, but the trial can run manually. Which label fits?",
      ],
      options: [
        ["Should Have.", "Should Have."],
        ["Must Have.", "Must Have."],
        ["Tự động xóa khỏi danh sách.", "Automatically delete it."],
      ],
      answer: 0,
      explanations: [
        ["Quan trọng, có đường tạm.", "Important with a viable fallback."],
        ["Đợt này vẫn chạy được.", "The release remains viable."],
        ["Nhu cầu vẫn cần lưu.", "The need is still relevant."],
      ],
    },
    {
      id: "exam-5-a07",
      lesson: "requirements-08",
      prompt: [
        "Khách sạn muốn ghi phòng có vật nuôi sau khi đã duyệt thử cho phòng thường. Lựa chọn đầu tiên là gì?",
        "A hotel wants pet-friendly inventory after approving a standard-room trial. What first?",
      ],
      options: [
        ["Sửa bảng phòng trực tiếp.", "Modify room records immediately."],
        [
          "Ghi đề nghị và xem ảnh hưởng tới hạng phòng, phí, nhân viên dọn và bài thử.",
          "Log the change and review room types, fees, housekeeping and tests.",
        ],
        ["Tự duyệt vì chỉ thêm một ô.", "Approve it because it is one field."],
      ],
      answer: 1,
      explanations: [
        [
          "Có quy tắc và tác động cần hiểu.",
          "Policy and downstream effects need assessment.",
        ],
        [
          "Đánh giá cả hệ thống và công việc.",
          "Looks at system and operational impacts.",
        ],
        [
          "Một ô có thể kéo theo nhiều thay đổi.",
          "One field can have broad effects.",
        ],
      ],
    },
    {
      id: "exam-5-a08",
      lesson: "requirements-09",
      prompt: [
        "Khi trả tiền phòng, thao tác gửi lại sau hết thời gian chờ. Điều gì phải kiểm?",
        "A hotel payment is retried after a timeout. What should be checked?",
      ],
      options: [
        [
          "Tăng số tiền phòng mỗi lần bấm.",
          "Increase room charges on every click.",
        ],
        ["Màu của nút.", "Button color."],
        [
          "Tra lại kết quả lần đầu và giữ một lần ghi nhận cho khoản phải trả đó.",
          "Reconcile the first attempt and retain one recorded payment for the obligation.",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Lượt gửi lại không tạo thêm nghĩa vụ.",
          "A retry does not create a new obligation.",
        ],
        [
          "Màu không kiểm tình trạng giao dịch.",
          "Color does not establish transaction state.",
        ],
        [
          "Giảm ghi nhận trùng và bảo toàn kết quả.",
          "Avoids duplicate records and preserves state.",
        ],
      ],
    },
  ],
  [
    {
      id: "exam-5-b01",
      lesson: "requirements-01",
      prompt: [
        "Hệ thống đặt bàn phải cho lễ tân biết bàn nào đã trả cọc và khách còn phải trả bao nhiêu. Đây gần nhất là loại nào?",
        "Reception needs to know which tables have deposits and the remaining balance. Which requirement type is this closest to?",
      ],
      options: [
        ["Nhu cầu của bên liên quan.", "Stakeholder requirement."],
        ["Kế hoạch chuyển dữ liệu tạm.", "Temporary conversion work."],
        ["Bố cục chi tiết giao diện.", "A detailed interface design."],
      ],
      answer: 0,
      explanations: [
        [
          "Mô tả thông tin một vai cần làm việc.",
          "Describes information needed by a role.",
        ],
        ["Còn dùng hằng ngày.", "The need continues after rollout."],
        ["Chưa chọn cách hiện.", "No presentation is specified."],
      ],
    },
    {
      id: "exam-5-b02",
      lesson: "requirements-03",
      prompt: [
        "Nhóm rạp không thể kiểm luồng tại cửa soát nếu nhà in chưa gửi lô vé mẫu. Nên ghi gì?",
        "A cinema gate test cannot run until a printer sends sample tickets. What should be recorded?",
      ],
      options: [
        ["Thêm quy tắc giảm giá.", "Add a discount rule."],
        [
          "Ghi phụ thuộc, bên giao, hạn nhận và phương án khi trễ.",
          "Record the dependency, provider, deadline and contingency.",
        ],
        ["Cam kết đã đạt kiểm cửa.", "Commit that gate checks passed."],
      ],
      answer: 1,
      explanations: [
        ["Không làm mẫu vé xuất hiện.", "Does not supply test tickets."],
        [
          "Tạo điều kiện theo dõi phần bị chặn.",
          "Makes the blocker trackable.",
        ],
        ["Chưa chạy được bài kiểm.", "The test has not been run."],
      ],
    },
    {
      id: "exam-5-b03",
      lesson: "requirements-04",
      prompt: [
        "Một yêu cầu nói “mã đã hết hạn không dùng được”. Thiếu gì để QA lập ca đúng 12h00?",
        "A requirement says “expired codes cannot be used.” What does QA need to test exactly 12:00?",
      ],
      options: [
        ["Tên người bán mã.", "The code seller’s name."],
        ["Số khách thích thiết kế.", "How many customers like the design."],
        [
          "Giờ hệ thống dùng, đúng 12h là còn hạn hay hết và lời báo mong đợi.",
          "The authoritative clock, inclusive/exclusive equality and expected message.",
        ],
      ],
      answer: 2,
      explanations: [
        ["Không làm rõ thời điểm.", "Does not define timing."],
        [
          "Sở thích không xác định mốc.",
          "Preferences cannot define the boundary.",
        ],
        ["Làm rõ điều kiện và đầu ra.", "Defines the condition and outcome."],
      ],
    },
    {
      id: "exam-5-b04",
      lesson: "requirements-05",
      prompt: [
        "Tiệm bánh có nút báo “đang xử lý” hiện đúng như mô tả, nhưng nhân viên vẫn không biết bánh đang ở kệ nào. Cần xem việc gì?",
        "A status badge displays as specified but staff still do not know where the cake is. What should you review?",
      ],
      options: [
        [
          "Đối chiếu nhu cầu tìm kệ và thử cho hiện vị trí trong một lượt giao mẫu.",
          "Review the shelf-finding need and rehearse showing a shelf location.",
        ],
        ["Đổi từ “đang xử lý” thành chữ in hoa.", "Capitalize “in progress.”"],
        [
          "Tính đã đạt vì giao diện khớp.",
          "Mark the need satisfied because the UI matches.",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Kiểm phần còn thiếu với nghiệp vụ.",
          "Evaluates unmet operational needs.",
        ],
        [
          "Đổi chữ vẫn không tìm kệ được.",
          "Typography will not supply a location.",
        ],
        [
          "Kiểm đúng bản vẽ khác đáp ứng nhu cầu.",
          "Design conformance does not establish fitness.",
        ],
      ],
    },
    {
      id: "exam-5-b05",
      lesson: "requirements-06",
      prompt: [
        "Đợt thử kho bắt buộc giao đúng cửa. Đổi màu phần thống kê có ích nhưng không ảnh hưởng việc giao. Nếu còn thời gian có thể làm. Mức nào?",
        "The warehouse trial requires the correct door. Recoloring analytics is useful but can be dropped. What priority?",
      ],
      options: [
        ["Must Have.", "Must Have."],
        ["Could Have.", "Could Have."],
        ["Bắt buộc cho mọi đợt sau.", "Mandatory in all later releases."],
      ],
      answer: 1,
      explanations: [
        [
          "Không tác động khả năng mở đợt này.",
          "It is not essential to this release.",
        ],
        ["Có ích khi còn khả năng làm.", "Useful if capacity permits."],
        ["Mức sau cần đánh giá riêng.", "Future scope needs separate review."],
      ],
    },
    {
      id: "exam-5-b06",
      lesson: "requirements-07",
      prompt: [
        "Yêu cầu R4 nối ca TC2 về tải. TC2 kiểm 20 người, bản R4 mới yêu cầu 50. Điều gì đúng?",
        "R4 links to load test TC2. TC2 checks 20 users; the new R4 specifies 50. Which statement fits?",
      ],
      options: [
        [
          "Giữ cờ đạt vì vẫn là TC2.",
          "Keep the pass since the test has the same ID.",
        ],
        ["Không cần ghi phiên bản.", "Revision tracking is unnecessary."],
        [
          "Giữ kết quả 20 làm lịch sử, kiểm lại tải 50 với bản mới.",
          "Keep the 20-user result as history and retest at 50 against the new version.",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Mã không làm bằng chứng phù hợp tải mới.",
          "The ID does not establish evidence for new load.",
        ],
        [
          "Phiên bản giúp đọc đúng phạm vi phép kiểm.",
          "Revision identifies the test scope.",
        ],
        [
          "Kết quả mới cần điều kiện mới.",
          "New conditions require new execution.",
        ],
      ],
    },
    {
      id: "exam-5-b07",
      lesson: "requirements-08",
      prompt: [
        "Đổi giờ đóng đơn đã duyệt. Nhóm còn dùng nội dung cũ ở tin nhắn và kịch bản hỗ trợ. Việc gì xử lý xong tác động?",
        "Order cutoff changed and was approved. Notifications and support scripts still have old wording. What resolves the impact?",
      ],
      options: [
        [
          "Cập nhật tin, kịch bản hỗ trợ và các ca trước, đúng và sau mốc; ghi ngày áp dụng.",
          "Update notifications, support scripts and before/at/after tests, with the effective date.",
        ],
        [
          "Chỉ báo lập trình viên chỉnh hằng số.",
          "Tell a developer to change the constant only.",
        ],
        [
          "Để nhóm ca phát hiện khi chạy.",
          "Let operations discover it after launch.",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Cập nhật cả điểm chia sẻ thông tin và bằng chứng.",
          "Updates operational communication and verification.",
        ],
        [
          "Các nơi khác vẫn dùng quy tắc cũ.",
          "Other touchpoints remain stale.",
        ],
        [
          "Khách có thể nhận hai mốc khác nhau.",
          "Customers could see conflicting cutoffs.",
        ],
      ],
    },
    {
      id: "exam-5-b08",
      lesson: "requirements-10",
      prompt: [
        "Chuyển sổ lịch spa, ca tối vẫn nhận điện thoại sau lúc lấy danh sách. Điều kiện nào cần có trước khi mở hệ thống mới?",
        "A spa migrates bookings while evening staff keep taking calls after the snapshot. What is required before launch?",
      ],
      options: [
        ["Chỉ đếm số dòng lúc chụp sổ.", "Count only snapshot rows."],
        [
          "Nhập và đối chiếu cả lịch sau mốc; người trực xác nhận lịch mới nhất và cách quay lại sổ.",
          "Merge and reconcile post-cutoff bookings; staff confirm latest schedules and fallback.",
        ],
        [
          "Xóa lịch mới để giữ đúng tổng ban đầu.",
          "Delete new bookings to preserve the original total.",
        ],
      ],
      answer: 1,
      explanations: [
        [
          "Không bao phủ giao dịch sau mốc.",
          "Misses activity after the snapshot.",
        ],
        [
          "Bảo toàn lịch và xác nhận đã sẵn sàng.",
          "Preserves bookings and confirms readiness.",
        ],
        ["Làm mất giao dịch thật.", "Loses genuine bookings."],
      ],
    },
  ],
];
