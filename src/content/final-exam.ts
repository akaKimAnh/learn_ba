import type { Item } from "./level-zero-exam";

export const finalExamForms: Item[][] = [
  [
    {
      id: "exam-final-a01",
      lesson: "it-07",
      prompt: [
        "Thư viện Cỏ Mực cho tra tình trạng sách bằng ứng dụng. Nội dung nào thuộc thỏa thuận API?",
        "Co Muc Library exposes availability to its app. What belongs in the API agreement?",
      ],
      options: [
        [
          "Mã cuốn nhận vào, trạng thái trả về và lỗi khi mã lạ",
          "Input copy ID, returned state and error for an unknown ID",
        ],
        ["Phông chữ của nhãn còn sách", "Typeface for the Available label"],
        ["Màu mặt lưng điện thoại", "Phone case color"],
      ],
      answer: 0,
      explanations: [
        [
          "Chỉ rõ thông tin trao đổi và hành vi lỗi.",
          "Specifies exchanged data and error behavior.",
        ],
        ["Đây là trình bày giao diện.", "That is interface presentation."],
        [
          "Không thay đổi hợp đồng phần mềm.",
          "Does not affect the software contract.",
        ],
      ],
    },
    {
      id: "exam-final-a02",
      lesson: "ba-05",
      prompt: [
        "Ai nên duyệt quy tắc gia hạn và ai giúp xác minh cách áp dụng tại Cỏ Mực?",
        "Who should approve renewal policy and who can validate how it works at Co Muc?",
      ],
      options: [
        ["Kỹ sư tự chốt và tự kiểm", "Engineering alone decides and validates"],
        [
          "Chủ chính sách duyệt; thủ thư và người mượn góp bằng chứng",
          "Policy owner approves; librarians and borrowers contribute evidence",
        ],
        ["Chỉ người có số thẻ đầu tiên duyệt", "The first cardholder approves"],
      ],
      answer: 1,
      explanations: [
        ["Cần người có quyền chốt nghiệp vụ.", "Policy authority matters."],
        [
          "Tách quyền quyết khỏi kinh nghiệm sử dụng.",
          "Separates decision authority from operational evidence.",
        ],
        [
          "Số thẻ không trao quyền duyệt.",
          "A card number does not confer approval authority.",
        ],
      ],
    },
    {
      id: "exam-final-a03",
      lesson: "delivery-06",
      prompt: [
        "Sau một Sprint, thủ thư thử bản gia hạn và nhận thấy chưa báo khi sách có người chờ. Sự kiện nào phù hợp để cùng xem sản phẩm và chỉnh hướng sắp tới?",
        "After a Sprint, librarians test renewal and notice missing hold notices. Which event fits product inspection and future adaptation?",
      ],
      options: [
        ["Daily Scrum", "Daily Scrum"],
        ["Sprint Retrospective", "Sprint Retrospective"],
        ["Sprint Review", "Sprint Review"],
      ],
      answer: 2,
      explanations: [
        [
          "Đây là dịp Developers xem tiến độ tới Sprint Goal và điều chỉnh kế hoạch.",
          "Developers inspect progress toward the Sprint Goal and adjust their plan.",
        ],
        [
          "Tập trung cải thiện cách Scrum Team làm việc.",
          "This focuses on improving how the Scrum Team works.",
        ],
        [
          "Phù hợp để xem kết quả, tác động và hướng tiếp theo với bên liên quan.",
          "Fits inspecting the outcome and adapting with stakeholders.",
        ],
      ],
    },
    {
      id: "exam-final-a04",
      lesson: "thinking-05",
      prompt: [
        "48/200 lượt tra sách phải hỏi lại ở quầy. Chỉ tiêu thử nào có thể đo?",
        "48 of 200 lookups require a follow-up at the desk. Which pilot target is measurable?",
      ],
      options: [
        [
          "Trong tháng thử, tối đa 15% lượt tra sách cần hỏi lại; giữ cách đếm và khung giờ tương đương",
          "In the trial month, at most 15% of lookups require a desk follow-up, with comparable counts and hours",
        ],
        ["Làm hệ thống thân thiện hơn ngay", "Make the system friendlier now"],
        ["Bổ sung một nút lên trang đầu", "Add a button to the home page"],
      ],
      answer: 0,
      explanations: [
        [
          "Có tỷ lệ, hạn và phạm vi so sánh.",
          "Specifies rate, period and comparability.",
        ],
        ["Chưa có cách đo.", "Has no measurement."],
        [
          "Nêu phương án, chưa phải kết quả.",
          "Describes a solution, not an outcome.",
        ],
      ],
    },
    {
      id: "exam-final-a05",
      lesson: "elicitation-05",
      prompt: [
        "Thủ thư nói luôn nhận sách trả trước khi cập nhật trạng thái. Bạn kiểm hiện trạng bằng cách nào?",
        "A librarian says returns always precede inventory updates. How would you validate the current process?",
      ],
      options: [
        [
          "Dùng câu trả lời làm quy tắc duy nhất",
          "Use the assertion as the sole rule",
        ],
        [
          "Quan sát vài lượt thường và ngoại lệ, so giờ nhận với nhật ký cập nhật",
          "Observe normal and exception returns and compare handover and update logs",
        ],
        [
          "Chỉ xem thiết kế quy trình tương lai",
          "Inspect only the proposed flow",
        ],
      ],
      answer: 1,
      explanations: [
        [
          "Chưa kiểm được khác biệt theo ca và ngoại lệ.",
          "Does not check shifts and exceptions.",
        ],
        [
          "Kết hợp quan sát và bằng chứng nghiệp vụ.",
          "Combines observation with operational evidence.",
        ],
        [
          "Không cho biết hệ thống thực tế làm gì hôm nay.",
          "Does not establish present behavior.",
        ],
      ],
    },
    {
      id: "exam-final-a06",
      lesson: "requirements-03",
      prompt: [
        "Cỏ Mực nói “cần nhập dữ liệu trước 1/9”, “tối đa hai lần gia hạn”, “tệp nguồn sẽ có mã cuốn”. Mệnh đề cuối thuộc loại gì khi chưa kiểm tệp?",
        "Co Muc states a 1 September import deadline, a two-renewal cap and that source files contain copy IDs. What is the last claim until checked?",
      ],
      options: [
        ["Quy tắc gia hạn", "Renewal rule"],
        ["Yêu cầu hiệu năng", "Performance requirement"],
        ["Giả định cần xác minh", "Assumption to verify"],
      ],
      answer: 2,
      explanations: [
        [
          "Giới hạn gia hạn là quy tắc, khác dữ liệu đầu vào.",
          "Renewal limits differ from assumptions about input data.",
        ],
        ["Không đo tốc độ hoặc tải.", "It sets no speed or load measure."],
        [
          "Kế hoạch nhập phụ thuộc vào đặc điểm chưa xác nhận.",
          "Import planning depends on an unconfirmed condition.",
        ],
      ],
    },
    {
      id: "exam-final-a07",
      lesson: "process-08",
      prompt: [
        "Thư viện yêu cầu một đơn vị vận chuyển độc lập đến lấy thùng sách. Nối hai participant riêng trong BPMN bằng gì?",
        "A separate courier participant picks up a crate. Which BPMN connector communicates across the two participants?",
      ],
      options: [
        [
          "Message flow cho yêu cầu và xác nhận",
          "Use message flow for request and acknowledgment",
        ],
        [
          "Sequence flow băng qua hai pool",
          "Run sequence flow across both pools",
        ],
        [
          "Lane của thư viện có tên đơn vị vận chuyển",
          "Rename a library lane to represent the courier",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Hai participant trao đổi qua message flow.",
          "Separate participants communicate by message flow.",
        ],
        [
          "Sequence flow không nối qua biên pool.",
          "Sequence flow stays within a pool.",
        ],
        [
          "Một lane không thay được participant ngoài.",
          "A lane is not a separate participant.",
        ],
      ],
    },
    {
      id: "exam-final-a08",
      lesson: "system-10",
      prompt: [
        "Một đầu sách có ba bản in; hai bản đang được mượn. Khóa của bản mượn cần nối tới đâu?",
        "A title has three physical copies, of which two are on loan. What should each loan identify?",
      ],
      options: [
        ["Tên đầu sách là đủ", "Title text alone"],
        ["Mã bản sách cụ thể", "The specific physical copy ID"],
        ["Số người đọc hiện có", "Current number of readers"],
      ],
      answer: 1,
      explanations: [
        [
          "Tên đầu sách không phân biệt các bản.",
          "Title does not distinguish copies.",
        ],
        [
          "Theo dõi được chính xác bản nào được mượn.",
          "Identifies the exact item on loan.",
        ],
        [
          "Đây là số đếm không nhận diện được bản.",
          "A count cannot identify a copy.",
        ],
      ],
    },
    {
      id: "exam-final-a09",
      lesson: "doc-07",
      prompt: [
        "Yêu cầu gửi lời nhắc đã đổi hạn từ 24 sang 48 giờ. RTM giúp bạn tìm việc nào ngay?",
        "A reminder time changes from 24 to 48 hours. What does the RTM help locate?",
      ],
      options: [
        ["Thể loại của sách nhắc đầu tiên", "Genre of the first reminded book"],
        ["Màu biểu tượng báo nhắc", "Reminder icon color"],
        [
          "Tiêu chí và ca kiểm nối với yêu cầu thay đổi",
          "Criteria and tests linked to the changed requirement",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Không phải quan hệ truy vết của thay đổi.",
          "Unrelated to traceability for the change.",
        ],
        [
          "Cần bằng chứng yêu cầu thiết kế bị tác động trước.",
          "Relevant only if linked design is affected.",
        ],
        [
          "Cho biết dữ liệu, kỳ vọng hoặc kết quả nào cần kiểm lại.",
          "Identifies criteria, tests and evidence needing revision.",
        ],
      ],
    },
    {
      id: "exam-final-a10",
      lesson: "tech-11",
      prompt: [
        "BA muốn tìm cả bản sách chưa từng có dòng mượn. Cách nối nào giữ được các bản đó?",
        "A BA needs to include copies with no loan rows. Which join preserves them?",
      ],
      options: [
        [
          "LEFT JOIN từ bản sách sang lượt mượn",
          "LEFT JOIN from copies to loans",
        ],
        [
          "INNER JOIN giữa bản sách với lượt mượn",
          "INNER JOIN copies with loans",
        ],
        ["Chỉ đọc bảng lượt mượn", "Query only the loans table"],
      ],
      answer: 0,
      explanations: [
        [
          "Giữ hàng bên trái kể cả khi không có hàng khớp.",
          "Preserves left rows without a match.",
        ],
        [
          "Bỏ các bản không có lượt khớp.",
          "Drops copies without matching loans.",
        ],
        [
          "Bảng này không có bản chưa mượn.",
          "It contains no never-borrowed copies.",
        ],
      ],
    },
    {
      id: "exam-final-a11",
      lesson: "ux-08",
      prompt: [
        "Người dùng chỉ dùng bàn phím không chọn được nút xác nhận gia hạn. Đội nên làm gì để xác minh?",
        "A keyboard-only user cannot activate Renew. How should the team verify?",
      ],
      options: [
        ["Kiểm bố cục bằng ảnh chụp cố định", "Review a static screenshot"],
        [
          "Đi hết luồng bằng phím Tab và phím kích hoạt, quan sát tiêu điểm, sửa rồi thử lại",
          "Walk the flow with Tab and activation keys, inspect focus, fix and rerun",
        ],
        [
          "Đọc phản hồi của một người dùng chuột",
          "Read feedback from one mouse user",
        ],
      ],
      answer: 1,
      explanations: [
        [
          "Ảnh tĩnh không cho thấy thao tác và thứ tự tiêu điểm.",
          "A screenshot does not show interaction and focus order.",
        ],
        [
          "Thử đúng cách sử dụng và kiểm lại sau sửa.",
          "Exercises the affected mode and verifies remediation.",
        ],
        [
          "Không tái tạo được điều kiện lỗi.",
          "Does not reproduce the affected conditions.",
        ],
      ],
    },
    {
      id: "exam-final-a12",
      lesson: "test-04",
      prompt: [
        "Gia hạn được phép tối đa 14 ngày, số ngày nguyên dương. Bộ test nào kiểm ngay quanh giới hạn trên?",
        "Renewals allow up to 14 whole positive days. What tests the upper boundary?",
      ],
      options: [
        ["1, 4, 6", "1, 4, 6"],
        ["3 và 20", "3 and 20"],
        ["13, 14, 15", "13, 14, 15"],
      ],
      answer: 2,
      explanations: [
        ["Các giá trị đều xa biên trên.", "All are away from the upper limit."],
        [
          "Có ca ngoài nhưng không sát biên.",
          "Contains an invalid value but misses the boundary.",
        ],
        [
          "Có trước biên, sát biên và ngay sau biên.",
          "Covers just below, at and just beyond the limit.",
        ],
      ],
    },
    {
      id: "exam-final-a13",
      lesson: "project-07",
      prompt: [
        "Trước khi chạy thử, thư viện xin mở gia hạn cho tài khoản chưa xác minh. BA chuẩn bị gì trước khi chốt?",
        "Before the pilot the library requests renewals for unverified accounts. What should the BA prepare?",
      ],
      options: [
        [
          "Đánh giá rủi ro, tác động đến quy tắc và ca kiểm, rồi xin chủ phạm vi quyết",
          "Assess risks and effects on rules and tests, then ask the scope owner to decide",
        ],
        [
          "Sửa giao diện theo đề nghị và coi đã được duyệt",
          "Change the screen and assume approval",
        ],
        [
          "Ghi tài khoản nào vào danh sách thật để thử nhanh",
          "Add a real customer to trial data",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Tạo căn cứ để duyệt và cập nhật hồ sơ.",
          "Builds decision evidence and supports record updates.",
        ],
        ["Thay đổi chưa đánh giá.", "The impact is unassessed."],
        [
          "Cần dữ liệu giả phù hợp và quyết định quyền.",
          "Use appropriate synthetic data and resolve policy authority.",
        ],
      ],
    },
    {
      id: "exam-final-a14",
      lesson: "advanced-08",
      prompt: [
        "Sau thử, người đến quầy ít đi nhưng lượt hỗ trợ qua điện thoại tăng mạnh. Báo cáo nên làm gì?",
        "After the pilot desk visits fell, but phone assistance increased sharply. What should the report do?",
      ],
      options: [
        ["Chỉ báo số đẹp ở quầy", "Report only the favorable desk result"],
        [
          "Đo từng kênh, so tổng công sức và hỏi có phải việc bị chuyển kênh không",
          "Measure both channels and check whether effort moved across channels",
        ],
        [
          "Kết luận mọi khách đều thích bản mới",
          "Conclude that all visitors prefer it",
        ],
      ],
      answer: 1,
      explanations: [
        [
          "Che khuất gánh nặng có thể chuyển nơi.",
          "Hides shifted support effort.",
        ],
        [
          "Kiểm giá trị chung và tác dụng phụ.",
          "Checks overall value and side effects.",
        ],
        [
          "Không có bằng chứng cho sở thích toàn bộ mẫu.",
          "Does not establish universal preference.",
        ],
      ],
    },
    {
      id: "exam-final-a15",
      lesson: "career-12",
      prompt: [
        "Bạn giới thiệu bài Cỏ Mực khi ứng tuyển. Phương án nào rõ về nguồn gốc và đóng góp?",
        "How should you describe Co Muc during an interview?",
      ],
      options: [
        [
          "Dự án thật đã làm cho thư viện",
          "A live client project for the library",
        ],
        ["Chỉ trình bày điểm trắc nghiệm", "Show only the quiz result"],
        [
          "Bài mô phỏng, có quyết định cá nhân nối đến yêu cầu, kiểm thử và giới hạn",
          "A simulation with a personal decision traced to requirements, tests and limitations",
        ],
      ],
      answer: 2,
      explanations: [
        ["Cỏ Mực là hư cấu.", "Co Muc is fictional."],
        [
          "Điểm không cho thấy hồ sơ làm ra.",
          "A score alone does not show work.",
        ],
        [
          "Người xem hiểu bối cảnh, việc cá nhân và chất lượng bằng chứng.",
          "Makes provenance, contribution and evidence visible.",
        ],
      ],
    },
  ],
  [
    {
      id: "exam-final-b01",
      lesson: "it-04",
      prompt: [
        "Tại kho Rặng Sấu, nhân viên xem lịch mượn máy từ 5 máy tính. Nơi nào nên cung cấp trạng thái dùng chung?",
        "At Rang Sau Equipment Depot five computers show loan schedules. Where should shared state come from?",
      ],
      options: [
        [
          "Máy chủ phục vụ cả 5 máy khách",
          "The server that serves all five clients",
        ],
        ["Một ảnh chụp trên từng máy", "A screenshot on each machine"],
        ["Bàn phím của nhân viên cuối cùng", "The last clerk's keyboard"],
      ],
      answer: 0,
      explanations: [
        [
          "Một nguồn chung có thể trả trạng thái giữa các máy.",
          "One shared source can provide current state across clients.",
        ],
        [
          "Ảnh riêng dễ cũ và không thể xác nhận.",
          "Individual snapshots can go stale.",
        ],
        [
          "Thiết bị nhập không phải nơi cung cấp trạng thái.",
          "An input device is not authoritative state.",
        ],
      ],
    },
    {
      id: "exam-final-b02",
      lesson: "ba-09",
      prompt: [
        "Khi nộp bài mẫu Rặng Sấu, trên ảnh chụp có số điện thoại của người mượn thật. Làm gì?",
        "A Rang Sau sample screenshot contains a real borrower's phone number. What should you do?",
      ],
      options: [
        [
          "Đăng lên vì chỉ hiện một phần số",
          "Share because only part of the number is shown",
        ],
        [
          "Thay dữ liệu giả hoặc che an toàn trước khi dùng",
          "Replace with synthetic data or securely redact before use",
        ],
        [
          "Chuyển ảnh sang PDF và giữ nguyên",
          "Convert the image to PDF unchanged",
        ],
      ],
      answer: 1,
      explanations: [
        [
          "Một phần thông tin vẫn có thể nhận diện khi kết hợp.",
          "Partial information can still help identify someone.",
        ],
        [
          "Bảo vệ dữ liệu thật và vẫn minh họa được tình huống.",
          "Protects personal data and keeps the example usable.",
        ],
        [
          "Đổi định dạng không bỏ thông tin.",
          "File conversion does not remove data.",
        ],
      ],
    },
    {
      id: "exam-final-b03",
      lesson: "delivery-09",
      prompt: [
        "Bảng Kanban có bốn việc đang phân tích, bằng mức giới hạn bốn. Đội nên làm gì với yêu cầu mới?",
        "A Kanban board has four analysis items and a WIP limit of four. What should happen to a new request?",
      ],
      options: [
        [
          "Đưa vào phân tích ngay rồi sửa số cho đẹp",
          "Start it now and edit the count later",
        ],
        [
          "Hủy việc lâu nhất dù chưa biết ảnh hưởng",
          "Cancel the oldest item without assessing impact",
        ],
        [
          "Giữ trong hàng chờ, hỗ trợ gỡ việc đang mắc rồi kéo tiếp khi có chỗ",
          "Queue it, help unblock active work and pull when there is capacity",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Vi phạm quy tắc và làm sai số liệu.",
          "Breaks the limit and obscures real load.",
        ],
        [
          "Tuổi việc không đủ để quyết định hủy.",
          "Age alone does not justify cancellation.",
        ],
        [
          "Tôn trọng giới hạn và giữ luồng đi tiếp.",
          "Respects the limit and restores flow.",
        ],
      ],
    },
    {
      id: "exam-final-b04",
      lesson: "thinking-02",
      prompt: [
        "Khách thường thiếu bộ sạc khi nhận máy. Kết luận “nhân viên bất cẩn” xuất hiện sau một cuộc họp. Bước kiểm nào hợp lý?",
        "Customers often receive equipment without a charger. A meeting blames carelessness. What is a better next check?",
      ],
      options: [
        [
          "So phiếu đóng gói, quan sát ca giao và kiểm mã loại bộ sạc",
          "Inspect packing slips, observe handovers and compare charger identifiers",
        ],
        ["Gửi cảnh cáo toàn kho", "Warn every warehouse employee"],
        ["Đổi nhãn cho đẹp", "Redesign the labels for appearance"],
      ],
      answer: 0,
      explanations: [
        [
          "Tìm nguyên nhân cụ thể và bằng chứng từ nhiều nguồn.",
          "Checks specific causes with multiple sources.",
        ],
        [
          "Chưa thấy nguyên nhân và quyền xử lý.",
          "Assumes a cause without evidence.",
        ],
        [
          "Chưa biết nhãn có liên quan.",
          "Labeling has not been verified as a cause.",
        ],
      ],
    },
    {
      id: "exam-final-b05",
      lesson: "elicitation-04",
      prompt: [
        "Nhân viên nói “khách quen được giữ thêm”. Bạn hỏi lại thế nào?",
        "A clerk says “regulars get longer holds.” How would you clarify?",
      ],
      options: [
        [
          "Thêm chữ khách quen vào đặc tả, để dev quyết",
          "Put regulars in the specification and let engineering decide",
        ],
        [
          "Hỏi ví dụ gần nhất, ai xác định khách quen và thêm bao lâu; nhắc lại để xác nhận",
          "Ask for the latest example, who qualifies and how much longer, then confirm your understanding",
        ],
        [
          "Giả định khách quen là khách có đúng hai đơn",
          "Assume regular means exactly two orders",
        ],
      ],
      answer: 1,
      explanations: [
        ["Chưa đủ quy tắc để thực hiện.", "Too ambiguous to implement."],
        [
          "Làm rõ điều kiện, người quyết và cách hiểu.",
          "Clarifies conditions, authority and understanding.",
        ],
        ["Con số chưa có chứng cứ.", "The figure is unsupported."],
      ],
    },
    {
      id: "exam-final-b06",
      lesson: "requirements-06",
      prompt: [
        "Phiên bản thử phải ngăn giao máy trùng; chủ kho muốn thêm hình nền theo mùa. Xếp thế nào?",
        "The pilot must prevent duplicate handovers, while the owner wants seasonal backgrounds. How should they be prioritized?",
      ],
      options: [
        [
          "Cả hai đều Must vì người quản lý yêu cầu",
          "Make both Must because the manager asked",
        ],
        [
          "Ưu tiên hình nền vì dễ làm",
          "Prioritize backgrounds because they are easy",
        ],
        [
          "Ngăn giao trùng là Must nếu thiếu thì không thể chạy thử an toàn; hình nền xét sau",
          "Duplicate prevention is Must if required for safe trial operation; consider backgrounds later",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Cần phân theo hậu quả bỏ một yêu cầu.",
          "Prioritize by the impact of omission.",
        ],
        [
          "Dễ làm không thay cho giá trị và điều kiện chạy.",
          "Ease does not establish operational priority.",
        ],
        ["Gắn Must với điều kiện thử.", "Ties Must to a viable pilot."],
      ],
    },
    {
      id: "exam-final-b07",
      lesson: "process-07",
      prompt: [
        "Sau khi nhận máy trả, kho đồng thời kiểm ngoại hình và đọc nhật ký sử dụng. Cần hoàn tất cả hai trước khi đóng lượt mượn. Cổng nào dùng?",
        "On equipment return, warehouse staff inspect condition and usage logs concurrently. Both must finish before closing the loan. Which gateway pattern fits?",
      ],
      options: [
        ["Tách và hợp song song", "Parallel split and join"],
        ["Rẽ loại trừ chọn một bước", "Exclusive split choosing one check"],
        [
          "Một sự kiện kết thúc ngay sau tách",
          "End immediately after the split",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Cả hai nhánh chạy, ghép lại khi xong.",
          "Runs both branches and synchronizes their completion.",
        ],
        ["Bỏ mất một việc phải làm.", "Would omit a required check."],
        ["Không bảo đảm hai bước kết thúc.", "Does not enforce both checks."],
      ],
    },
    {
      id: "exam-final-b08",
      lesson: "system-08",
      prompt: [
        "Máy đang Đang mượn, đã trả và đang Kiểm tình trạng. Trường hợp nào cho phép về Sẵn sàng?",
        "Equipment moves from On loan to Inspection after return. Which transition allows Available?",
      ],
      options: [
        ["Chỉ vì khách đã gửi tin “trả rồi”", "Borrower text saying returned"],
        [
          "Kiểm đạt, có người quầy xác nhận theo quy tắc",
          "A passed inspection confirmed by an authorized clerk",
        ],
        [
          "Cùng lúc tạo phiếu sự cố hỏng",
          "Create an incident for damaged equipment",
        ],
      ],
      answer: 1,
      explanations: [
        [
          "Tin nhắn chưa chứng minh khâu kiểm đạt.",
          "A text does not prove inspection passed.",
        ],
        [
          "Điều kiện khớp trạng thái và quyền.",
          "The trigger matches inspection and authority.",
        ],
        [
          "Máy hỏng cần luồng xử lý riêng.",
          "Damage requires a different path.",
        ],
      ],
    },
    {
      id: "exam-final-b09",
      lesson: "doc-06",
      prompt: [
        "Tiêu chí nào mô tả kiểm được quy tắc kho: máy hỏng không được giao tiếp?",
        "Which criterion makes the damaged-equipment rule testable?",
      ],
      options: [
        ["Hệ thống phải thật trực quan", "The system should feel intuitive"],
        [
          "Dev nhớ kiểm kỹ khu vực xuất kho",
          "Engineering should pay attention to handover",
        ],
        [
          "Cho máy đang Hỏng; khi nhân viên xin giao; thì từ chối và không tạo phiếu giao",
          "Given Damaged status, when staff request handover, reject it and create no handover record",
        ],
      ],
      answer: 2,
      explanations: [
        ["Không diễn tả quy tắc giao máy.", "Does not specify this rule."],
        [
          "Là lời nhắc, thiếu hành vi kiểm được.",
          "A reminder rather than checkable behavior.",
        ],
        [
          "Có điều kiện, hành động và kết quả.",
          "States condition, action and outcome.",
        ],
      ],
    },
    {
      id: "exam-final-b10",
      lesson: "tech-13",
      prompt: [
        "Người dùng vào được hệ thống nhưng mở trang duyệt thanh lý vượt vai. Khái niệm nào cần kiểm?",
        "A user signs in but can open disposal approval outside their role. What should be checked?",
      ],
      options: [
        ["Phân quyền sau xác thực", "Authorization after authentication"],
        ["Chọn tên đăng nhập dễ nhớ", "A memorable username"],
        ["Màu nút đăng nhập", "Login button color"],
      ],
      answer: 0,
      explanations: [
        [
          "Cần bảo đảm quyền theo vai ở thao tác được bảo vệ.",
          "Verify permissions for the protected action.",
        ],
        [
          "Đăng nhập được không cho thấy quyền.",
          "Sign-in success does not grant approval.",
        ],
        [
          "Giao diện không quyết định quyền thực tế.",
          "Visual design does not enforce permission.",
        ],
      ],
    },
    {
      id: "exam-final-b11",
      lesson: "ux-09",
      prompt: [
        "Kho muốn thử MVP để giảm số lần khách đến lấy rồi thiếu dụng cụ. Chọn phép thử nào?",
        "The depot wants an MVP to reduce missing accessories at pickup. Which trial fits?",
      ],
      options: [
        [
          "Làm ngay mọi tính năng quản lý tài sản",
          "Build the complete asset suite first",
        ],
        [
          "Thử danh sách kiểm ở một quầy, đo tỷ lệ bàn giao thiếu trước và sau",
          "Pilot a handover checklist at one desk and compare missing-accessory rates",
        ],
        ["Đo số nút của ứng dụng", "Count buttons in the app"],
      ],
      answer: 1,
      explanations: [
        [
          "Mở rộng quá sớm khi chưa kiểm giả thuyết.",
          "Expands before validating the hypothesis.",
        ],
        [
          "Thử nhỏ và đo hành vi cần cải thiện.",
          "Small trial tied to the intended outcome.",
        ],
        [
          "Không gắn số nút với chất lượng bàn giao.",
          "Button count is unrelated to completeness.",
        ],
      ],
    },
    {
      id: "exam-final-b12",
      lesson: "test-05",
      prompt: [
        "Kho cần duyệt khi máy giá trị cao hoặc người mượn ngoài đơn vị. Chuẩn bị bộ ca nào để kiểm toàn bộ quy tắc?",
        "Approval is needed for high-value equipment or external borrowers. Which set covers the rule?",
      ],
      options: [
        ["Chỉ máy rẻ và người nội bộ", "Low-value and internal only"],
        ["Chỉ máy đắt và người ngoài", "High-value and external only"],
        [
          "Bốn tổ hợp giá trị cao/thấp với người trong/ngoài",
          "Four combinations of high/low value and internal/external borrower",
        ],
      ],
      answer: 2,
      explanations: [
        ["Chỉ phủ nhánh không duyệt.", "Covers only no approval."],
        [
          "Không tách được từng điều kiện kích hoạt duyệt.",
          "Does not isolate either approval trigger.",
        ],
        [
          "Phủ mỗi tổ hợp điều kiện và kết quả.",
          "Covers each condition combination and outcome.",
        ],
      ],
    },
    {
      id: "exam-final-b13",
      lesson: "project-09",
      prompt: [
        "Mở thử ở một kho nhỏ, lỗi làm máy sẵn sàng biến thành Đã giao dù chưa xuất. Việc nào theo kế hoạch dừng?",
        "At one pilot depot, available equipment becomes Issued before handover. What follows the pause plan?",
      ],
      options: [
        [
          "Dừng giao trên bản thử, lưu mã ảnh hưởng, đối soát thực tế rồi xin người có quyền cho mở",
          "Pause pilot issuance, record affected IDs, reconcile physical stock and obtain restart approval",
        ],
        [
          "Xóa vài dòng mà không ghi lại",
          "Delete a few rows without recording them",
        ],
        [
          "Mở thêm kho để gom thêm dữ liệu",
          "Add more depots to collect more data",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Giữ an toàn vận hành và có bằng chứng phục hồi.",
          "Protects operations and captures recovery evidence.",
        ],
        [
          "Mất dấu vết và có thể sai tồn.",
          "Destroys traceability and may leave incorrect inventory.",
        ],
        ["Làm rủi ro lan rộng.", "Expands the incident scope."],
      ],
    },
    {
      id: "exam-final-b14",
      lesson: "advanced-07",
      prompt: [
        "Hai kho dùng hai mã khác nhau cho cùng số sê-ri. Mô hình tích hợp cần chốt gì?",
        "Two depots use different asset IDs for the same serial number. What must integration agree on?",
      ],
      options: [
        [
          "Dùng tên người nhập gần nhất làm mã",
          "Use the latest editor name as the ID",
        ],
        [
          "Nguồn quyết định định danh và quy tắc ghép/đối soát có chủ xử lý",
          "Agree identifier authority, mapping and reconciliation ownership",
        ],
        [
          "Đưa cả hai bản ghi qua rồi tự chọn bản đầu",
          "Copy both records and arbitrarily choose the first",
        ],
      ],
      answer: 1,
      explanations: [
        [
          "Người nhập không định danh tài sản.",
          "Editor identity does not identify an asset.",
        ],
        [
          "Bảo đảm nhất quán và cách xử lý ngoại lệ.",
          "Supports consistent identification and exception handling.",
        ],
        [
          "Có thể nhân đôi dữ liệu và mất lịch sử.",
          "Risks duplication and losing traceability.",
        ],
      ],
    },
    {
      id: "exam-final-b15",
      lesson: "career-08",
      prompt: [
        "Phản hồi nói câu trả lời bàn giao của bạn thiếu người quyết định. Bạn luyện lại ra sao?",
        "Feedback says your handover answer lacks a decision owner. How should you retry?",
      ],
      options: [
        [
          "Thêm thuật ngữ rồi đọc lại nguyên văn",
          "Add terminology and repeat the same wording",
        ],
        [
          "Bỏ ví dụ giao nhận vì đã bị góp ý",
          "Drop the handover example because it received criticism",
        ],
        [
          "Sửa câu với vai, quyền và bằng chứng, rồi thử đề khác theo cùng tiêu chí",
          "Revise with role, authority and evidence, then try another prompt against the same rubric",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Từ thêm không bảo đảm làm rõ quyền.",
          "More terminology does not clarify authority.",
        ],
        [
          "Tránh đề không giúp sửa chỗ yếu.",
          "Avoiding the prompt does not address the gap.",
        ],
        [
          "Góp ý cụ thể được kiểm lại ở bối cảnh khác.",
          "Tests a targeted improvement in a new case.",
        ],
      ],
    },
  ],
];
