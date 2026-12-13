import type { InterviewScenario, ProjectCase } from "./company";

export const cinemaCapstoneInterview: InterviewScenario = {
  id: "den-giay",
  title: [
    "Đèn Giấy · Ghế đã được chốt chưa?",
    "Đèn Giấy · Has the seat been secured?",
  ],
  exit: {
    route: "/cases?project=den-giay",
    label: ["Về hồ sơ dự án cuối khóa", "Return to the capstone brief"],
  },
  nodes: {
    request: {
      role: ["An · Quản lý rạp", "An · Cinema manager"],
      message: [
        "Khách ở quầy đôi khi nghe báo có ghế, tới lúc nhận vé mới biết web vừa bán ghế đó. Tôi muốn bỏ bảng theo dõi riêng và thử một cách giữ ghế cho cả hai kênh.",
        "Counter customers sometimes hear a seat is free and only learn at ticket collection that the website sold it. I want to replace the separate tracking sheet and test one hold process across both channels.",
      ],
      choices: [
        {
          label: [
            "Cho tôi đối chiếu một ca trùng theo mã suất, ghế và giờ từ hai kênh được không?",
            "Can we reconcile one collision by screening, seat and timestamp across the channels?",
          ],
          consequence: [
            "An đưa hồ sơ E02 và chỉ bạn sang quầy để kiểm lúc bắt đầu giữ.",
            "An gives you E02 and refers you to the counter to check when holds begin.",
          ],
          next: "counter",
        },
        {
          label: [
            "Tôi sẽ tăng thời gian giữ trên web lên 15 phút.",
            "I will increase online hold duration to 15 minutes.",
          ],
          consequence: [
            "An nhắc rằng quầy vẫn dùng một bảng riêng. Giữ lâu hơn có thể làm nhiều ghế bị khóa mà chưa xử lý được việc bán trùng.",
            "An points out that the counter still has its own sheet. Longer holds could block more seats while collisions continue.",
          ],
          next: "counter",
        },
      ],
    },
    counter: {
      role: ["Thư · Nhân viên quầy", "Thư · Counter agent"],
      message: [
        "Khách đứng trước mặt tôi muốn lấy ghế ngay. Nếu web đang giữ mà tôi không thấy mã giữ thì làm sao biết ghế có bán được không?",
        "The customer is right here and wants the seat. If the website is holding it and I cannot see a hold reference, how do I know whether it is sellable?",
      ],
      choices: [
        {
          label: [
            "Ở giờ đông, chị đang cập nhật bảng lúc nào? Ca mất mạng thì quầy làm gì?",
            "When do you update the sheet at peak time? What does the counter do if it loses connectivity?",
          ],
          consequence: [
            "Thư cho biết thường cập nhật sau khi in vé. Ca mất mạng đang được ghi sổ tay; An chưa duyệt cho tiếp tục bán vé khi không xem được tồn ghế chung.",
            "Thư reveals the sheet is usually updated after printing. Outages are logged on paper; An has not approved continuing to sell without shared availability.",
          ],
          next: "payment",
        },
        {
          label: [
            "Tôi sẽ cho quầy tự ghi đè bất kỳ ghế nào đang được giữ.",
            "I will let the counter override any held seat.",
          ],
          consequence: [
            "Thư hỏi ai sẽ chịu trách nhiệm khi khách web đã trả tiền cho ghế đó. Ca ghi đè phải được đánh giá và phê duyệt trước.",
            "Thư asks who is accountable if the web customer has already paid. Overrides need assessment and approval.",
          ],
          next: "payment",
        },
      ],
    },
    payment: {
      role: ["Huy · Phụ trách đối soát", "Huy · Reconciliation owner"],
      message: [
        "E03 cho thấy tiền đã về sau khi giữ ghế hết hạn. Tôi cần biết trường hợp đó có mã theo dõi nào và ai hẹn trả lời khách.",
        "E03 shows payment arriving after a hold has expired. I need a traceable case reference and someone to set the customer's update expectation.",
      ],
      choices: [
        {
          label: [
            "Xin xác nhận mẫu phản hồi, đầu mối đối soát và khi nào cần chuyển cấp.",
            "Confirm customer wording, reconciliation ownership and escalation thresholds.",
          ],
          consequence: [
            "Huy đồng ý phụ trách hồ sơ thanh toán tới muộn. An cần duyệt mốc thông báo và hạn xử lý. Ca đó chưa được tạo vé tự động.",
            "Huy accepts ownership of late-payment cases. An must approve the update and escalation timing. The case is ineligible for automatic ticket issuance.",
          ],
        },
        {
          label: [
            "Chỉ cần nhắn khách đặt lại và bỏ qua giao dịch trước.",
            "Tell the customer to book again and disregard the prior payment.",
          ],
          consequence: [
            "Khách có thể trả tiền lần hai. Nếu bỏ giao dịch trước, nhóm không đủ dấu vết để đối soát và giải thích.",
            "The customer may pay twice. Disregarding the prior payment leaves support without an auditable history.",
          ],
        },
      ],
    },
  },
};

