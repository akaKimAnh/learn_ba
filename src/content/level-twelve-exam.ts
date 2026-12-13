import type { Item } from "./level-zero-exam";

export const projectExamForms: Item[][] = [
  [
    {
      id: "exam-12-a01",
      lesson: "project-01",
      prompt: [
        "Thư viện nhờ làm app trả sách trước tháng tới. Chỉ phê duyệt hai buổi tìm hiểu. Cam kết nào đúng?",
        "A library asks for a returns app by next month but approves only two discovery sessions. What may the BA commit to?",
      ],
      options: [
        ["Giao thay đổi để xây ngay", "Start development immediately"],
        [
          "Quan sát và gửi bằng chứng, rồi xin quyết phương án",
          "Observe and report evidence, then seek a solution decision",
        ],
        ["Mua ứng dụng theo lời nhắn", "Purchase an app based on the request"],
      ],
      answer: 1,
      explanations: [
        ["Chưa có quyết định xây.", "Build authorization is pending."],
        ["Đúng phạm vi đã được duyệt.", "Matches the authorized scope."],
        [
          "Mua phần mềm nằm ngoài khảo sát.",
          "Procurement is outside discovery.",
        ],
      ],
    },
    {
      id: "exam-12-a02",
      lesson: "project-02",
      prompt: [
        "Kho ghi cùng mã kiện vào giấy lúc 13:01 và hệ thống 13:14. Đã biết điều gì?",
        "A warehouse records the same parcel on paper at 13:01 and in the system at 13:14. What is known?",
      ],
      options: [
        [
          "Riêng mã này mất 13 phút từ giấy đến hệ thống",
          "This parcel took thirteen minutes from paper to entry",
        ],
        ["Mọi kiện đến trễ 13 phút", "Every parcel is thirteen minutes late"],
        ["Khách đã nhận thông báo 13:14", "The customer was notified at 13:14"],
      ],
      answer: 0,
      explanations: [
        [
          "Đúng mốc quan sát và phạm vi.",
          "Matches observed milestones and scope.",
        ],
        [
          "Không suy rộng từ một kiện.",
          "One item cannot establish all outcomes.",
        ],
        [
          "Giờ ghi chưa chứng minh giờ báo.",
          "Entry does not prove notification.",
        ],
      ],
    },
    {
      id: "exam-12-a03",
      lesson: "project-04",
      prompt: [
        "Tủ nhận hàng giữ ô đến 12:10:00. Quy tắc nói đúng hạn đã hết. Yêu cầu đến đúng 12:10:00 phải làm gì?",
        "A locker holds a compartment until 12:10:00 with exclusive expiry. What happens exactly then?",
      ],
      options: [
        ["Xác nhận nếu cùng phút", "Confirm if in the same minute"],
        [
          "Gia hạn khi khách quay lại",
          "Extend automatically if the customer returns",
        ],
        [
          "Báo hết, trả ô và giữ mã để tra",
          "Report expiry, release capacity and retain the ID",
        ],
      ],
      answer: 2,
      explanations: [
        ["Mốc tính đến giây.", "The boundary is exact."],
        ["Cần kiểm lại trước lượt giữ mới.", "A new hold needs verification."],
        [
          "Bảo toàn cả công suất và khả năng tra.",
          "Protects both capacity and traceability.",
        ],
      ],
    },
    {
      id: "exam-12-a04",
      lesson: "project-06",
      prompt: [
        "Quy tắc duyệt dùng giờ hệ thống khi xử lý. Ticket dev dùng giờ bấm. Ai làm gì trước?",
        "The approved rule uses processing time, but a work item says click time. What happens first?",
      ],
      options: [
        [
          "BA xác minh bản duyệt, ghi làm rõ và cập nhật tiêu chí liên quan",
          "BA verifies the approved version, records clarification and updates affected criteria",
        ],
        [
          "QA sửa căn cứ theo hiện trạng",
          "QA changes the basis to match current behavior",
        ],
        ["Dev tự chọn giờ tiện nhất", "Development chooses the easiest clock"],
      ],
      answer: 0,
      explanations: [
        [
          "Đảm bảo việc làm và kiểm dùng chung căn cứ.",
          "Aligns implementation and verification.",
        ],
        [
          "Kết quả hiện tại chưa xác lập quy tắc.",
          "Current behavior does not set policy.",
        ],
        ["Đây là ý nghĩa nghiệp vụ.", "The choice affects business behavior."],
      ],
    },
    {
      id: "exam-12-a05",
      lesson: "project-08",
      prompt: [
        "Tại UAT, tài khoản khách mới không thấy màn cần thử; tài khoản quản trị xem được. Cách ghi nào đúng?",
        "During UAT, the new-customer account cannot reach the screen, but the administrator can. Which record is sound?",
      ],
      options: [
        ["Đã đạt vì admin xem được", "Passed using admin"],
        [
          "Bị chặn do quyền, giao người sửa và thử lại đúng vai",
          "Blocked by role access, assign remediation and rerun as intended",
        ],
        ["Bỏ ca khỏi phạm vi mà không báo", "Remove the case without notice"],
      ],
      answer: 1,
      explanations: [
        ["Không kiểm vai thật.", "That does not verify the intended role."],
        [
          "Ghi đúng thiếu bằng chứng và bước xử lý.",
          "Preserves the gap and next action.",
        ],
        [
          "Đổi phạm vi cần người duyệt.",
          "Scope changes require authorization.",
        ],
      ],
    },
    {
      id: "exam-12-a06",
      lesson: "project-10",
      prompt: [
        "Chỉ 20 trong 60 yêu cầu từng giữ. Có năm lượt giữ hết hạn. Tỷ lệ hết hạn lấy mẫu số nào?",
        "Only 20 of 60 requests had holds. Five holds expired. What is the denominator for hold expiry?",
      ],
      options: [
        ["60 yêu cầu", "60 requests"],
        ["Năm lượt", "Five holds"],
        ["20 lượt giữ", "20 holds"],
      ],
      answer: 2,
      explanations: [
        ["Không phải tất cả có hạn.", "Most had no expiry."],
        ["Đây là tử số.", "Five is the numerator."],
        [
          "Đúng nhóm có nguy cơ hết hạn.",
          "Includes the eligible population for expiry.",
        ],
      ],
    },
    {
      id: "exam-12-a07",
      lesson: "project-05",
      prompt: [
        "Hai thiết kế dùng chung ca tìm lịch, nhưng bản B không hiện người phụ trách trên điện thoại. Nhóm nên làm gì?",
        "Two designs use the same lookup task, but B hides the owner on phones. What should the team do?",
      ],
      options: [
        ["Chốt B vì mới hơn", "Choose B because it is newer"],
        [
          "Sửa B hiện người phụ trách và thử lại ca hẹp trước khi chọn",
          "Restore ownership in B and retest narrow screens before choosing",
        ],
        ["Bỏ kết quả điện thoại", "Discard phone results"],
      ],
      answer: 1,
      explanations: [
        [
          "Mới không đảm bảo làm được việc.",
          "Novelty does not prove usability.",
        ],
        ["Kiểm đúng vấn đề thấy được.", "Verifies the observed problem."],
        [
          "Dữ liệu này phản ánh chỗ cần sửa.",
          "The observation identifies a gap.",
        ],
      ],
    },
    {
      id: "exam-12-a08",
      lesson: "project-07",
      prompt: [
        "Quy định mới chỉ áp dụng lượt giữ tạo từ 15:00. Ca nào chứng minh chuyển đúng?",
        "A new rule applies to holds created from 15:00. What verifies cutover?",
      ],
      options: [
        [
          "Hai lượt tạo 14:59 và 15:00, giữ thời lượng tương ứng của mỗi lượt",
          "Create holds at 14:59 and 15:00 and verify each keeps its own duration",
        ],
        ["Chỉ xem màn hình sau 16:00", "Look at the screen after 16:00"],
        [
          "Đổi tất cả lượt cũ sang luật mới",
          "Migrate every old hold automatically",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Kiểm được hai phía mốc áp dụng.",
          "Covers both sides of the effective time.",
        ],
        ["Không kiểm lượt cũ.", "Cannot verify prior holds."],
        [
          "Trái phạm vi chỉ áp dụng lượt mới.",
          "Conflicts with the new-holds-only rule.",
        ],
      ],
    },
  ],
  [
    {
      id: "exam-12-b01",
      lesson: "project-03",
      prompt: [
        "Khách muốn báo ngay; kho chưa kiểm số lượng. Câu trả lời nào đáp ứng cả hai?",
        "A buyer wants an immediate reply, but warehouse stock is unverified. Which response meets both needs?",
      ],
      options: [
        ["Hứa chắc đủ hàng", "Promise stock immediately"],
        ["Không phản hồi", "Send no response"],
        [
          "Báo đã nhận, ghi mốc kiểm và chỉ xác nhận số lượng sau",
          "Acknowledge receipt, state when stock will be checked and confirm quantities afterwards",
        ],
      ],
      answer: 2,
      explanations: [
        ["Chưa có căn cứ hứa.", "Stock has not been verified."],
        [
          "Người gửi không biết yêu cầu đã đến.",
          "The sender lacks status information.",
        ],
        [
          "Tách thông tin và cam kết.",
          "Separates acknowledgment from commitment.",
        ],
      ],
    },
    {
      id: "exam-12-b02",
      lesson: "project-05",
      prompt: [
        "Mẫu giao diện hiển thị “Đã trả chỗ”. Bằng chứng nào còn thiếu?",
        "A prototype displays “Slot released”. What remains unproven?",
      ],
      options: [
        [
          "Lịch thật trống và lượt cũ không xác nhận được",
          "Real capacity is free and the old hold cannot confirm",
        ],
        ["Hình ảnh có tải được", "The mock-up opens"],
        ["Dòng chữ có đúng màu", "The text uses the intended color"],
      ],
      answer: 0,
      explanations: [
        [
          "Cần chạy thử hành vi tích hợp.",
          "Integrated tests verify actual state.",
        ],
        ["Chưa nói gì về dữ liệu.", "File access does not verify data."],
        ["Màu không chứng minh công suất.", "Color does not prove capacity."],
      ],
    },
    {
      id: "exam-12-b03",
      lesson: "project-06",
      prompt: [
        "Bấm xác nhận xong mất mạng. Tra thấy một lịch hợp lệ theo đúng mã. Hành động nào giữ kết quả?",
        "After confirmation and a network loss, lookup finds one valid booking under the same ID. Which action preserves the outcome?",
      ],
      options: [
        ["Tạo lại mã mới", "Submit a new ID"],
        [
          "Hiện lại mã lịch đã lưu và không tạo lượt khác",
          "Return the stored appointment and do not create another",
        ],
        ["Xóa mã cũ để thử lại", "Delete the previous ID and retry"],
      ],
      answer: 1,
      explanations: [
        ["Dễ ghi trùng.", "May create a duplicate."],
        ["Phù hợp tình huống đã lưu.", "Matches the persisted state."],
        [
          "Có thể mất lời hẹn và dấu vết.",
          "Risks losing the commitment and evidence.",
        ],
      ],
    },
    {
      id: "exam-12-b04",
      lesson: "project-07",
      prompt: [
        "Một đề nghị sửa trước nghiệm thu đã được hoãn. Cần ghi gì để đội kiểm không đổi nhầm kỳ vọng?",
        "A proposed change is deferred before acceptance. What prevents QA from changing expectations incorrectly?",
      ],
      options: [
        ["Chỉ ghi “xem sau”", "Record only “later”"],
        ["Sửa bộ ca rồi xin duyệt sau", "Change tests and seek approval later"],
        [
          "Ghi bản luật giữ nguyên, mốc rà, người duyệt và phần chưa áp dụng",
          "Record retained rule version, review trigger, approver and excluded change",
        ],
      ],
      answer: 2,
      explanations: [
        ["Không rõ hệ quả của hoãn.", "Deferral consequences are unclear."],
        [
          "Lấy đề xuất làm căn cứ kiểm.",
          "Treats a proposal as approved behavior.",
        ],
        [
          "Tách phần hiện hành và phần đang chờ.",
          "Separates active rules from pending work.",
        ],
      ],
    },
    {
      id: "exam-12-b05",
      lesson: "project-08",
      prompt: [
        "Sau cấp quyền, Thảo chạy U5 được nhưng tên người nhận không hiện. Trạng thái nào đúng?",
        "After granting access Thao can run U5, but the owner name is absent. What status fits?",
      ],
      options: [
        [
          "Không đạt, kèm bằng chứng bản và vai",
          "Failed with build and role evidence",
        ],
        [
          "Bị chặn vì đã từng thiếu quyền",
          "Blocked because access was previously missing",
        ],
        ["Đạt vì vào được", "Passed because the screen opens"],
      ],
      answer: 0,
      explanations: [
        [
          "Đã thấy sai lệch so với kỳ vọng.",
          "An observable mismatch occurred.",
        ],
        [
          "Điều kiện cũ đã được khắc phục.",
          "Prior access blocker is resolved.",
        ],
        ["Quyền chỉ là bước đầu.", "Access alone does not verify the outcome."],
      ],
    },
    {
      id: "exam-12-b06",
      lesson: "project-09",
      prompt: [
        "Sau mở thử, hai khách có lịch trùng cùng thợ. Khi phải dừng, dữ liệu nào giữ lại?",
        "After rollout, two bookings conflict for one technician. What must be retained during a pause?",
      ],
      options: [
        ["Chỉ lời hẹn nào gửi trước", "Only the earlier message"],
        [
          "Cả hai mã, giờ, thợ và lời đã hứa, kể cả dữ liệu làm tạm",
          "Both IDs, time, technician and promises, including fallback records",
        ],
        ["Chỉ lịch hiện trên màn mới", "Only the new screen’s calendar"],
      ],
      answer: 1,
      explanations: [
        ["Cần đối soát cả hai.", "Both are needed for reconciliation."],
        [
          "Đủ để đối chiếu và xử lý lời hẹn.",
          "Preserves evidence and operational commitments.",
        ],
        [
          "Có thể thiếu lời hẹn ở luồng khác.",
          "May omit another committed record.",
        ],
      ],
    },
    {
      id: "exam-12-b07",
      lesson: "project-10",
      prompt: [
        "Tỷ lệ tốt hơn nhưng ca thử có nhiều lễ tân hơn. Kết luận nào có căn cứ?",
        "Results improve but trial shifts have more reception staff. What is supported?",
      ],
      options: [
        ["Ứng dụng là nguyên nhân duy nhất", "The app is the only cause"],
        ["Không có cải thiện nào", "There was no improvement"],
        [
          "Mẫu có cải thiện, cần ghi khác biệt người trực khi diễn giải",
          "The sample improved; staffing differences limit interpretation",
        ],
      ],
      answer: 2,
      explanations: [
        ["Chưa tách yếu tố.", "The effect is not isolated."],
        ["Số đo có chênh lệch.", "The change is observable."],
        ["Giữ đúng mức bằng chứng.", "Properly bounds the claim."],
      ],
    },
    {
      id: "exam-12-b08",
      lesson: "project-01",
      prompt: [
        "Nhà tài trợ hỏi thêm một cơ sở, nhưng bản khởi động chỉ có một. BA làm gì?",
        "The sponsor mentions a second site, but only one is authorized. What does the BA do?",
      ],
      options: [
        [
          "Ghi đề xuất và xin quyết phạm vi sau khi xem người, thời gian và bằng chứng",
          "Log the proposal and obtain a scope decision after assessing people, timing and evidence",
        ],
        ["Tự giao nhóm chạy cả hai", "Assign both sites immediately"],
        ["Xóa yêu cầu thêm khỏi ghi chú", "Remove the request from notes"],
      ],
      answer: 0,
      explanations: [
        [
          "Giữ được căn cứ và thẩm quyền.",
          "Preserves the request and authority.",
        ],
        ["Chưa được phép mở rộng.", "Expansion is not approved."],
        ["Mất điều cần xem lại.", "Loses an item for decision."],
      ],
    },
  ],
];
