import type { Item } from "./level-zero-exam";

export const documentationExamForms: Item[][] = [
  [
    {
      id: "exam-8-a01",
      lesson: "doc-01",
      prompt: [
        "Phòng khám muốn mua máy lấy số vì bệnh nhân bỏ hàng. Câu nào phù hợp làm mục tiêu BRD?",
        "A clinic wants ticket machines because patients leave the queue. Which is a BRD objective?",
      ],
      options: [
        [
          "Giảm số bệnh nhân rời hàng từ 12 xuống còn tối đa 5 trên 100 lượt đến trong khung 8–10 giờ sau bốn tuần.",
          "Reduce abandonment from 12 to at most 5 per 100 arrivals between 08:00 and 10:00 after four weeks.",
        ],
        ["Mua ba máy màu xanh.", "Buy three blue machines."],
        ["Tạo màn hình đặt máy.", "Create a device setup screen."],
      ],
      answer: 0,
      explanations: [
        [
          "Có mốc gốc, mẫu, thời gian và đích.",
          "It defines baseline, population, window and target.",
        ],
        ["Đây là đề xuất triển khai.", "This is an implementation proposal."],
        ["Đây là đầu việc về giao diện.", "This is an interface task."],
      ],
    },
    {
      id: "exam-8-a02",
      lesson: "doc-02",
      prompt: [
        "Tiệm sửa xe muốn lịch không bị giữ trùng và tra cứu trong hai giây ở mức tải đã thỏa thuận. Nội dung nào là yêu cầu chất lượng?",
        "A garage needs collision-free booking and lookup within two seconds at an agreed load. Which requirement concerns quality?",
      ],
      options: [
        ["Từ chối lịch trùng.", "Reject duplicate bookings."],
        [
          "Tra cứu trả kết quả trong hai giây ở mức tải đã thỏa thuận.",
          "Return lookup results within two seconds at the agreed load.",
        ],
        ["Khách nhập mã lịch.", "Customer enters a booking code."],
      ],
      answer: 1,
      explanations: [
        ["Đây là hành vi chức năng.", "This is functional behavior."],
        [
          "Đây là tốc độ của chức năng trong điều kiện đo được.",
          "This specifies measurable performance.",
        ],
        ["Đây là đầu vào cho thao tác.", "This is a user input."],
      ],
    },
    {
      id: "exam-8-a03",
      lesson: "doc-04",
      prompt: [
        "Bảng giao xe gộp hai hàng vì “có thẻ” và “không có thẻ” đều chặn nếu vé hết hạn. Khi chưa tra được hạn vé, nên làm gì?",
        "A parking decision table merges card and no-card cases when an expired ticket always blocks release. What if expiry cannot be checked?",
      ],
      options: [
        ["Xem vé còn hạn.", "Treat the ticket as active."],
        [
          "Dùng ô bất kể như thể không có dữ liệu.",
          "Use the irrelevant marker for missing data.",
        ],
        [
          "Ghi ca chưa biết riêng và xin chốt xử lý dự phòng.",
          "Record the unknown case separately and agree on fallback.",
        ],
      ],
      answer: 2,
      explanations: [
        ["Chưa có bằng chứng.", "That assumes evidence you lack."],
        [
          "Điều kiện thiếu khác điều kiện không ảnh hưởng.",
          "Missing evidence differs from an irrelevant input.",
        ],
        [
          "Đây là tình huống cần quy tắc riêng.",
          "The unknown case needs deliberate treatment.",
        ],
      ],
    },
    {
      id: "exam-8-a04",
      lesson: "doc-05",
      prompt: [
        "Đội đặt suất ăn có epic “Đặt cơm văn phòng”. Story nào đủ nhỏ mà khách thử được?",
        "An office lunch epic covers ordering. Which small story can customers try?",
      ],
      options: [
        [
          "Chọn một suất còn hàng và thấy mã xác nhận đặt.",
          "Select one available meal and receive an order confirmation code.",
        ],
        ["Tạo bảng dữ liệu món.", "Create a meal data table."],
        [
          "Làm hết đặt món, đổi lịch, đổi thẻ và báo cáo.",
          "Build ordering, rescheduling, card changes and reporting together.",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Khách thử được một kết quả từ đầu đến cuối.",
          "Customers can exercise one end-to-end outcome.",
        ],
        ["Đây là việc hỗ trợ kỹ thuật.", "This is an implementation task."],
        [
          "Phần thử đầu bị kéo quá rộng.",
          "The slice is too broad for early feedback.",
        ],
      ],
    },
    {
      id: "exam-8-a05",
      lesson: "doc-07",
      prompt: [
        "Có năm yêu cầu trong phạm vi. Bốn có ca nối, ba có đầy đủ ca bắt buộc đạt. Báo thế nào?",
        "Five requirements are in scope. Four have linked tests and three have all mandatory tests passing. How do you report?",
      ],
      options: [
        ["Cả năm đã kiểm đạt.", "All five passed."],
        [
          "4/5 có ca, 3/5 có đủ kết quả đạt.",
          "4/5 have test links, 3/5 have complete passing evidence.",
        ],
        ["3/4 là toàn bộ kết quả.", "Report only 3/4."],
      ],
      answer: 1,
      explanations: [
        [
          "Hai yêu cầu chưa đủ bằng chứng.",
          "Two requirements lack complete passing evidence.",
        ],
        [
          "Giữ đúng mẫu đếm và hai ý nghĩa.",
          "The report preserves scope and both definitions.",
        ],
        [
          "Đổi mẫu đếm làm mất nghĩa.",
          "Changing denominators hides the scoped population.",
        ],
      ],
    },
    {
      id: "exam-8-a06",
      lesson: "doc-09",
      prompt: [
        "Trong họp, chủ cửa hàng nhờ kiểm phí kéo dài ca. Tin nhắn tóm tắt nên nói gì?",
        "During a meeting, the shop owner asks staff to estimate an extension. What should the summary say?",
      ],
      options: [
        ["Chính sách ca đã được duyệt.", "The shift extension is approved."],
        [
          "Nhóm sửa lịch trước rồi cập nhật phí.",
          "Update the schedule before the estimate.",
        ],
        [
          "Ghi người kiểm phí và hạn; đề xuất kéo dài vẫn chờ quyết.",
          "Identify the estimate owner and due date, and keep the extension pending.",
        ],
      ],
      answer: 2,
      explanations: [
        ["Chỉ có việc được giao.", "Only the estimate was assigned."],
        [
          "Chưa đủ căn cứ để đổi lịch.",
          "The schedule change has not been authorized.",
        ],
        [
          "Phân biệt hành động theo dõi và quyết định.",
          "It separates follow-up from the decision.",
        ],
      ],
    },
    {
      id: "exam-8-a07",
      lesson: "doc-11",
      prompt: [
        "Đội chăm sóc khách nhận bản hướng dẫn nhưng không mở được bằng chứng kiểm. Làm gì để bàn giao đạt?",
        "Support has the guide but cannot open test evidence. What completes the handover?",
      ],
      options: [
        [
          "Xác nhận quyền hợp lệ rồi nhờ họ tự mở đúng bằng chứng, hoặc cung cấp bản được phép.",
          "Resolve authorized access and have recipients open the evidence, or provide an approved copy.",
        ],
        [
          "Đánh dấu xong vì đã gửi đường dẫn.",
          "Mark complete because the link was sent.",
        ],
        ["Sao chép mọi bản ghi của khách.", "Copy every customer record."],
      ],
      answer: 0,
      explanations: [
        [
          "Kiểm được khả năng sử dụng thực tế.",
          "Verifies real recipient access.",
        ],
        ["Đường dẫn có thể không dùng được.", "The link may be unusable."],
        [
          "Sao chép không giải quyết đúng nhu cầu.",
          "Wholesale copying is unnecessary.",
        ],
      ],
    },
  ],
  [
    {
      id: "exam-8-b01",
      lesson: "doc-03",
      prompt: [
        "Rạp thử nhắc giờ chiếu tại một cụm. Lượt đi trễ giảm nhưng số khách tắt nhận tin tăng quá giới hạn. Viết gì trong quyết định PRD?",
        "A cinema pilots showtime reminders. Late arrivals fall, but opt-outs breach the guardrail. What decision belongs in the PRD?",
      ],
      options: [
        [
          "Mở rộng vì một chỉ số đã đạt.",
          "Expand because one metric improved.",
        ],
        [
          "Tạm giữ đợt mở rộng, xem nguyên nhân tắt tin theo nhóm.",
          "Pause expansion and investigate opt-outs by segment.",
        ],
        [
          "Bỏ số liệu tắt tin khỏi báo cáo.",
          "Remove opt-out data from the report.",
        ],
      ],
      answer: 1,
      explanations: [
        ["Còn một giới hạn chưa đạt.", "A guardrail was breached."],
        [
          "Quyết định xem cả ích lợi và ảnh hưởng phụ.",
          "The decision accounts for benefit and downside.",
        ],
        ["Mất bằng chứng quan trọng với khách.", "This hides customer impact."],
      ],
    },
    {
      id: "exam-8-b02",
      lesson: "doc-06",
      prompt: [
        "Lịch giao đồ được đổi trước 12:00. Then nào giúp thấy việc đổi bị chặn khi quá hạn?",
        "A delivery can be rescheduled before noon. Which Then verifies rejection after cutoff?",
      ],
      options: [
        ["Hệ thống hoạt động bình thường.", "The system works normally."],
        ["Khách bấm nút Đổi.", "The customer clicks Reschedule."],
        [
          "Hiện nhắc quá hạn và khi mở lại đơn, lịch cũ vẫn còn.",
          "Show a cutoff warning and retain the original time when reopened.",
        ],
      ],
      answer: 2,
      explanations: [
        ["Chưa biết quan sát dấu hiệu gì.", "No observable result is defined."],
        ["Đây là hành động When.", "This is the trigger."],
        [
          "Có thể kiểm cả phản hồi và trạng thái.",
          "The response and state are verifiable.",
        ],
      ],
    },
    {
      id: "exam-8-b03",
      lesson: "doc-08",
      prompt: [
        "Mã thẻ thư viện 00017 qua tệp xuất thành 17. Thêm gì vào từ điển dữ liệu?",
        "Library card 00017 becomes 17 during export. What should the dictionary specify?",
      ],
      options: [
        [
          "Kiểu chữ, độ dài cần giữ và ví dụ 00017 trong tệp xuất.",
          "Text, required width and 00017 as an export example.",
        ],
        ["Đổi thẻ sang số nguyên.", "Change cards to integers."],
        ["Ghi định nghĩa độc giả.", "Define reader in the glossary."],
      ],
      answer: 0,
      explanations: [
        ["Bảo toàn ký tự có ý nghĩa.", "Preserves identifying characters."],
        ["Làm mất số 0 đầu.", "Conversion loses leading zeroes."],
        [
          "Không định nghĩa kiểu trường cần xuất.",
          "This does not define the exported field.",
        ],
      ],
    },
    {
      id: "exam-8-b04",
      lesson: "doc-10",
      prompt: [
        "Chi nhánh A đã duyệt bản 2, còn B tiếp tục bản 1. Thông báo nội bộ ghi gì?",
        "Branch A approved version 2 while B stays on version 1. What goes in the notice?",
      ],
      options: [
        ["Dùng bản nào cũng được.", "Use either version."],
        [
          "Bản, phạm vi từng nơi, ngày áp dụng và đường dẫn chính thức.",
          "Versions, branch scope, effective dates and authoritative links.",
        ],
        ["Chỉ gửi tệp tên final.", "Send only a file marked final."],
      ],
      answer: 1,
      explanations: [
        ["Làm mờ phạm vi áp dụng.", "This hides applicability."],
        [
          "Người nhận biết chọn đúng bản.",
          "Recipients can choose the applicable version.",
        ],
        [
          "Tên không cho biết nơi áp dụng.",
          "The filename tells no one its scope.",
        ],
      ],
    },
    {
      id: "exam-8-b05",
      lesson: "doc-04",
      prompt: [
        "Nếu bảng đổi vé có hai hàng cùng khớp và một hàng cho phí 0, hàng kia thu 20.000 đồng, việc cần làm trước là gì?",
        "Two matching ticket-change rules yield fees of zero and 20,000 VND. What should happen first?",
      ],
      options: [
        ["Luôn lấy mức cao.", "Always charge the higher fee."],
        ["Tính trung bình.", "Average the fees."],
        [
          "Rà điều kiện với người giữ quy tắc, thống nhất hàng hoặc thứ tự ưu tiên.",
          "Reconcile conditions or precedence with the rule owner.",
        ],
      ],
      answer: 2,
      explanations: [
        ["Chưa chốt ưu tiên đó.", "No such precedence is authorized."],
        [
          "Trung bình là quy tắc mới chưa duyệt.",
          "Averaging invents a policy.",
        ],
        [
          "Mỗi tổ hợp sẽ có một cách xử lý rõ.",
          "It gives each combination an authoritative outcome.",
        ],
      ],
    },
    {
      id: "exam-8-b06",
      lesson: "doc-07",
      prompt: [
        "Quy tắc tăng phí trả phòng muộn thay đổi sau khi ca kiểm cũ đã đạt. Bằng chứng cũ nên xử lý ra sao?",
        "A late-checkout fee rule changes after an earlier test passed. What happens to the old evidence?",
      ],
      options: [
        [
          "Giữ dưới bản cũ và ghi ca ảnh hưởng cần kiểm lại trên bản mới.",
          "Keep it under the old build and mark affected cases for retest on the new one.",
        ],
        ["Đổi ngày bằng chứng cũ.", "Edit the date on the old evidence."],
        [
          "Xóa liên kết vì phí mới khác.",
          "Delete the trace because the fee changed.",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Giữ được lịch sử và phủ thay đổi.",
          "Preserves history and tracks changed behavior.",
        ],
        ["Tạo dấu vết sai.", "That falsifies traceability."],
        ["Mất căn cứ chọn ca kiểm lại.", "This drops the retest link."],
      ],
    },
    {
      id: "exam-8-b07",
      lesson: "doc-11",
      prompt: [
        "Gói cho đội vận hành có thông báo mở tiệm nhưng thiếu người quyết khi trạng thái đơn sai. Bổ sung gì?",
        "An operations package has a launch notice but lacks ownership for wrong order status. What is missing?",
      ],
      options: [
        ["Ảnh logo có độ phân giải cao hơn.", "A higher-resolution logo."],
        [
          "Danh sách chuyển việc khi có lỗi kèm người phụ trách, nơi xem bằng chứng và bước tạm thời.",
          "An escalation entry with owner, evidence location and interim action.",
        ],
        ["Một tên mới cho tệp.", "A new filename."],
      ],
      answer: 1,
      explanations: [
        ["Hình ảnh không phân việc.", "Artwork does not assign ownership."],
        [
          "Đội biết báo ai và làm gì khi phát sinh.",
          "Operations can act and escalate.",
        ],
        [
          "Tên tệp không xử lý được lỗi.",
          "A filename does not resolve incidents.",
        ],
      ],
    },
  ],
];
