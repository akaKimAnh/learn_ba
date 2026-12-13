import type { Item } from "./level-zero-exam";

export const careerExamForms: Item[][] = [
  [
    {
      id: "exam-14-a01",
      lesson: "career-01",
      prompt: [
        "Ứng viên chỉ từng làm bài tập kiểm ca đặt lịch. Bằng chứng nào phù hợp khi ứng tuyển Fresher?",
        "A candidate has only tested bookings in a course project. Which evidence fits a Fresher application?",
      ],
      options: [
        [
          "Ghi đã quản lý vận hành nhiều năm",
          "Claim years of operational ownership",
        ],
        [
          "Nêu ca giả lập, vai cá nhân và tệp kiểm thử",
          "State the fictional case, personal role and test artifact",
        ],
        [
          "Chỉ liệt kê các chứng chỉ muốn lấy",
          "List certifications they hope to earn",
        ],
      ],
      answer: 1,
      explanations: [
        [
          "Tạo khẳng định không có bằng chứng.",
          "Invents unsupported experience.",
        ],
        [
          "Phạm vi đóng góp và sản phẩm đều kiểm được.",
          "Contribution and evidence are verifiable.",
        ],
        [
          "Dự định học không mô tả việc đã làm.",
          "Intent is not completed work.",
        ],
      ],
    },
    {
      id: "exam-14-a02",
      lesson: "career-03",
      prompt: [
        "Nhà tuyển dụng chỉ đọc một trang đầu hồ sơ. Bạn đặt gì trước?",
        "A reviewer opens only the first portfolio page. What should appear first?",
      ],
      options: [
        [
          "Bối cảnh, vai của bạn và một quyết định có đường dẫn tới bằng chứng",
          "Context, your role and a decision linked to evidence",
        ],
        ["Toàn bộ bản ghi trao đổi thô", "The complete unedited transcript"],
        ["Một lưới biểu tượng công cụ", "A grid of tool logos"],
      ],
      answer: 0,
      explanations: [
        [
          "Giúp người xem kiểm mục tiêu và việc đã làm.",
          "Gives the reviewer a decision they can verify.",
        ],
        [
          "Dữ liệu thô cần lọc và phụ thuộc vào quyền chia sẻ.",
          "Raw data requires filtering and permission.",
        ],
        [
          "Logo không chỉ ra năng lực.",
          "Logos do not substantiate capability.",
        ],
      ],
    },
    {
      id: "exam-14-a03",
      lesson: "career-04",
      prompt: [
        "Trong câu STAR, phần kết quả của bạn chỉ có hai buổi quan sát. Khi được hỏi hiệu quả cả quý, trả lời gì?",
        "Your STAR result covers two observed shifts. Asked about quarterly effectiveness, what do you say?",
      ],
      options: [
        ["Cả quý chắc chắn đạt", "The entire quarter certainly met the goal"],
        ["Không cần nêu mốc quan sát", "Omit the observation window"],
        [
          "Nêu điều đo ở hai buổi và cách sẽ theo dõi theo quý",
          "Report what the two shifts showed and how you would measure the quarter",
        ],
      ],
      answer: 2,
      explanations: [
        ["Không có đủ dữ liệu cả quý.", "Quarterly evidence is missing."],
        [
          "Mốc là điều kiện diễn giải kết quả.",
          "The observation window bounds the claim.",
        ],
        [
          "Giữ được bằng chứng và nêu việc kiểm tiếp.",
          "Preserves evidence and proposes verification.",
        ],
      ],
    },
    {
      id: "exam-14-a04",
      lesson: "career-05",
      prompt: [
        "Màn hình mua vé đơ sau khi khách bấm thêm vé. Bạn phân tích ca thử lại thế nào?",
        "A ticket screen stalls after submission. How do you analyze a retry?",
      ],
      options: [
        [
          "Tra mã lần gửi hoặc gửi lại cùng mã; kiểm số bản ghi và phản hồi",
          "Look up the attempt or reuse its reference; verify records and response",
        ],
        [
          "Tạo mã yêu cầu mới mỗi lần bấm",
          "Generate a new request ID for every tap",
        ],
        [
          "Báo thất bại ngay vì chưa có phản hồi",
          "Report a failure immediately because there was no reply",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Thử được ca mất phản hồi sau khi đã ghi.",
          "Covers a lost response after a completed write.",
        ],
        ["Có thể nhân đôi nghiệp vụ.", "Risks duplicate business actions."],
        ["Chưa biết kết quả phía máy chủ.", "The server outcome is unknown."],
      ],
    },
    {
      id: "exam-14-a05",
      lesson: "career-07",
      prompt: [
        "Đội nhận email làm ở hai múi giờ. Cần nhờ họ duyệt phạm vi trước ngày 15 tháng 8. Cách viết nào rõ nhất?",
        "Email recipients work in two zones. Which request clearly asks for scope approval before the 15 August cutoff?",
      ],
      options: [
        ["Please check soon.", "Please check soon."],
        [
          "Could the scope owner confirm the pilot boundary by 4 p.m. ICT on 14 August?",
          "Could the scope owner confirm the pilot boundary by 4 p.m. ICT on 14 August?",
        ],
        [
          "Please send your thoughts by closing.",
          "Please send your thoughts by closing.",
        ],
      ],
      answer: 1,
      explanations: [
        ["Chưa nói việc chốt và hạn.", "Missing decision and deadline."],
        [
          "Nêu đầu mối, nội dung, ngày, giờ và múi giờ.",
          "Specifies owner, decision, date, time and zone.",
        ],
        [
          "Closing có thể khác nhau giữa các đội.",
          "Closing time differs across teams.",
        ],
      ],
    },
    {
      id: "exam-14-a06",
      lesson: "career-09",
      prompt: [
        "Khách nhận hai vé ghế C05 nhưng một vé cho suất thứ Sáu, vé kia thứ Bảy. Điều nào xác định được?",
        "A guest has two C05 tickets, one for Friday and one for Saturday. What can be established?",
      ],
      options: [
        [
          "Đã bán trùng vì cùng ghế",
          "Duplicate sale because the seat label matches",
        ],
        [
          "Quầy chắc đã dùng bảng chậm cập nhật",
          "The counter certainly used a stale sheet",
        ],
        [
          "Hai vé thuộc hai cặp suất–ghế, cần cùng suất mới xác định trùng",
          "The tickets belong to two screening-seat pairs; duplication needs a shared screening",
        ],
      ],
      answer: 2,
      explanations: [
        ["Số ghế lặp giữa các suất.", "Seat labels repeat across screenings."],
        ["Chưa có bằng chứng cho nguyên nhân.", "Causation is unsupported."],
        ["Dùng đúng khóa nghiệp vụ.", "Uses the correct business key."],
      ],
    },
    {
      id: "exam-14-a07",
      lesson: "career-11",
      prompt: [
        "Quầy phát hiện khoản thu không có người xử lý. Kế hoạch thử hiện tại nêu đây là điều kiện dừng. BA giúp việc gì ngay?",
        "The counter finds an unowned payment and the pilot defines it as a stop condition. What does the BA support first?",
      ],
      options: [
        [
          "Chuyển đúng đầu mối dừng thử, bảo toàn mã và phân công tra",
          "Notify the pause owner, preserve identifiers and assign reconciliation",
        ],
        ["Chờ phát hành báo cáo cuối tháng", "Wait for month-end reporting"],
        [
          "Sửa nội dung phản hồi để khách tưởng đã có vé",
          "Change the message to suggest the customer already has a ticket",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Giữ dấu vết và xử lý theo tiêu chí đã định.",
          "Preserves evidence and follows agreed conditions.",
        ],
        ["Sự cố đang ảnh hưởng vận hành.", "Operational risk is current."],
        [
          "Thông báo sẽ sai trạng thái.",
          "The message would misrepresent state.",
        ],
      ],
    },
    {
      id: "exam-14-a08",
      lesson: "career-12",
      prompt: [
        "Sau thử nghiệm giả lập, vé đúng hết nhưng chỉ 20 trong 60 khách có hai mốc chờ. Bạn báo gì?",
        "A fictional pilot issued correct tickets but only 20 of 60 guests have complete wait timestamps. What should be reported?",
      ],
      options: [
        [
          "Thời gian chờ của toàn bộ 60 người là như của 20 người",
          "Assign the 20 observed waits to all 60 guests",
        ],
        [
          "Báo kết quả vé và số đo chờ trên 20 lượt, nêu phần thiếu",
          "Report ticket results and measured waits for 20, with missingness",
        ],
        [
          "Lấy số ghế làm mẫu số cho trung vị",
          "Use the number of seats as the median population",
        ],
      ],
      answer: 1,
      explanations: [
        ["Không có cơ sở suy rộng ngay.", "Extrapolation is unsubstantiated."],
        [
          "Tách kết quả và giới hạn thu thập.",
          "Separates outcomes and evidence limitations.",
        ],
        [
          "Thời gian chờ gắn với lượt người, không phải ghế.",
          "Waits are observed for people, not seats.",
        ],
      ],
    },
  ],
  [
    {
      id: "exam-14-b01",
      lesson: "career-02",
      prompt: [
        "Ứng viên viết CV về dự án đặt tour giả lập. Câu nào thể hiện được việc đã làm?",
        "A candidate writes about a fictional tour-booking project. Which CV statement demonstrates completed work?",
      ],
      options: [
        ["Thành thạo tất cả phương pháp BA", "Expert in all BA methods"],
        ["Chịu trách nhiệm điều hành công ty lữ hành", "Ran a travel company"],
        [
          "Mô hình hóa đổi lịch, viết ba tiêu chí và đính bản tự kiểm",
          "Modeled rescheduling, wrote three acceptance criteria and attached a self-review",
        ],
      ],
      answer: 2,
      explanations: [
        ["Không có ví dụ để kiểm chứng.", "No example to verify."],
        ["Phóng đại vai trò giả lập.", "Overstates the simulation role."],
        [
          "Nêu hành động, sản phẩm và giới hạn.",
          "Gives action, artifact and scope.",
        ],
      ],
    },
    {
      id: "exam-14-b02",
      lesson: "career-06",
      prompt: [
        "Một quầy nhận đồ đề nghị mua máy tự phục vụ vì hàng dài. Bạn hỏi gì trước?",
        "A returns desk proposes self-service because of long lines. What do you ask first?",
      ],
      options: [
        [
          "Thời gian chờ tính từ lúc nào, bước nào hay dồn nhất?",
          "When does the wait start and which step accumulates work?",
        ],
        ["Màn hình máy màu gì?", "What color should the screen be?"],
        ["Có thể mua ba máy không?", "Can we buy three kiosks?"],
      ],
      answer: 0,
      explanations: [
        [
          "Làm rõ đo và điểm nghẽn trước khi chọn giải pháp.",
          "Defines the measure and possible bottleneck.",
        ],
        ["Chi tiết thiết kế quá sớm.", "Premature design detail."],
        ["Số lượng chưa có cơ sở.", "The quantity has no basis."],
      ],
    },
    {
      id: "exam-14-b03",
      lesson: "career-08",
      prompt: [
        "Bạn sửa câu trả lời sau góp ý nhưng vẫn dùng đúng đề cũ. Cách kiểm tốt hơn là gì?",
        "After feedback you revise an answer to the same prompt. How do you check transfer?",
      ],
      options: [
        [
          "Dùng đề khác, giữ nguyên tiêu chí và so đoạn cụ thể",
          "Try a different prompt using the same rubric and compare concrete excerpts",
        ],
        [
          "Tăng thời gian chuẩn bị và đọc lại mẫu",
          "Increase prep time and reread the model",
        ],
        [
          "Xin người nghe cho điểm cao hơn",
          "Ask the listener for a higher score",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Thử được áp dụng sang ca mới và xem chỗ cải thiện.",
          "Checks transfer and observable improvement.",
        ],
        ["Chưa tạo một tình huống mới.", "Does not introduce a new situation."],
        ["Điểm không thay cho bằng chứng.", "A score cannot replace evidence."],
      ],
    },
    {
      id: "exam-14-b04",
      lesson: "career-09",
      prompt: [
        "Hồ sơ có lời nhân viên rằng quầy thường bán khi mất mạng, nhưng chưa có quyết định cho kỳ thử. Ghi gì?",
        "A clerk says the counter often sells during outages, but no pilot rule is approved. What belongs in the brief?",
      ],
      options: [
        [
          "Quy tắc đã duyệt vì nhân viên nói đang làm",
          "Approved because the clerk says it happens",
        ],
        [
          "Hiện trạng theo lời kể; cần nhật ký và người duyệt chính sách",
          "Reported practice; verify against logs and identify the policy owner",
        ],
        ["Xóa hẳn tình huống khỏi hồ sơ", "Remove the outage entirely"],
      ],
      answer: 1,
      explanations: [
        ["Lời kể không phải phê duyệt.", "A report is not authorization."],
        [
          "Giữ bằng chứng và câu hỏi quyết định riêng.",
          "Preserves observed practice and open decisions separately.",
        ],
        ["Ca mất mạng ảnh hưởng cách phục vụ.", "Outages affect service."],
      ],
    },
    {
      id: "exam-14-b05",
      lesson: "career-10",
      prompt: [
        "Vé đã hủy ở phòng A, ghế D01 vẫn đang giữ ở phòng B cho suất khác. Bạn ghi dữ liệu như thế nào?",
        "A ticket was canceled for D01 in room A, but D01 is held for a different screening in room B. How should this be modeled?",
      ],
      options: [
        ["Hủy mọi trạng thái D01", "Clear every state for D01"],
        [
          "Đổi số ghế phòng B để khỏi trùng",
          "Renumber room B to avoid the apparent overlap",
        ],
        [
          "Lưu hai cặp suất–ghế, cập nhật đúng vé và lượt giữ",
          "Track two screening-seat pairs and update the relevant ticket and hold",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Tên ghế không xác định suất.",
          "Seat labels do not identify screenings.",
        ],
        [
          "Đổi nhãn không xử lý quan hệ dữ liệu.",
          "Renaming does not fix data relationships.",
        ],
        [
          "Mỗi thay đổi có đúng đối tượng và phạm vi.",
          "Each action targets the correct entity.",
        ],
      ],
    },
    {
      id: "exam-14-b06",
      lesson: "career-10",
      prompt: [
        "Trong phép thử 40 yêu cầu, 36 trong 2 giây và bốn hết thời gian chờ. NFR cần ít nhất 38. Kết luận nào đúng?",
        "In 40 attempts, 36 return within two seconds and four time out. The NFR needs 38. What is correct?",
      ],
      options: [
        [
          "Chưa đạt, ghi 36/40 và điều kiện thử",
          "Not met, record 36/40 and test conditions",
        ],
        [
          "Đạt 100% nếu không tính bốn lần hết thời gian",
          "Meets 100% if timeouts are dropped",
        ],
        [
          "Chưa đủ vì phải đổi mẫu sang số ghế",
          "Change the denominator to number of seats",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Hết thời gian chờ vẫn nằm trong mẫu.",
          "Timeouts stay in the population.",
        ],
        [
          "Loại ca lỗi làm lệch kết quả.",
          "Excluding failures biases the result.",
        ],
        ["NFR này đo yêu cầu, không đo ghế.", "Measures requests, not seats."],
      ],
    },
    {
      id: "exam-14-b07",
      lesson: "career-11",
      prompt: [
        "Cổng gửi hai lần cùng mã khoản thu đã tạo vé. Bản thử phải kiểm gì?",
        "The provider repeats a confirmation after a ticket was issued. What must the pilot verify?",
      ],
      options: [
        [
          "Hai vé cùng ghế được tạo để khách tự chọn",
          "Two tickets are issued for the customer to choose from",
        ],
        [
          "Cùng mã vé cũ, một bản ghi vé và không phát sinh hoàn tiền",
          "Same issued reference, one ticket record and no refund",
        ],
        ["Vé cũ tự hủy rồi bán tiếp", "Cancel the old ticket and resell"],
      ],
      answer: 1,
      explanations: [
        [
          "Phát lại có thể nhân đôi vé.",
          "Repetition could duplicate the ticket.",
        ],
        [
          "Khớp quy tắc ứng xử với thông báo lặp.",
          "Matches repeat-event behavior.",
        ],
        [
          "Chưa có lý do hủy vé đã chốt.",
          "No justification to cancel a confirmed ticket.",
        ],
      ],
    },
    {
      id: "exam-14-b08",
      lesson: "career-12",
      prompt: [
        "Người xem muốn biết bạn có thể bàn giao độc lập đến đâu. Câu nào phù hợp?",
        "A reviewer asks what you can hand over independently. Which answer fits the evidence?",
      ],
      options: [
        [
          "Có thể dẫn hồ sơ, người nhận và ca kiểm; nêu phần chỉ mới mô phỏng",
          "Walk through evidence, owners and tests, and state what was simulated",
        ],
        [
          "Có thể cam kết làm Middle BA ngay",
          "Promise immediate readiness as a Middle BA",
        ],
        [
          "Chỉ đọc điểm tự chấm, không cho xem sản phẩm",
          "Read out a self-score without artifacts",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Cho phép tra bằng chứng và giới hạn.",
          "Supports verification and limits claims.",
        ],
        [
          "Một dự án học không xác nhận chức danh.",
          "One training project does not establish job level.",
        ],
        [
          "Điểm tự chấm không thay sản phẩm.",
          "Self-ratings do not replace work samples.",
        ],
      ],
    },
  ],
];
