import type { Item } from "./level-zero-exam";

export const advancedExamForms: Item[][] = [
  [
    {
      id: "exam-13-a01",
      lesson: "advanced-01",
      prompt: [
        "Hai nhà sách muốn mua máy quét vì đôi lúc giữ nhầm cuốn. Mô tả nào là năng lực?",
        "Two bookshops propose scanners after reserving the wrong copy. Which statement describes a capability?",
      ],
      options: [
        ["Mua hai máy quét", "Purchase two scanners"],
        [
          "Xác lập một lời hẹn theo đúng bản sách giữa hai nơi",
          "Maintain one authoritative commitment per physical copy across both sites",
        ],
        ["Đổi màu phiếu", "Change receipt colors"],
      ],
      answer: 1,
      explanations: [
        ["Đây là lựa chọn công cụ.", "This is a tooling option."],
        [
          "Mô tả việc tổ chức cần làm được.",
          "Describes a repeatable organizational ability.",
        ],
        ["Đây là chi tiết giao diện.", "This is a presentation choice."],
      ],
    },
    {
      id: "exam-13-a02",
      lesson: "advanced-02",
      prompt: [
        "Ban ngân sách có quyền chi nhưng chưa từng làm ca tối. Ai phải có mặt để xác nhận nhu cầu vận hành?",
        "Finance can approve funding but has never worked nights. Who should validate the evening workflow?",
      ],
      options: [
        ["Người thực hiện ca tối", "Staff who work the evening shift"],
        ["Chỉ người duyệt ngân sách", "Only the funding approver"],
        [
          "Nhà cung cấp không tham gia ca",
          "A vendor not involved in operations",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Có bằng chứng trực tiếp về công việc.",
          "Provides firsthand operational evidence.",
        ],
        [
          "Thẩm quyền và bằng chứng là hai việc khác nhau.",
          "Authority and firsthand evidence differ.",
        ],
        [
          "Chưa quan sát điều kiện ca tối.",
          "Lacks exposure to the shift conditions.",
        ],
      ],
    },
    {
      id: "exam-13-a03",
      lesson: "advanced-03",
      prompt: [
        "Cách A trả lời nhanh nhưng cho phép chốt trùng, trái điều bắt buộc. Đưa vào bảng trọng số thế nào?",
        "A responds quickly but permits duplicate commitments, violating a mandatory rule. How should weighting treat A?",
      ],
      options: [
        ["Cho bù bằng điểm phản hồi", "Offset the failure with speed"],
        ["Để A thắng rồi kiểm sau", "Let A win and verify later"],
        [
          "Để riêng và sửa trước khi so điểm",
          "Screen it out until revised and verified",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Ưu điểm không bù được điều kiện bắt buộc.",
          "A preference cannot offset a mandatory failure.",
        ],
        [
          "Điều kiện phá cam kết đang hiện hữu.",
          "The mandatory violation is already known.",
        ],
        [
          "So điểm chỉ cho hướng đủ điều kiện.",
          "Rank options only after screening.",
        ],
      ],
    },
    {
      id: "exam-13-a04",
      lesson: "advanced-05",
      prompt: [
        "Mở hàng chờ mới tốn 30 triệu, lợi ích 6 triệu mỗi tháng và chi phí 1 triệu mỗi tháng. Hoàn vốn đơn giản bao lâu?",
        "A new queue costs 30 million upfront, yields six million monthly and costs one million monthly. What is simple payback?",
      ],
      options: [
        ["6 tháng", "Six months"],
        ["5 tháng", "Five months"],
        ["30 tháng", "Thirty months"],
      ],
      answer: 0,
      explanations: [
        ["30 chia ròng 5 bằng 6.", "30 divided by five is six."],
        ["5 là khoản ròng mỗi tháng.", "Five is monthly net benefit."],
        ["30 là chi ban đầu.", "Thirty is the initial cost."],
      ],
    },
    {
      id: "exam-13-a05",
      lesson: "advanced-07",
      prompt: [
        "Bản Hủy 4 tới trước Giữ 3, hệ thống nguồn đã chốt theo phiên bản. Bản sao nên làm gì?",
        "Cancelled 4 arrives before Held 3 and source revision is authoritative. What should the replica do?",
      ],
      options: [
        ["Ghi Giữ 3 do đến sau", "Write Held 3 because it arrived last"],
        [
          "Giữ Hủy 4 và ghi bản 3 đến trễ",
          "Keep Cancelled 4 and log late revision 3",
        ],
        ["Tạo một lượt mới", "Create another reservation"],
      ],
      answer: 1,
      explanations: [
        [
          "Giờ tới không quyết trạng thái.",
          "Delivery time does not determine authority.",
        ],
        [
          "Đúng căn cứ và giữ dấu.",
          "Retains the authoritative result and evidence.",
        ],
        ["Một mã vẫn là một lượt.", "One ID represents one reservation."],
      ],
    },
    {
      id: "exam-13-a06",
      lesson: "advanced-08",
      prompt: [
        "Ứng dụng có chủ việc rõ nhưng cả hai ca không bố trí người gọi. Nhóm nên thử gì?",
        "The app displays the owner but neither shift assigns a callback clerk. What should be tested?",
      ],
      options: [
        ["Chỉ đổi màu biểu tượng", "Change the icon color alone"],
        ["Tắt thống kê", "Disable metrics"],
        [
          "Phân công người trực và kiểm tỷ lệ gọi đúng hạn",
          "Assign coverage and verify timely callbacks",
        ],
      ],
      answer: 2,
      explanations: [
        ["Chưa giải quyết năng lực xử lý.", "Does not add operating capacity."],
        ["Làm mất bằng chứng.", "Obscures evidence."],
        [
          "Chạm vào giới hạn tổ chức đã quan sát.",
          "Addresses the observed organizational limit.",
        ],
      ],
    },
    {
      id: "exam-13-a07",
      lesson: "advanced-09",
      prompt: [
        "Người mới viết “không dùng bản cũ”. Góp ý nào giúp tự sửa?",
        "A new analyst writes “do not use old records”. Which feedback supports independent correction?",
      ],
      options: [
        [
          "Sửa giúp tất cả, không nói lý do",
          "Rewrite everything without discussion",
        ],
        [
          "Nêu trường phiên bản thiếu, tình huống đến trễ và nhờ người viết diễn giải ca mới",
          "Identify the missing revision field, show a late-event example and ask the author to explain a new case",
        ],
        ["Nói “viết rõ hơn” rồi đóng", "Say “be clearer” and close it"],
      ],
      answer: 1,
      explanations: [
        ["Không tạo cơ hội tự luyện.", "Leaves no independent practice."],
        [
          "Có quan sát, hậu quả và bài tập.",
          "Includes observation, impact and practice.",
        ],
        [
          "Không có tiêu chí hoặc bước rà.",
          "Missing testable action and review.",
        ],
      ],
    },
    {
      id: "exam-13-a08",
      lesson: "advanced-10",
      prompt: [
        "Ca C chưa có người đối soát tối. Có nên chuyển theo lịch đã ghi?",
        "C lacks evening reconciliation coverage. Should it switch on the planned date?",
      ],
      options: [
        [
          "Chỉ mở phạm vi đã đủ điều kiện nếu được duyệt, giữ phần tối ở quy trình cũ",
          "Open only verified scope if approved and keep evening work on the old flow",
        ],
        [
          "Cứ mở mọi giờ rồi đợi phản hồi",
          "Open all hours and wait for feedback",
        ],
        ["Bỏ hẳn việc kiểm quyền", "Skip access checks"],
      ],
      answer: 0,
      explanations: [
        [
          "Phù hợp bằng chứng và giữ đường xử lý.",
          "Matches evidence and maintains fallback.",
        ],
        ["Phơi rủi ro chưa giải quyết.", "Exposes an unresolved risk."],
        [
          "Quyền ca tối là điều kiện thực tế.",
          "Evening access is a practical prerequisite.",
        ],
      ],
    },
  ],
  [
    {
      id: "exam-13-b01",
      lesson: "advanced-02",
      prompt: [
        "Hai bên chưa thống nhất giờ trực. Phương án dự phòng nào làm được?",
        "Two teams cannot agree on night coverage. Which fallback is feasible?",
      ],
      options: [
        ["Tự ký chi phí thuê người chưa có", "Commit to unapproved hires"],
        ["Mở toàn bộ dù không người", "Enable everything with no coverage"],
        [
          "Giữ phạm vi hiện tại, xử lý lúc đã có người và hẹn rà lại",
          "Retain scope, use staffed hours and schedule review",
        ],
      ],
      answer: 2,
      explanations: [
        ["Cần quyết định chi.", "Requires funding approval."],
        ["Không có người đảm nhận.", "There is no operational owner."],
        [
          "Dùng điều kiện đã có và không tắc quyết định.",
          "Can proceed with existing capabilities.",
        ],
      ],
    },
    {
      id: "exam-13-b02",
      lesson: "advanced-04",
      prompt: [
        "Hai nơi lệch trạng thái ba phút, chưa có lời hẹn đôi. Làm gì nếu ngưỡng cảnh báo hai phút?",
        "A record diverges for three minutes with no verified duplicate. With a two-minute warning rule, what happens?",
      ],
      options: [
        [
          "Tạm dừng chốt bản lệch và giao đối soát",
          "Pause confirmations for that copy and reconcile",
        ],
        ["Tính là hẹn đôi đã xảy ra", "Count it as a confirmed duplicate"],
        [
          "Đổi ngưỡng vì chưa bị khách phản ánh",
          "Change the threshold because no reader complained",
        ],
      ],
      answer: 0,
      explanations: [
        ["Phản ứng đúng mức cảnh báo.", "Applies the agreed warning response."],
        ["Còn thiếu bằng chứng.", "Verification is still missing."],
        [
          "Hạ chuẩn sau quan sát làm mất nhất quán.",
          "Changing it after observation undermines the test.",
        ],
      ],
    },
    {
      id: "exam-13-b03",
      lesson: "advanced-05",
      prompt: [
        "Một nhân viên tiết kiệm 10 giờ nhưng dùng số giờ đó hướng dẫn khách. Báo cáo nào phù hợp?",
        "A clerk frees ten hours and uses them to help readers. What should the case report?",
      ],
      options: [
        ["Cắt ngay tiền công 10 giờ", "Claim ten hours of payroll savings"],
        [
          "Báo thời gian giải phóng cho dịch vụ, không ghi đã giảm chi",
          "Report capacity improvement without claiming realized cash",
        ],
        ["Bỏ vì không có giá trị", "Omit it because there is no value"],
      ],
      answer: 1,
      explanations: [
        ["Không có khoản chi đã giảm.", "An expense has not been cut."],
        [
          "Tách giá trị vận hành khỏi tiền mặt.",
          "Separates operating value from cash.",
        ],
        [
          "Hỗ trợ thêm cho khách là lợi ích nếu có bằng chứng.",
          "Extra reader support may be valuable.",
        ],
      ],
    },
    {
      id: "exam-13-b04",
      lesson: "advanced-06",
      prompt: [
        "Mã in đổi ở thứ Hai, báo cáo nối theo mã chính. Ca nào cần kiểm?",
        "Printed labels change Monday while the report joins on primary ID. What must be checked?",
      ],
      options: [
        ["Chỉ xem màu mã mới", "Only the new code color"],
        ["Tắt báo cáo trước khi thử", "Disable reporting first"],
        [
          "Phiếu cũ qua mốc vẫn tra được và báo cáo đếm cùng một lượt",
          "Old slips remain traceable after cutover and the report counts the same reservation once",
        ],
      ],
      answer: 2,
      explanations: [
        ["Cần kiểm tìm và ghép dữ liệu.", "Lookup and linking need evidence."],
        ["Che tác động gián tiếp.", "Hides downstream effects."],
        [
          "Bao phủ cả tương thích và báo cáo.",
          "Covers compatibility and reporting.",
        ],
      ],
    },
    {
      id: "exam-13-b05",
      lesson: "advanced-07",
      prompt: [
        "Đội chuyển sách cần biết chi nhánh nhận và giờ nhận. Dữ liệu nào nên chia sẻ?",
        "Transfer staff need destination and receipt time. What should be shared?",
      ],
      options: [
        [
          "Các trường phục vụ việc chuyển cùng mã bản sách",
          "Transfer fields and physical copy ID only",
        ],
        ["Toàn bộ liên hệ độc giả", "All reader contact details"],
        [
          "Quyền sửa lời hẹn của mọi chi nhánh",
          "Write access to all reservation states",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Đủ việc và đúng phạm vi dữ liệu.",
          "Sufficient and scoped to the task.",
        ],
        ["Vượt mục đích sử dụng.", "Exceeds operational need."],
        [
          "Quyền ghi không xuất phát từ quyền đọc.",
          "Read access does not grant write authority.",
        ],
      ],
    },
    {
      id: "exam-13-b06",
      lesson: "advanced-08",
      prompt: [
        "Mẫu ngắn đạt 95%, nhưng ca thử có thêm người. Nói gì?",
        "A short pilot reaches 95% with additional staff. What is defensible?",
      ],
      options: [
        ["Công cụ tạo hết cải thiện", "The tool caused all improvement"],
        [
          "Kết quả đạt trong mẫu; ghi khác biệt nhân sự và thử thêm ca tương tự",
          "The sample met the target; record staffing differences and test comparable shifts",
        ],
        ["Khoảng 95% cho cả năm", "About 95% for the entire year"],
      ],
      answer: 1,
      explanations: [
        ["Chưa tách được tác động.", "Attribution is not established."],
        [
          "Giữ kết luận trong phạm vi bằng chứng.",
          "Bounds the conclusion appropriately.",
        ],
        ["Ngoại suy không có căn cứ.", "Unsupported extrapolation."],
      ],
    },
    {
      id: "exam-13-b07",
      lesson: "advanced-09",
      prompt: [
        "Câu trả lời mới muốn đổi nguồn chuẩn từ lịch sang báo cáo. Linh chạy đạt. Có thể đóng gì?",
        "A proposal moves authority from the roster to reporting, and Linh’s test passes. What can be concluded?",
      ],
      options: [
        ["Đã duyệt vì thử đạt", "Approved because it passes"],
        ["Bảo có thể đổi mà không ghi", "Bao can change it without recording"],
        [
          "Có kết quả kỹ thuật; vẫn cần đánh giá tác động và người có quyền duyệt đổi",
          "There is technical evidence, but impact review and authorization are still required",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Kết quả thử không chuyển quyền.",
          "Successful tests do not change authority.",
        ],
        [
          "Cần dấu vết và quyết định.",
          "Traceability and authorization remain necessary.",
        ],
        [
          "Tách kết quả kiểm và phê duyệt.",
          "Separates verification from approval.",
        ],
      ],
    },
    {
      id: "exam-13-b08",
      lesson: "advanced-10",
      prompt: [
        "Khi nào ngừng tra mã phiếu cũ?",
        "When is legacy alias lookup ready to retire?",
      ],
      options: [
        [
          "Khi đối soát xong phiếu mở, vẫn tra được lịch sử và được duyệt",
          "After reconciling open slips, preserving history and obtaining approval",
        ],
        ["Khi máy in mã mới dùng tốt", "When the new printer works"],
        ["Khi đồng nghiệp không nhắc nữa", "When colleagues stop asking"],
      ],
      answer: 0,
      explanations: [
        [
          "Có điều kiện dữ liệu và người quyết.",
          "Verifies data and authority.",
        ],
        [
          "Chưa biết tình trạng phiếu đang mở.",
          "Does not cover in-flight work.",
        ],
        [
          "Im lặng không phải bằng chứng.",
          "Silence is not readiness evidence.",
        ],
      ],
    },
  ],
];
