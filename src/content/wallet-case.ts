import type { InterviewScenario, ProjectCase } from "./company";

export const walletInterviews: InterviewScenario[] = [
  {
    id: "vi-hat-de",
    title: [
      "Hạt Dẻ · Tiền đã trừ hay đang giữ?",
      "Hạt Dẻ · Debited or reserved?",
    ],
    exit: {
      route: "/cases?project=vi-hat-de&assignment=model",
      label: ["Về bài mô hình số dư", "Return to balance modeling"],
    },
    nodes: {
      request: {
        role: ["Lan · Hỗ trợ khách", "Lan · Customer support"],
        message: [
          "Màn hình báo khả dụng 380.000 đồng sau khi khách trả 120.000 đồng. Quầy nói chưa biết đơn đã thanh toán chưa. Khách hỏi có mất tiền không.",
          "Available balance shows VND 380,000 after a VND 120,000 payment request. The shop cannot confirm payment and the user asks what happened to the money.",
        ],
        choices: [
          {
            label: [
              "So sổ đã ghi, khoản đang giữ và phản hồi đối tác theo cùng mã.",
              "Compare posted balance, active hold and partner result using one reference.",
            ],
            consequence: [
              "W01 cho thấy sổ vẫn 500.000, đang giữ 120.000, khả dụng 380.000. Huy sẽ cho biết khi nào đổi trạng thái.",
              "W01 shows 500,000 posted, 120,000 reserved and 380,000 available. Huy can confirm the transition rules.",
            ],
            next: "posted",
          },
          {
            label: [
              "Xem mọi biến động số khả dụng là một giao dịch đã hoàn tất.",
              "Treat any drop in available balance as a completed payment.",
            ],
            consequence: [
              "Khách nhận thông tin hoàn tất khi đối tác chưa xác nhận.",
              "The guest is told payment is complete before the partner confirms it.",
            ],
          },
        ],
      },
      posted: {
        role: ["Huy · Phụ trách sổ ví", "Huy · Wallet ledger owner"],
        message: [
          "Giữ tiền giúp tránh dùng cùng một khoản cho hai yêu cầu; ghi sổ chỉ khi kết quả đối tác đã xác minh.",
          "A hold prevents spending one amount on two requests; posting requires a verified partner result.",
        ],
        choices: [
          {
            label: [
              "Nếu thành công, ghi một khoản trừ và kết thúc giữ cùng lúc; nếu thất bại chắc chắn, nhả mà không ghi trừ.",
              "On success, post one debit and close the hold together; on known failure, release without a debit.",
            ],
            consequence: [
              "Đúng. Với thành công, khả dụng vẫn 380.000; với thất bại, số khả dụng trở lại 500.000. Nếu chưa rõ, phải tra trước khi quyết.",
              "Correct. On success, available stays 380,000; on failure, it returns to 500,000. Verify an unknown outcome before acting.",
            ],
          },
          {
            label: [
              "Chờ nhận sổ rồi mới bỏ giữ vào cuối ngày.",
              "Post now and release the hold at the end of the day.",
            ],
            consequence: [
              "Trong khoảng đó cùng khoản bị tính hai lần vào số khả dụng.",
              "Availability would count the same debit twice in the interim.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "vi-hat-de-repeat",
    title: [
      "Hạt Dẻ · Bấm lại sau khi chưa có phản hồi",
      "Hạt Dẻ · Retry after a missing response",
    ],
    exit: {
      route: "/cases?project=vi-hat-de&assignment=rules",
      label: ["Về bài quy tắc gửi lặp", "Return to retry rules"],
    },
    nodes: {
      request: {
        role: ["Vy · Kiểm thử", "Vy · Tester"],
        message: [
          "Hệ thống nhận K-17 trả 120.000 đồng. Khách mất kết nối, gửi lại K-17. Một thiết bị khác thử dùng K-17 với 130.000 đồng.",
          "The service receives K-17 for 120,000. Connection is lost and the guest retries K-17. Another device sends K-17 for 130,000.",
        ],
        choices: [
          {
            label: [
              "Đối chiếu mã yêu cầu với số tiền, đơn, ví và kết quả đã lưu.",
              "Match the request ID to amount, order, wallet and stored outcome.",
            ],
            consequence: [
              "W02 ghi hai lượt cùng dữ liệu và một lượt xung đột. Lâm giải thích dấu nào cần kiểm để tránh trừ lặp.",
              "W02 contains two matching requests and one conflicting request. Lâm explains the evidence needed to avoid repeat debits.",
            ],
            next: "receipt",
          },
          {
            label: [
              "Tạo một giao dịch mới mỗi khi không nhìn thấy kết quả.",
              "Create a fresh transaction whenever the outcome is not visible.",
            ],
            consequence: [
              "Một lần mất phản hồi không chứng minh giao dịch cũ thất bại.",
              "A missing reply does not establish failure of the earlier payment.",
            ],
          },
        ],
      },
      receipt: {
        role: ["Lâm · Tích hợp", "Lâm · Integration lead"],
        message: [
          "Đối tác cũng gửi lại sự kiện EVT-17 sau khi tiền đã ghi. Có cần phát thông báo hoàn tất mới không?",
          "The partner also retries EVT-17 after the posting. Should we send another completion notice?",
        ],
        choices: [
          {
            label: [
              "Giữ một tác động tài chính, một thông báo nghiệp vụ; xử lý lần lặp theo mã đã ghi.",
              "Keep one financial effect and one business notification and handle replay from its recorded ID.",
            ],
            consequence: [
              "Dùng cùng mã giao dịch/biên nhận nếu dữ liệu giống, từ chối trường hợp khác nội dung và giữ dấu phục vụ đối soát.",
              "Reuse the transaction and receipt for matching data, reject conflicting content and retain reconciliation evidence.",
            ],
          },
          {
            label: [
              "Ghi lần lặp là một thanh toán mới nhưng chỉ gửi một thông báo.",
              "Post the replay as a new payment but send only one notice.",
            ],
            consequence: [
              "Thông báo không trùng nhưng số dư vẫn bị trừ hai lần.",
              "Notifications are unique, but the balance is still debited twice.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "vi-hat-de-reconcile",
    title: [
      "Hạt Dẻ · Đối tác báo trả tiền nhưng sổ chưa khớp",
      "Hạt Dẻ · Partner reversal does not reconcile",
    ],
    exit: {
      route: "/cases?project=vi-hat-de&assignment=delivery",
      label: [
        "Về bài nghiệm thu và bàn giao",
        "Return to acceptance and handover",
      ],
    },
    nodes: {
      request: {
        role: ["Sơn · Đối soát", "Sơn · Reconciliation analyst"],
        message: [
          "Đối tác gửi RV-17 cho khoản trả đã ghi 120.000 đồng, nhưng tệp vừa nhận ghi 125.000. Màn hình vẫn khả dụng 380.000. Tôi có nên cộng số trong tệp?",
          "The partner sends RV-17 for the posted 120,000 debit, but its file says 125,000. Availability remains 380,000. Should I credit the file amount?",
        ],
        choices: [
          {
            label: [
              "Giữ ngoại lệ, tìm giao dịch gốc và xác minh số tiền cùng người duyệt.",
              "Keep the exception open and verify the original payment and amount with an approver.",
            ],
            consequence: [
              "Sơn mở W03, giữ cả hai số để đối chiếu; Trang cần dấu bằng chứng trước khi duyệt bút toán.",
              "Sơn opens W03 and retains both amounts. Trang requires evidence before approving the entry.",
            ],
            next: "review",
          },
          {
            label: [
              "Cộng theo tệp ngay rồi điều chỉnh nếu khách phản ánh.",
              "Credit the file amount immediately and adjust later if someone complains.",
            ],
            consequence: [
              "Sổ bị thay đổi dựa vào dữ liệu chưa khớp.",
              "The ledger changes on unreconciled data.",
            ],
          },
        ],
      },
      review: {
        role: ["Trang · Duyệt vận hành", "Trang · Operations approver"],
        message: [
          "Tệp đã sửa, xác minh trả đúng toàn bộ 120.000 theo RV-17. Sau khi ghi sổ, cùng tệp có thể đến lại.",
          "The corrected file verifies a full 120,000 reversal for RV-17. The same file may arrive again after posting.",
        ],
        choices: [
          {
            label: [
              "Ghi bút toán bù có liên kết với khoản gốc đúng một lần; kiểm sổ và trạng thái trước khi đóng.",
              "Post one linked compensating entry and verify ledger and state before closing.",
            ],
            consequence: [
              "Số khả dụng về 500.000; giao dịch gốc vẫn tra được và lần nhận lại không cộng thêm.",
              "Availability becomes 500,000, the original payment is still traceable and replay adds nothing.",
            ],
          },
          {
            label: [
              "Xóa dòng trừ gốc để sổ chỉ còn số đúng.",
              "Delete the original debit so only the right balance remains.",
            ],
            consequence: [
              "Số cuối có thể giống nhưng mất dấu tác động và lịch sử phê duyệt.",
              "The final balance may look right, but the effect and approval history disappear.",
            ],
          },
        ],
      },
    },
  },
];

export const walletCase: ProjectCase = {
  id: "vi-hat-de",
  draftPrefix: "wallet-hat-de-",
  title: ["Ví điện tử Hạt Dẻ", "Hạt Dẻ Digital Wallet"],
  scenarioIds: ["vi-hat-de", "vi-hat-de-repeat", "vi-hat-de-reconcile"],
  references: [
    "stripe-idempotent",
    "stripe-webhooks",
    "owasp-log",
    "ba-rules",
    "istqb-acceptance-testing",
    "istqb-test-traceability",
  ],
  sections: [
    {
      name: ["W00 · Phạm vi và mục tiêu thử", "W00 · Pilot scope and measures"],
      text: [
        "Hạt Dẻ là ví hư cấu. Lan hỗ trợ, Huy quản sổ, Lâm tích hợp, Sơn đối soát, Vy kiểm thử và Trang duyệt chạy thử. Chỉ dùng ví, đơn và đồng Việt Nam giả lập. Thử một lượt trả, giữ, xác nhận, thất bại, trả lại toàn bộ và đối soát, không kết nối cổng thật. Đích: không bút toán lặp trong 40 lượt hợp lệ đã thiết kế, ít nhất 38/40 bản tin kết quả hợp lệ được phản ánh trong ví trong 15 phút từ lúc nhận. Lỗi và hết thời gian xử lý sau khi nhận nằm trong mẫu. Trường hợp đối tác chưa báo kết quả được theo dõi riêng vì chưa có mốc bắt đầu. Tiền khả dụng là số đã ghi trừ các khoản đang giữ.",
        "Hạt Dẻ is a fictional wallet. Lan handles support, Huy owns ledger records, Lâm integration, Sơn reconciliation, Vy testing and Trang pilot approval. All wallet IDs, orders and VND amounts are synthetic. Pilot payment, hold, success, failure, full reversal and reconciliation without a live provider. Target no repeated posting across 40 designed valid attempts and at least 38 of 40 valid partner result messages reflected in the wallet within 15 minutes of receipt. Include processing failures and timeouts after receipt. Track transactions without a partner result separately because the measurement has no start time. Available balance is posted balance less active holds.",
      ],
    },
    {
      name: [
        "W01–W04 · Sổ và phản hồi mẫu",
        "W01–W04 · Sample ledger and responses",
      ],
      text: [
        "Ca kiểm độc lập dùng cùng số đầu kỳ 500.000 đồng, không có khoản giữ ban đầu. Dấu giờ trong ca dùng UTC+7.",
        "Independent fixtures start at VND 500,000 with no active hold. Timestamps use UTC+7.",
      ],
      records: [
        {
          id: "W01 / T-17",
          detail: [
            "09:10 nhận trả 120.000 cho O17, giữ 120.000. Sổ 500.000, khả dụng 380.000. 09:12 đối tác xác nhận thành công: ghi trừ 120.000 và kết thúc giữ trong cùng thay đổi; sổ 380.000, giữ 0, khả dụng 380.000.",
            "At 09:10 accept a 120,000 payment request for O17 and hold 120,000. Posted 500,000 and available 380,000. The partner confirms at 09:12: post a 120,000 debit and close the hold together. Posted and available both 380,000; held 0.",
          ],
        },
        {
          id: "W02 / K-17, EVT-17",
          detail: [
            "K-17 gửi 09:10, mất phản hồi. 09:11 cùng ví, đơn và số tiền gửi lại K-17; 09:11:30 K-17 với 130.000 gây xung đột. EVT-17 xác nhận T-17 tại 09:12, cùng mã gửi lại 09:13. Mong đợi một giữ, một bút toán, một thông báo hoàn tất.",
            "K-17 is received at 09:10 and the reply is lost. At 09:11 a retry matches wallet, order and amount; at 09:11:30 K-17 with 130,000 conflicts. EVT-17 confirms T-17 at 09:12 and repeats at 09:13. Expect one hold, one posting and one completion notice.",
          ],
        },
        {
          id: "W03 / RV-17",
          detail: [
            "Trả toàn bộ T-17 đã ghi. Tệp đầu 10:03 ghi RV-17 = 125.000 trong khi giao dịch gốc là 120.000. Tệp sửa 10:08 khớp 120.000 và có dấu đối tác xác nhận; Trang duyệt lúc 10:10.",
            "Request full reversal of posted T-17. The first file at 10:03 gives RV-17 as 125,000 versus the original 120,000. Corrected file at 10:08 matches 120,000 with counterparty evidence; Trang approves at 10:10.",
          ],
        },
        {
          id: "W04 / T-24, T-25",
          detail: [
            "T-24 giữ 80.000 rồi đối tác từ chối chắc chắn, nên nhả; sổ cuối vẫn 500.000. Ca độc lập T-25 giữ 80.000 rồi mất phản hồi, không có bằng chứng kết quả. Sơn nhận việc tra mã cũ, chưa tự nhả hoặc ghi.",
            "T-24 holds 80,000 and receives confirmed rejection, so release it; posted balance remains 500,000. Independent T-25 holds 80,000 and misses the reply, with no outcome evidence. Sơn looks up the original reference before any release or posting.",
          ],
        },
      ],
    },
    {
      name: [
        "W05 · Luồng hiện tại và quy tắc thử",
        "W05 · Current flow and pilot rules",
      ],
      text: [
        "Hiện hỗ trợ phải đọc nhiều màn hình và không có bản ghi chung cho mã gửi lặp. Đề xuất dùng mã yêu cầu, mã đối tác và mã bút toán có thể truy vết. Cùng mã và dữ liệu trả kết quả đã biết; cùng mã khác dữ liệu từ chối và giữ dấu. Khi chưa rõ, báo đang xác minh và chuyển đối soát. Thành công ghi khoản trừ và kết thúc giữ cùng lúc; thất bại chắc chắn chỉ nhả giữ; trả sau ghi sổ cần bản gốc, số khớp, duyệt và bút toán bù. Lịch sử giữ nguyên. Nhật ký dùng mã giả, giờ, số tiền, quyết định và người phụ trách, không chứa bí mật hay dữ liệu cá nhân.",
        "Support currently reads several views without one trace for retries. The proposed flow links request, partner and posting references. Same key and input return the known result; conflicting input is rejected and logged. An unknown outcome remains under review with an owner. On success close the hold and post together. A confirmed failure releases only the hold. Post-payment reversal requires an original reference, matched amount, approval and a compensating entry. Preserve history; logs capture synthetic IDs, time, amounts, decision and owner without secrets or personal data.",
      ],
    },
    {
      name: ["W06 · Thay đổi và bàn giao", "W06 · Change and handover"],
      text: [
        "CR-35 muốn tự nhả giữ sau ba phút nếu chưa có phản hồi. Trang yêu cầu xem ca đối tác thành công nhưng báo muộn, cách nhắc khách và thời gian tra. Dừng thử nếu trừ hoặc cộng lặp, số khả dụng không khớp hay hồ sơ ngoại lệ vô chủ. Sơn giữ tệp và chỉ định đầu mối, Vy chạy lại, Trang duyệt mở khi sổ khớp.",
        "CR-35 proposes automatic release after three minutes without a reply. Trang requests evidence on late successes, user wording and lookup timing. Pause for duplicate credits or debits, mismatched availability or an unowned exception. Sơn preserves evidence and assigns ownership; Vy retests and Trang authorizes restart after reconciliation.",
      ],
    },
  ],
  assignments: [
    {
      id: "discovery",
      title: [
        "1. Đối chiếu nhật ký và xác định chỗ thiếu",
        "1. Reconcile events and identify gaps",
      ],
      prompt: [
        "Dựng dòng thời gian W02 và W03. Cho biết điều đã biết, điều cần tra và ai xác nhận. Viết thước đo cho 38/40.",
        "Build W02 and W03 timelines. Mark what is known, unknown and who verifies it. Define the 38/40 measure.",
      ],
      solution: [
        "W02 ghi một yêu cầu gốc, một lần lặp đúng, một xung đột và một bản lặp từ đối tác; Lâm kiểm mã, Huy kiểm số bút toán. W03 có 125.000 không khớp, Sơn giữ ngoại lệ đến khi có 120.000 đã xác minh và Trang duyệt. Tính số bản tin cập nhật trong 15 phút từ lúc nhận trên 40 bản tin kết quả hợp lệ; giữ lỗi và hết thời gian xử lý trong mẫu. Ca chưa có phản hồi từ đối tác theo dõi riêng.",
        "W02 has an original request, a matching replay, a conflicting reuse and a partner replay; Lâm verifies references and Huy counts postings. In W03 Sơn holds the mismatch until the verified 120,000 and Trang's approval. Count results reflected within 15 minutes of receipt over 40 valid result messages, including processing failures and timeouts. Track missing partner replies separately.",
      ],
      rubric: [
        "Phân biệt lỗi thực tế với chỗ chưa có bằng chứng và nêu người tiếp nhận.",
        "Distinguishes observed defects from gaps and assigns owners.",
      ],
      lessonIds: ["elicitation-05", "thinking-05"],
    },
    {
      id: "model",
      title: [
        "2. Mô hình hóa sổ, khoản giữ và khả dụng",
        "2. Model posted, held and available amounts",
      ],
      prompt: [
        "Vẽ trạng thái chờ, đã ghi, thất bại, đang đối soát và đã trả. Tính ba số ở W01, W03 và W04.",
        "Model pending, posted, failed, under review and reversed. Calculate the three balances for W01, W03 and W04.",
      ],
      solution: [
        "Chờ: 500.000 đã ghi, 120.000 giữ, 380.000 khả dụng. Thành công: 380.000, 0, 380.000. W03 trước duyệt giữ 380.000, 0, 380.000; ghi bù hợp lệ thì 500.000, 0, 500.000. W04 T-24 sau nhả là 500.000, 0, 500.000. T-25 chưa rõ là 500.000, 80.000, 420.000, còn chờ Sơn.",
        "Pending: 500,000 posted, 120,000 held, 380,000 available. Success: 380,000, 0, 380,000. W03 before approval stays 380,000, 0, 380,000; verified reversal yields 500,000, 0, 500,000. W04 T-24 after release: 500,000, 0, 500,000. Unknown T-25: 500,000, 80,000, 420,000 pending Sơn's review.",
      ],
      rubric: [
        "Có phép tính đúng, điều kiện chuyển và dấu vết giao dịch gốc.",
        "Includes correct arithmetic, transition guards and original transaction evidence.",
      ],
      lessonIds: ["system-08", "system-10", "doc-07"],
    },
    {
      id: "rules",
      title: [
        "3. Viết quy tắc giữ tiền và gửi lặp",
        "3. Specify holds and replay behavior",
      ],
      prompt: [
        "Viết tiêu chí chấp nhận cho cùng K-17, K-17 khác tiền, EVT-17 lặp, thất bại chắc chắn và chưa rõ. Ghi kết quả màn hình và sổ.",
        "Specify acceptance criteria for matching K-17, conflicting K-17, repeated EVT-17, known failure and unknown outcome. Record UI and ledger results.",
      ],
      solution: [
        "Cùng chi tiết thì tra T-17, chỉ một giữ; khác tiền từ chối và không đổi sổ; EVT-17 lặp vẫn một bút toán và một thông báo nghiệp vụ. Thất bại đã xác nhận nhả đúng một lần mà không trừ. Chưa rõ giữ 80.000 và báo đang đối soát theo mã T-25. Hai khoản đang giữ không được làm khả dụng âm.",
        "Matching details resolve T-17 with one hold. Conflicting amount is denied without changes. Repeated EVT-17 yields one posting and one business notice. Confirmed failure releases once without a debit. Unknown T-25 retains 80,000 and displays review with the original reference. Concurrent holds must not make availability negative.",
      ],
      rubric: [
        "Có điều kiện, số trước/sau, mã liên hệ và tác động phép lặp.",
        "Includes conditions, balances, references and replay side effects.",
      ],
      lessonIds: ["requirements-09", "doc-06", "tech-15"],
    },
    {
      id: "delivery",
      title: [
        "4. Nghiệm thu trả tiền và quyết định thử tiếp",
        "4. Test reversals and decide whether to continue",
      ],
      prompt: [
        "Viết ca nghiệm thu cho mất phản hồi, lệch tiền trả, tệp gửi lại và sai khác số dư. Mẫu thử có 0/40 bút toán trùng, 39/40 cập nhật đúng giờ và một ngoại lệ số tiền chưa có người xử lý. Đánh giá CR-35 và xuất portfolio.",
        "Write UAT for lost responses, reversal mismatch, file replay and balance discrepancies. A pilot has 0/40 duplicate postings, 39/40 timely updates and one unowned amount mismatch. Evaluate CR-35 and export the portfolio.",
      ],
      solution: [
        "Kiểm T-25 còn giữ, W03 chưa cộng ở 125.000, RV-17 đúng và đã duyệt cộng một lần 120.000, gửi lại giữ số và lịch sử. Hai thước đo đạt trong mẫu nhưng ngoại lệ chưa có người nhận kích hoạt dừng. Giao Sơn xác minh, Vy kiểm lại, Trang quyết mở. Hoãn CR-35 đến khi có cơ chế tra được kết quả, mốc hỗ trợ và quyết định về giữ. Lưu bảng truy vết, ca kiểm, dấu tệp và điều kiện bàn giao.",
        "Verify T-25 remains held, 125,000 posts nothing, approved RV-17 posts one 120,000 credit and replay preserves balances and history. Both metrics meet sampled targets but the unowned exception triggers a pause. Sơn investigates, Vy retests, Trang decides restart. Defer CR-35 until lookup, support timing and hold rules are proven. Include traceability, tests, file evidence and gates.",
      ],
      rubric: [
        "Có kết quả sổ, điều kiện dừng, vai, giới hạn mẫu và hồ sơ kiểm được.",
        "Includes ledger evidence, pause conditions, owners, sample limits and reviewable artifacts.",
      ],
      lessonIds: ["requirements-08", "test-08", "project-09", "career-03"],
    },
  ],
};