export const cinemaCapstone: ProjectCase = {
  id: "den-giay",
  kind: "capstone",
  draftPrefix: "capstone-den-giay-",
  title: [
    "Dự án cuối khóa · Đặt vé rạp Đèn Giấy",
    "Capstone · Đèn Giấy Cinema Ticket Booking",
  ],
  sections: [
    {
      name: ["E01 · Đề bài từ quản lý rạp", "E01 · Sponsor brief"],
      text: [
        "Đèn Giấy là rạp giả định có hai phòng, bán vé ở một quầy và trên web. An, quản lý rạp, muốn thử quản lý chung ghế của một phòng qua sáu suất tối thứ Sáu và thứ Bảy. Đích dự kiến là không bán trùng ghế trong sáu suất thử, và đưa thời gian trung vị từ lúc khách vào hàng đến lúc bắt đầu được phục vụ từ 7 xuống tối đa 5 phút. Đếm cả khách bỏ hàng nếu quan sát được và báo riêng. Giữ cách thanh toán hiện có. Đổi chỗ, combo đồ ăn và thêm phương thức thanh toán ngoài phạm vi. Xác nhận mục tiêu, cách đo và người duyệt trước khi vẽ giải pháp.",
        "Đèn Giấy is a fictional two-screen cinema selling through a counter and website. Manager An wants one source of seat availability for six Friday and Saturday evening screenings in one room. Proposed targets are zero duplicate seat sales in the six pilot screenings and a median queue-to-service-start time reduction from 7 to at most 5 minutes. Count and separately report observed walkaways. Keep the existing payment method. Seat swaps, snack bundles and new payment methods are out of scope. Confirm targets, measures and approvers before modeling a solution.",
      ],
    },
    {
      name: ["E02 và E03 · Mẩu bằng chứng", "E02 and E03 · Evidence samples"],
      text: [
        "E02, suất S071 lúc 19:30. Quầy báo A05 còn trống lúc 18:02:01 theo bảng cập nhật lúc 17:59. Web tạo vé T071-W lúc 18:02:12. Quầy in vé T071-C cùng ghế lúc 18:02:40. Trong sáu suất tối đã theo dõi có 120 lượt mua thành công và ba nhóm ghế bị bán trùng. E03, suất S072 và ghế B02. Web giữ lúc 18:05:00, hạn 18:10:00. Cổng thanh toán báo khoản thu lúc 18:10:18. Vé chưa tạo; khách đã liên hệ vì thấy tiền bị trừ. Đây là dữ liệu giả và mới gồm vài ca để đối chiếu. Hỏi lại cỡ mẫu của số chờ 7 phút và cách định danh một nhóm trùng.",
        "E02, screening S071 at 19:30. The counter quotes A05 as free at 18:02:01 using a sheet last updated at 17:59. Web issues T071-W at 18:02:12. Counter issues T071-C for the same seat at 18:02:40. Across six observed evening screenings there were 120 successful purchases and three seat groups with duplicate sales. E03, screening S072 and seat B02. An online hold starts at 18:05:00 and expires at 18:10:00. The provider reports payment at 18:10:18. No ticket is issued; the customer contacts support after seeing the debit. These synthetic records are selected examples. Confirm the sample size behind the 7-minute queue figure and how duplicate groups are identified.",
      ],
    },
    {
      name: [
        "E04 · Người tham gia, quyền quyết định và điều cần hỏi",
        "E04 · Stakeholders, decision rights and discovery",
      ],
      text: [
        "An duyệt phạm vi và cho phép chạy thử. Thư, nhân viên quầy, muốn xử lý khách trước mặt nhanh; khách web cần trong lúc trả tiền ghế không bị bán. Huy đối soát khoản thu và đề xuất mốc cập nhật cho khách. Vy, kỹ sư, xác nhận giới hạn đồng bộ tồn ghế. Lam, QA, lập ca cạnh tranh và ca mất phản hồi. Mai, thiết kế, cần từ ngữ phân biệt Đang giữ, Đã xuất vé và Đang đối soát. Dùng buổi hỏi theo kịch bản để khám phá lúc cập nhật bảng, chính sách mất mạng và tiền về muộn. Ghi riêng điều đã biết, lời kể cần kiểm và chính sách chưa chốt.",
        "An approves scope and authorizes the pilot. Counter agent Thư wants fast service for customers in front of her; online customers need the seat protected while paying. Huy reconciles payments and proposes customer update deadlines. Engineer Vy confirms shared inventory limits. Tester Lam designs concurrent and lost-response cases. Designer Mai needs distinct Held, Ticketed and Under review messages. Use the scripted interview to uncover spreadsheet update timing, offline operation and late payments. Separate established evidence, claims to verify and open decisions.",
      ],
    },
    {
      name: [
        "E05 · Luồng hiện tại và quy tắc thử để phân tích",
        "E05 · Current flow and proposed trial rules",
      ],
      text: [
        "Hiện tại web xem kho vé web, còn quầy hỏi khách rồi xem bảng riêng, thu tiền, in vé và cập nhật bảng. Đề nghị thử là cả web và quầy xin giữ ở cùng một nguồn; chỉ một lượt giữ hiệu lực hoặc một vé đang có hiệu lực cho mỗi cặp suất–ghế. Giữ 5 phút theo đồng hồ hệ thống giữ ghế. Với bản thử, dùng thời điểm hệ thống nhận xác nhận thanh toán làm mốc: trước hạn thì có thể chốt, từ đúng hạn trở đi đưa vào đối soát. Nếu đã chốt và cổng báo lặp cùng mã giao dịch, trả lại cùng vé. Khi không truy cập được nguồn giữ, dừng bán ghế trong phạm vi thử, hướng dẫn khách chờ và báo ca trưởng. Chốt mọi quy tắc với An, nhất là khi tiền đã thu nhưng chưa có vé.",
        "Today web reads online inventory; the counter checks its own sheet, takes payment, prints and later updates the sheet. The trial proposes both channels requesting holds through one authority, with at most one active hold or active ticket for each screening-seat pair. Hold for five minutes using the inventory authority's clock. For this trial, use the time the booking system receives verified payment as the cutoff: before expiry it may issue; at expiry or later it must reconcile. Repeated payment events for a completed transaction return the same ticket. If the authority is unavailable, stop selling pilot seats, inform customers and alert the shift lead. Confirm all rules with An, especially payments with no issued ticket.",
      ],
    },
    {
      name: [
        "E06 · Giới hạn, thay đổi và quyết định cho phép chạy",
        "E06 · Constraints, change and release decision",
      ],
      text: [
        "Chỉ thử hai tối mỗi tuần ở một phòng, không lưu thông tin thẻ, chỉ dùng mã khoản thu để tra soát. Đề xuất yêu cầu chất lượng: trong 40 lần yêu cầu giữ hợp lệ với 10 máy khách hoạt động đồng thời, ít nhất 38 lần trả được kết quả trong 2 giây tại mạng rạp; tính cả lỗi và hết thời gian chờ trong mẫu. Trước UAT, quầy yêu cầu trả vé tự động nếu tiền tới trễ. Xem quyền hoàn, thanh toán lặp, tiền đang đối soát, thông báo khách và ngày thử. Bản thử chỉ tự động đưa vào danh sách Huy xử lý nếu chưa có phê duyệt mới. Dừng thử nếu phát hiện bán trùng hoặc khoản thu không truy được đầu mối. Khi dừng, khóa bán ghế thử, rà lại giữ, vé và khoản thu đang mở; người có quyền mới cho mở lại.",
        "Pilot one room on two evenings each week, store no card details and use payment references for reconciliation. Proposed quality requirement: for 40 valid hold attempts across 10 concurrent clients, at least 38 return within 2 seconds on the cinema network; include failures and timeouts in the sample. Before UAT, the counter requests automatic refunds for late payments. Assess refund authority, duplicate events, pending funds, customer messaging and pilot dates. Keep automatic routing to Huy's queue pending further approval. Pause for a duplicate sale or an unowned payment exception. Freeze pilot sales, reconcile unfinished holds, tickets and payments, and reopen on authorized approval.",
      ],
    },
  ],
  assignments: [
    {
      id: "discovery",
      title: [
        "1. Thu bằng chứng và chốt đề bài",
        "1. Collect evidence and frame the project",
      ],
      prompt: [
        "Đọc E01–E04 và thử phỏng vấn. Nộp một trang nêu vấn đề, giả thuyết, mục tiêu, trong và ngoài phạm vi, danh sách câu hỏi và người xác nhận; dẫn mã bằng chứng.",
        "Read E01–E04 and run the interview. Submit a one-page brief with problem, hypothesis, goals, boundaries, open questions and decision owners, referencing evidence IDs.",
      ],
      solution: [
        "E02 xác nhận một cặp suất–ghế bị xuất hai vé. Bảng cập nhật chậm là giả thuyết được lời kể Thư củng cố; kiểm thêm nhật ký. An duyệt thử ở một phòng, sáu suất; Huy xác minh ca E03. Đếm nhóm trùng theo cặp suất–ghế, đo phút từ vào hàng tới bắt đầu phục vụ, ghi số mẫu và khách bỏ hàng.",
        "E02 confirms two tickets for one screening-seat pair. Thư's report supports stale counter inventory as a hypothesis; check logs. An approves six screenings in one room; Huy validates E03. Count duplicate groups by screening-seat pair and measure queue arrival to service start with sample size and walkaways.",
      ],
      rubric: [
        "Có mã cho bằng chứng, có giới hạn mẫu và phân biệt lời đề nghị với quyết định; nêu đầu mối và thời hạn cho câu hỏi còn mở.",
        "Trace claims to evidence, state sample limits, separate proposals from decisions and assign owners and deadlines to open questions.",
      ],
    },
    {
      id: "model",
      title: [
        "2. Vẽ luồng và viết yêu cầu",
        "2. Model and specify requirements",
      ],
      prompt: [
        "Vẽ As-Is và To-Be cho web, quầy và đối soát. Nộp ba yêu cầu chức năng, một yêu cầu chất lượng, bảng trạng thái ghế và tối thiểu hai tiêu chí chấp nhận.",
        "Diagram current and proposed paths for web, counter and reconciliation. Submit three functional requirements, one quality requirement, a seat state table and at least two acceptance criteria.",
      ],
      solution: [
        "FR-01 hai kênh xin giữ theo cặp suất–ghế; FR-02 chỉ chốt trước hạn khi đúng lượt giữ; FR-03 tiền tới trễ tạo việc để Huy xử lý và không tạo vé. NFR-01 dùng phép thử 38/40 trong E06. Nhánh ghế trống → giữ → đã xuất vé hoặc giữ → hết hạn → trống, với các lượt giữ riêng. Ca 05:00 đúng hạn đi đối soát, ca 04:59 hợp lệ chốt đúng một vé.",
        "FR-01 both channels request a hold by screening-seat pair; FR-02 issue before expiry only against the correct hold; FR-03 route late funds to Huy without issuing a ticket. NFR-01 uses the 38/40 measure in E06. Available → held → ticketed, or held → expired → available with distinct hold records. At exactly 05:00 reconcile; at 04:59 a valid confirmation produces one ticket.",
      ],
      rubric: [
        "Luồng có ca mất mạng và tiền muộn, trạng thái hiện tại khớp tiêu chí, yêu cầu có thể kiểm và truy về mục tiêu.",
        "Model outages and late funds, align states with criteria, and make requirements testable and traceable to goals.",
      ],
    },
    {
      id: "delivery",
      title: [
        "3. Kiểm thử, quản lý thay đổi và bàn giao",
        "3. Test, manage change and hand over",
      ],
      prompt: [
        "Soạn UAT cho tranh ghế, đúng hạn, báo lặp và mất mạng. Đánh giá đổi tự động hoàn tiền ở E06. Nộp tiêu chí dừng, trách nhiệm và cách bàn giao khi chưa đủ điều kiện.",
        "Plan UAT for contention, exact expiry, repeated notification and outages. Assess automatic refunds in E06. Submit stop criteria, ownership and a handover plan for unresolved readiness.",
      ],
      solution: [
        "Ghi dữ liệu theo từng suất–ghế, thứ tự giờ và trạng thái cuối. Cùng một ghế chỉ một vé; đúng hạn tạo mục đối soát; báo lặp dùng vé cũ; mất nguồn giữ không in vé. Nếu chưa có quyền và ca kiểm hoàn tiền lặp, để thay đổi ngoài pilot. Dừng vì trùng hoặc khoản thu vô chủ, khóa bán, kiểm tồn và đối soát; An duyệt mở lại sau khi Huy và Lam nộp bằng chứng.",
        "Record screening-seat data, timestamps and final status. One ticket under contention; exact expiry opens reconciliation; duplicate payment notification returns the original ticket; inventory outage blocks issuance. Defer automated refunds without approval and duplicate-event tests. Freeze for a duplicate or unowned payment, reconcile inventory and payments, and have An authorize resumption with Huy's and Lam's evidence.",
      ],
      rubric: [
        "Ca kiểm có kết quả dự kiến cho cả ghế, khoản thu và thông báo. Ghi quyết định thay đổi, tiêu chí dừng, người duyệt và bằng chứng trước khi mở lại.",
        "Test expected seat, payment and message outcomes. Record the change decision, stop criteria, approval owner and reopening evidence.",
      ],
    },
    {
      id: "defense",
      title: [
        "4. Bảo vệ quyết định và xuất portfolio",
        "4. Defend decisions and export the portfolio",
      ],
      prompt: [
        "Giả sử pilot có 108 lượt mua, 0 nhóm trùng trong sáu suất, trung vị chờ 5 phút trên 71 lượt được phục vụ có đủ mốc, 6 lượt bỏ hàng quan sát được. Viết phần kết quả, giới hạn, quyết định tiếp theo và một câu trả lời phỏng vấn hai phút.",
        "Assume the pilot reports 108 purchases and zero duplicate groups in six screenings, a median wait of five minutes across 71 timestamped served visitors, and six observed walkaways. Write the result, limitations, next decision and a two-minute interview answer.",
      ],
      solution: [
        "Mục tiêu trùng và trung vị đạt trong mẫu giả định; không suy rộng ra toàn rạp. 108 lượt mua là mẫu giao dịch, 71 là mẫu đo chờ, 6 bỏ hàng báo riêng. Kiểm cỡ mẫu ban đầu và sự khác biệt giữa các ca; xin An cho thêm hai đợt tương đương, giữ rà soát trùng và khoản thu. Portfolio ghi rõ mô phỏng, đính phạm vi, luồng, yêu cầu, UAT và nhật ký thay đổi.",
        "Targets were met in the fictional sample; do not extrapolate across the cinema. The 108 purchases are the transaction sample, 71 measure waits, and six walkaways are separate. Confirm the baseline sample and shift differences; ask An for two more comparable rounds and keep seat and payment safeguards. Label the portfolio simulation and attach scope, models, requirements, UAT and change records.",
      ],
      rubric: [
        "Tách đúng ba mẫu số, nói được giới hạn và bước tiếp, dẫn ít nhất một quyết định theo chuỗi bằng chứng → yêu cầu → kiểm thử.",
        "Distinguish the three populations, explain limitations and next steps, and trace at least one decision from evidence to requirement to test.",
      ],
    },
  ],
};
