import type { Item } from "./level-zero-exam";

export const elicitationExamForms: Item[][] = [
  [
    {
      id: "exam-4-a01",
      lesson: "elicitation-01",
      prompt: [
        "Một rạp muốn thay màn hình bán vé. Ai dễ bị bỏ sót khi chỉ hỏi quản lý và thu ngân?",
        "A cinema plans to replace its ticketing screen. Who is easy to overlook if only management and cashiers are consulted?",
      ],
      options: [
        [
          "Nhân viên soát vé khi mã in mờ.",
          "Door attendants who handle unreadable codes.",
        ],
        [
          "Nhà cung cấp nội thất chưa liên quan.",
          "An unrelated furniture vendor.",
        ],
        [
          "Chỉ quản lý có quyền phê duyệt.",
          "The manager who already has approval authority.",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Họ xử lý đầu ra và lỗi thực tế.",
          "They handle the output and real exceptions.",
        ],
        ["Chưa có dấu hiệu bị ảnh hưởng.", "No impact is established."],
        [
          "Vai trò này đã có trong kế hoạch hỏi.",
          "This role is already covered.",
        ],
      ],
    },
    {
      id: "exam-4-a02",
      lesson: "elicitation-02",
      prompt: [
        "Kế toán ít quan tâm bảng đặt lịch, nhưng họ duyệt cách ghi nhận tiền cọc. Bạn lên lịch trao đổi ra sao?",
        "Accounting has little interest in booking views but approves deposit treatment. How do you engage them?",
      ],
      options: [
        [
          "Mời mọi buổi vẽ giao diện.",
          "Invite them to every interface session.",
        ],
        [
          "Hỏi và xin chốt tại các mốc thay đổi cách ghi tiền.",
          "Consult them at decisions affecting deposit treatment.",
        ],
        ["Gửi bản đã triển khai.", "Send the completed release."],
      ],
      answer: 1,
      explanations: [
        [
          "Tốn thời gian ở phần ít liên quan.",
          "Most of that time adds little value.",
        ],
        [
          "Mức tham gia bám vào quyền và nội dung.",
          "Engagement follows decision authority and relevance.",
        ],
        [
          "Ý kiến đến sau khi đã xây dựng.",
          "This brings their input too late.",
        ],
      ],
    },
    {
      id: "exam-4-a03",
      lesson: "elicitation-03",
      prompt: [
        "Bạn có 20 phút với lễ tân để hiểu vì sao hay đặt trùng ghế. Hỏi gì đầu tiên?",
        "You have 20 minutes with reception to understand overlapping chair bookings. What do you ask first?",
      ],
      options: [
        [
          "Chị đồng ý cấm sửa lịch chứ?",
          "You agree to ban booking edits, right?",
        ],
        ["Chị có bận không?", "Are you busy?"],
        [
          "Chị kể lần gần nhất bị trùng ghế từ lúc nhận lịch đến khi xử lý được không?",
          "Can you walk me through the last overlap from booking to resolution?",
        ],
      ],
      answer: 2,
      explanations: [
        ["Câu dẫn dắt sang giải pháp.", "This leads toward a solution."],
        ["Câu này cung cấp ít chi tiết.", "This yields little detail."],
        [
          "Một lượt làm cụ thể giúp tìm sự kiện và ngoại lệ.",
          "A recent instance exposes actions and exceptions.",
        ],
      ],
    },
    {
      id: "exam-4-a04",
      lesson: "elicitation-05",
      prompt: [
        "Quy định nói sau 18h phải khóa két. Quan sát thấy một ca khóa lúc 18h20. Bạn làm gì tiếp?",
        "The procedure says lock the cash drawer after 18:00, but you see 18:20 on one shift. What next?",
      ],
      options: [
        [
          "Xem bản quy định đang có hiệu lực và hỏi ca đó về tình huống vừa xảy ra.",
          "Check the active procedure and ask that shift about the specific case.",
        ],
        [
          "Xóa quan sát vì trái tài liệu.",
          "Discard the observation because it differs from the procedure.",
        ],
        ["Đổi giờ khóa trong quy định.", "Change the official lock time."],
      ],
      answer: 0,
      explanations: [
        [
          "Giữ hai nguồn và xác minh lý do khác biệt.",
          "Preserves both sources and investigates the discrepancy.",
        ],
        ["Mất dấu cách làm thật.", "Loses current practice evidence."],
        [
          "Một lần thấy chưa đủ căn cứ để thay chính sách.",
          "One observation cannot justify a policy change.",
        ],
      ],
    },
    {
      id: "exam-4-a05",
      lesson: "elicitation-07",
      prompt: [
        "Trong buổi động não, trưởng nhóm bác ý đầu tiên vì sợ tốn tiền. Điều phối viên làm gì?",
        "In brainstorming, a lead rejects the first idea over cost. What should the facilitator do?",
      ],
      options: [
        [
          "Chốt phương án trưởng nhóm muốn.",
          "Approve the lead’s preferred option.",
        ],
        [
          "Ghi chi phí để xem ở vòng đánh giá và cho mọi người thêm ý.",
          "Record cost for evaluation and keep collecting ideas.",
        ],
        ["Bỏ luôn bước đánh giá.", "Skip evaluation entirely."],
      ],
      answer: 1,
      explanations: [
        ["Mục tiêu phiên thu ý chưa đạt.", "It ends the divergence too early."],
        [
          "Giữ được cả ý tưởng lẫn tiêu chí thực tế.",
          "Preserves ideas and an evaluation criterion.",
        ],
        [
          "Chi phí vẫn cần xem trước khi chọn.",
          "Cost still matters during selection.",
        ],
      ],
    },
    {
      id: "exam-4-a06",
      lesson: "elicitation-08",
      prompt: [
        "Biên bản ghi “nhân viên sẽ đưa bằng chứng vào thứ Tư”. Thiếu gì để theo dõi?",
        "Notes say “an employee will supply evidence Wednesday.” What is missing for follow-up?",
      ],
      options: [
        ["Màu chữ.", "Font color."],
        ["Tên tất cả người dự.", "All attendees’ names."],
        [
          "Người nhận việc cụ thể, bằng chứng nào và ai nhận.",
          "A named owner, the required evidence and its recipient.",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Màu chữ không giải quyết được việc mở.",
          "Formatting does not define an action.",
        ],
        [
          "Danh sách dự không xác định người phụ trách.",
          "Attendance does not assign responsibility.",
        ],
        [
          "Các bên biết chính xác cần giao gì cho ai.",
          "This gives a clear handoff.",
        ],
      ],
    },
    {
      id: "exam-4-a07",
      lesson: "elicitation-09",
      prompt: [
        "Nhà hàng viết “khách nhóm lớn cần đặt trước”. Bạn đem cặp ví dụ nào đi hỏi?",
        "A restaurant says “large groups must reserve.” What examples should you bring?",
      ],
      options: [
        [
          "Một nhóm sáu khách và một nhóm bảy khách cùng đến lúc 19h, rồi hỏi mốc áp dụng.",
          "A party of six and a party of seven at 19:00, asking where the rule starts.",
        ],
        [
          "Hai đoàn đều 20 người nhưng khác tên.",
          "Two parties of twenty with different names.",
        ],
        ["Chỉ hỏi màu của nút đặt.", "Ask only about button color."],
      ],
      answer: 0,
      explanations: [
        [
          "Thay đổi một yếu tố sát ranh giới để kiểm tra quy tắc.",
          "Varying one factor near the boundary tests the rule.",
        ],
        [
          "Số lượng không đổi giữa hai trường hợp.",
          "It leaves group size unchanged.",
        ],
        [
          "Chi tiết giao diện không xác định phạm vi chính sách.",
          "It does not resolve policy scope.",
        ],
      ],
    },
  ],
  [
    {
      id: "exam-4-b01",
      lesson: "elicitation-01",
      prompt: [
        "Khách sạn đổi quy trình dọn phòng để hỗ trợ trả phòng muộn. Ngoài khách và lễ tân, cần hỏi ai?",
        "A hotel changes room turnover for late checkout. Who should be consulted beyond guests and reception?",
      ],
      options: [
        ["Chỉ bên bán biển hiệu.", "Only the sign vendor."],
        [
          "Nhóm buồng phòng và quản lý ca phân việc.",
          "Housekeeping and the shift lead scheduling work.",
        ],
        ["Chỉ người đã đề xuất thay đổi.", "Only the requester."],
      ],
      answer: 1,
      explanations: [
        [
          "Chưa thấy tác động lên việc của họ.",
          "No effect on their work is shown.",
        ],
        [
          "Hai vai chịu thay đổi về thứ tự phòng và giờ giao.",
          "Both roles handle changed priorities and availability.",
        ],
        [
          "Đề xuất và thực hiện là hai góc nhìn.",
          "Requesting and performing offer different evidence.",
        ],
      ],
    },
    {
      id: "exam-4-b02",
      lesson: "elicitation-02",
      prompt: [
        "Người soát vé quan tâm cao nhưng không có quyền duyệt. Cần họ tham gia thế nào?",
        "Ticket attendants care deeply but lack approval authority. How should they participate?",
      ],
      options: [
        [
          "Bỏ khỏi trao đổi vì họ không ký duyệt.",
          "Exclude them because they do not approve.",
        ],
        ["Để họ duyệt ngân sách.", "Ask them to approve the budget."],
        [
          "Mời thử tình huống vé mờ và gửi lại kết quả xử lý cho họ.",
          "Invite them to test unreadable tickets and share the resolution.",
        ],
      ],
      answer: 2,
      explanations: [
        ["Nhóm này có hiểu biết thực tế.", "They have practical evidence."],
        [
          "Ngân sách cần đúng người có quyền.",
          "Budget approval belongs with the designated authority.",
        ],
        [
          "Họ cung cấp và kiểm lại bằng chứng sử dụng.",
          "They contribute and validate usage evidence.",
        ],
      ],
    },
    {
      id: "exam-4-b03",
      lesson: "elicitation-04",
      prompt: [
        "Lễ tân bảo: “Em xử lý đúp lịch bằng tin nhắn.” Câu hỏi nào làm rõ thao tác?",
        "Reception says “I fix duplicate bookings by text.” Which reply clarifies the action?",
      ],
      options: [
        [
          "Chị mở giúp một ví dụ giả: gửi cho ai, có chờ trả lời trước khi sửa lịch không?",
          "Could you show a fictional example: who receives it, and do you wait for a reply before editing?",
        ],
        [
          "Vậy nhóm cần thêm phần mềm chat đúng không?",
          "So you need a new messaging app, right?",
        ],
        [
          "Em ghi là lễ tân đã xử lý tự động nhé?",
          "Can I record that reception automated it?",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Câu hỏi tìm người nhận và thứ tự thao tác.",
          "Asks for receiver and action order.",
        ],
        ["Đây là đề xuất sớm.", "This proposes a solution early."],
        [
          "Không có căn cứ cho tự động hóa.",
          "There is no evidence of automation.",
        ],
      ],
    },
    {
      id: "exam-4-b04",
      lesson: "elicitation-05",
      prompt: [
        "Bạn xem ca sáng không thấy phiếu được ghi tay. Tài liệu của ca tối lại có cột sổ tay. Kết luận nào phù hợp?",
        "Morning observation shows no paper tickets. Evening notes have a paper-register column. What conclusion fits?",
      ],
      options: [
        ["Mọi ca đã bỏ sổ tay.", "All shifts abandoned paper."],
        [
          "Cách làm ca tối cần quan sát riêng và hỏi điều kiện dùng sổ.",
          "Observe evening work separately and ask when the paper register is used.",
        ],
        ["Rút cột khỏi tài liệu ngay.", "Remove the column immediately."],
      ],
      answer: 1,
      explanations: [
        [
          "Một ca chưa đại diện cho các ca.",
          "One shift does not represent all shifts.",
        ],
        [
          "Kiểm tra giả thuyết bằng đúng nhóm và tình huống.",
          "Tests the hypothesis in the relevant group and context.",
        ],
        [
          "Tài liệu có thể mô tả một ngoại lệ còn dùng.",
          "It may describe a valid exception.",
        ],
      ],
    },
    {
      id: "exam-4-b05",
      lesson: "elicitation-06",
      prompt: [
        "Mời 30 tài xế và 10 điều phối. Có 3 tài xế, 8 điều phối trả lời. Bạn báo sao?",
        "Thirty drivers and ten dispatchers were invited. Three drivers and eight dispatchers respond. What do you report?",
      ],
      options: [
        [
          "Đủ đại diện vì 11 người trả lời.",
          "Eleven responses guarantee representation.",
        ],
        ["Bỏ ý của tài xế.", "Discard the driver responses."],
        [
          "Tách 3/30 và 8/10, hỏi tiếp tài xế trước khi kết luận chung.",
          "Report 3/30 and 8/10 separately and follow up with drivers.",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Phản hồi chênh nhiều giữa nhóm.",
          "Response differs sharply by group.",
        ],
        [
          "Có ít ý vẫn nên giữ và ghi giới hạn.",
          "Retain their input and state its limits.",
        ],
        [
          "Các mẫu số làm rõ chỗ thiếu bằng chứng.",
          "Denominators show where evidence is missing.",
        ],
      ],
    },
    {
      id: "exam-4-b06",
      lesson: "elicitation-07",
      prompt: [
        "Trong workshop, năm người thích chạy ngay, nhưng người giữ máy in nói chưa thử nhãn. Bạn ghi gì?",
        "Five workshop participants want immediate rollout, but the printer owner says labels are untested. What do you record?",
      ],
      options: [
        [
          "Ghi phiếu ủng hộ và việc thử nhãn còn mở, xin người được quyền chốt sau khi có kết quả.",
          "Record the vote and open label test, then ask the decision owner after results are available.",
        ],
        ["Duyệt triển khai theo đa số.", "Approve deployment by majority."],
        [
          "Xóa phiếu vì chưa thử.",
          "Delete the votes because testing is incomplete.",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Ý kiến và điều kiện duyệt có vai trò riêng.",
          "Preferences and approval criteria serve different purposes.",
        ],
        [
          "Phiếu không tự xác lập thẩm quyền.",
          "Votes alone do not confer authority.",
        ],
        [
          "Có thể giữ sở thích và ghi điểm chưa rõ.",
          "Preferences can be preserved alongside uncertainty.",
        ],
      ],
    },
    {
      id: "exam-4-b07",
      lesson: "elicitation-09",
      prompt: [
        "Thu ngân muốn mọi nhân viên hoàn tiền để bớt tắc quầy, quản lý lo không đối soát được. Đề xuất nào giúp chốt?",
        "Cashiers want everyone to issue refunds to reduce queues, while management worries about reconciliation. What proposal supports a decision?",
      ],
      options: [
        [
          "Giữ câu “hoàn tiền nhanh và an toàn”.",
          "Keep “fast and safe refunds.”",
        ],
        [
          "So ngưỡng và thời gian chờ với các cách duyệt; ghi nhật ký cần có và người chốt.",
          "Compare limits and waiting times across approval options, with audit evidence and an approver.",
        ],
        [
          "Cứ cho phép tất cả vì đông khách.",
          "Grant access to everyone because it is busy.",
        ],
      ],
      answer: 1,
      explanations: [
        [
          "Chưa có cách đo hay kiểm thử.",
          "It does not provide a measure or test.",
        ],
        [
          "Giúp trao đổi dựa trên hệ quả có thể đánh giá.",
          "It makes trade-offs assessable.",
        ],
        [
          "Chưa xử lý nhu cầu đối soát.",
          "It leaves reconciliation unresolved.",
        ],
      ],
    },
  ],
];
