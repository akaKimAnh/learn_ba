import type { InterviewScenario, ProjectCase } from "./company";

export const bankingInterviews: InterviewScenario[] = [
  {
    id: "mach-nuoc",
    title: [
      "Mạch Nước · Đã tiếp nhận hay đã quyết toán?",
      "Mạch Nước · Accepted or settled?",
    ],
    exit: {
      route: "/cases?project=mach-nuoc&assignment=model",
      label: [
        "Về bài mô hình trạng thái chuyển khoản",
        "Return to the transfer model",
      ],
    },
    nodes: {
      request: {
        role: [
          "My · Chăm sóc khách Ngân hàng Đồi Mơ",
          "My · Đồi Mơ Bank support",
        ],
        message: [
          "Màn hình vừa có ACK-42, rồi cổng hỏi trạng thái hết thời gian chờ. Khách hỏi có nên gửi lại 650.000 đồng không.",
          "The screen has ACK-42, then the status lookup times out. The customer asks whether to send another VND 650,000 transfer.",
        ],
        choices: [
          {
            label: [
              "Tra lệnh gốc theo mã đã cấp và xem dấu quyết toán riêng.",
              "Look up the original instruction and its separate settlement evidence.",
            ],
            consequence: [
              "N01 ghi ACK-42 là đưa vào hàng chờ, chưa xác nhận quyết toán. Quân quản lý sổ mạng có thể đối chiếu.",
              "N01 says ACK-42 queued the payment without establishing settlement. Quân can reconcile it against the network ledger.",
            ],
            next: "ledger",
          },
          {
            label: [
              "Báo đã tới ngân hàng nhận vì có ACK.",
              "Tell the customer the receiving bank has the funds because an ACK exists.",
            ],
            consequence: [
              "Khách nhận lời báo sai khi chưa có kết quả giữa hai ngân hàng.",
              "The customer gets a false completion notice without an interbank result.",
            ],
          },
        ],
      },
      ledger: {
        role: [
          "Quân · Phụ trách đối soát mạng",
          "Quân · Network reconciliation lead",
        ],
        message: [
          "Bản ghi ST-42 xác nhận quyết toán đúng mã và số tiền. Ngân hàng Bến Sậy chưa gửi xác nhận ghi có cho người nhận.",
          "ST-42 confirms settlement for the correct transfer and amount. Bến Sậy Bank has not confirmed posting to the recipient.",
        ],
        choices: [
          {
            label: [
              "Báo đã quyết toán giữa hai ngân hàng, còn chờ xác nhận ghi có nếu cần; giữ cùng mã tra cứu.",
              "Report interbank settlement while beneficiary posting awaits confirmation; preserve the lookup reference.",
            ],
            consequence: [
              "Trạng thái rõ cho cả hai mốc, khách không bị thúc gửi một lệnh khác.",
              "Both milestones are visible without prompting a duplicate transfer.",
            ],
          },
          {
            label: [
              "Đánh dấu đã ghi có cho khách vì ST-42 là đủ.",
              "Mark beneficiary credit as complete because ST-42 is enough.",
            ],
            consequence: [
              "Dấu mạng xác nhận một việc khác; chưa có bằng chứng ở tài khoản người nhận.",
              "Network evidence proves a different event; beneficiary posting is still unverified.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "mach-nuoc-dual",
    title: [
      "Mạch Nước · Ai được phép xử lý ngoại lệ?",
      "Mạch Nước · Who may resolve the exception?",
    ],
    exit: {
      route: "/cases?project=mach-nuoc&assignment=rules",
      label: [
        "Về bài quy tắc kiểm soát hai người",
        "Return to the dual-control assignment",
      ],
    },
    nodes: {
      request: {
        role: ["Bảo · Người lập đề nghị", "Bảo · Exception maker"],
        message: [
          "N02 cho thấy mã giao dịch khớp nhưng báo cáo chênh 10.000 đồng. Tôi đã lập yêu cầu sửa, quản lý đề nghị tôi tự duyệt cho kịp ca.",
          "N02 has a matching transfer ID but a VND 10,000 discrepancy. I raised a correction, and management asks me to approve it before shift end.",
        ],
        choices: [
          {
            label: [
              "Giữ ngoại lệ mở, tìm nguồn chênh và giao một người có quyền độc lập duyệt.",
              "Keep the exception open, investigate the mismatch and assign an independent authorized reviewer.",
            ],
            consequence: [
              "Lệnh giữ nguyên. Bạn chuyển hồ sơ chênh và dấu gốc cho Hà, người duyệt khác người lập.",
              "The transfer is unchanged. Hà receives the discrepancy and original evidence as a separate reviewer.",
            ],
            next: "review",
          },
          {
            label: [
              "Cho người lập tự duyệt nếu giờ bàn giao sắp tới.",
              "Allow the maker to approve close to handover.",
            ],
            consequence: [
              "Ngoại lệ chưa được xác minh độc lập. Không nên coi việc gấp là bằng chứng đúng.",
              "The exception lacks independent review. Schedule pressure is not evidence.",
            ],
          },
        ],
      },
      review: {
        role: ["Hà · Người duyệt vận hành", "Hà · Operations checker"],
        message: [
          "Tôi nhận tệp đã sửa khớp 210.000 đồng. Tôi duyệt bản này, nhưng sau đó có ai thay trường số tiền trước khi thực hiện thì sao?",
          "I received a corrected file matching VND 210,000 and approved this revision. What if the amount field changes before execution?",
        ],
        choices: [
          {
            label: [
              "Buộc kiểm tra lại bản đã duyệt; nếu đổi dữ liệu thì về chờ duyệt, giữ dấu cả hai người.",
              "Check the approved revision at execution; require fresh approval after a data change and retain both actors.",
            ],
            consequence: [
              "Bản mới chưa tự có quyền thực hiện, có thể tra ai lập, ai duyệt bản nào và lúc nào.",
              "The new revision has no inherited authorization. Both actors, versions and times are traceable.",
            ],
          },
          {
            label: [
              "Giữ phê duyệt cũ nếu vẫn cùng mã ngoại lệ.",
              "Keep the old approval when the exception ID is unchanged.",
            ],
            consequence: [
              "Đã duyệt một nội dung nhưng có thể thực hiện nội dung khác.",
              "Approval and execution can refer to different data.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "mach-nuoc-return",
    title: [
      "Mạch Nước · Trả tiền sau khi đã quyết toán",
      "Mạch Nước · Return after settlement",
    ],
    exit: {
      route: "/cases?project=mach-nuoc&assignment=delivery",
      label: [
        "Về bài nghiệm thu và đối soát",
        "Return to acceptance and reconciliation",
      ],
    },
    nodes: {
      request: {
        role: [
          "Phương · Vận hành Ngân hàng Bến Sậy",
          "Phương · Bến Sậy Bank operations",
        ],
        message: [
          "Đã nhận 650.000 đồng giữa hai ngân hàng nhưng không thể ghi có người nhận trong ca mô phỏng. Tôi gửi yêu cầu trả Q-42 rồi. Lệnh gốc đổi sang Thất bại được chưa?",
          "Interbank settlement of VND 650,000 is recorded, but we cannot post to the recipient in this fixture. I sent return request Q-42. Should the original payment now show Failed?",
        ],
        choices: [
          {
            label: [
              "Giữ dấu quyết toán gốc, theo dõi đề nghị và chứng từ trả riêng.",
              "Retain original settlement and track the request and return proof separately.",
            ],
            consequence: [
              "Q-42 chỉ là yêu cầu. Khi có RT-42 đã quyết toán mới có bằng chứng khoản trả hoàn tất.",
              "Q-42 is only a request. Completion needs settled return RT-42.",
            ],
            next: "reconciled",
          },
          {
            label: [
              "Đổi lệnh gốc thành Thất bại và xóa dấu quyết toán.",
              "Mark the original Failed and remove the settlement entry.",
            ],
            consequence: [
              "Mất lịch sử chuyển tiền đã xảy ra giữa hai ngân hàng.",
              "This erases the completed interbank movement.",
            ],
          },
        ],
      },
      reconciled: {
        role: [
          "Quân · Phụ trách đối soát mạng",
          "Quân · Network reconciliation lead",
        ],
        message: [
          "Tệp sau có RT-42, đúng 650.000, liên hệ lệnh gốc; cùng thông tin đến lần nữa. Khi nào báo đã trả và bao nhiêu lần ghi?",
          "A later file contains RT-42 for 650,000 linked to the original. The same information arrives again. When can we report returned and how many effects do we record?",
        ],
        choices: [
          {
            label: [
              "Chỉ báo đã trả ở lớp mạng khi chứng từ khớp; ghi đúng một giao dịch trả, giữ trạng thái ghi có riêng.",
              "Report return settlement after matching evidence; post one return transaction and track account credit separately.",
            ],
            consequence: [
              "Tra được cả hai lần quyết toán. Nhận lại RT-42 không tạo bút toán hay lời báo nghiệp vụ thứ hai.",
              "Both settlements stay traceable. Replay of RT-42 creates no second posting or business notice.",
            ],
          },
          {
            label: [
              "Lấy hai bản ghi RT-42 làm hai khoản trả.",
              "Treat both deliveries of RT-42 as separate returns.",
            ],
            consequence: [
              "Số tiền bị trả hai lần chỉ vì nguồn gửi lại thông báo.",
              "A transport replay would double the return.",
            ],
          },
        ],
      },
    },
  },
];

export const bankingCase: ProjectCase = {
  id: "mach-nuoc",
  draftPrefix: "banking-mach-nuoc-",
  title: [
    "Chuyển khoản liên ngân hàng Mạch Nước",
    "Mạch Nước Interbank Payments",
  ],
  scenarioIds: ["mach-nuoc", "mach-nuoc-dual", "mach-nuoc-return"],
  references: [
    "bis-cpmi-glossary",
    "fednow-return-reference",
    "owasp-log",
    "ba-rules",
    "istqb-acceptance-testing",
    "istqb-test-traceability",
  ],
  sections: [
    {
      name: [
        "N00 · Đề bài, vai trò và phạm vi",
        "N00 · Brief, roles and scope",
      ],
      text: [
        "Mạch Nước là mạng chuyển khoản giả lập giữa Ngân hàng Đồi Mơ và Ngân hàng Bến Sậy. My hỗ trợ khách, Quân giữ báo cáo mạng, Phương quản vận hành bên nhận, Bảo lập xử lý ngoại lệ, Hà duyệt và Yến kiểm thử. Đợt thử có 40 lệnh và sự kiện trả toàn bộ theo đồng Việt Nam giả lập; không chạy tiền hoặc kết nối hệ thống thật. Đích: 0 lời báo quyết toán thiếu bằng chứng trên 40 lệnh và ít nhất 38/40 bản tin quyết toán hợp lệ hiển thị đúng trong 5 phút từ lúc nhận. Tính lỗi sau thời điểm nhận vào mẫu; bản tin chưa đến theo dõi riêng.",
        "Mạch Nước is a fictional payment network for Đồi Mơ Bank and Bến Sậy Bank. My handles support, Quân owns network reports, Phương represents receiving operations, Bảo makes exception requests, Hà checks and Yến tests. The pilot uses 40 synthetic transfers with associated full-return events in VND, without live funds or connectivity. Target no settlement claims without evidence across 40 transfers, and at least 38 of 40 valid settlement messages displayed correctly within five minutes of receipt. Include failures after receipt; track missing events separately.",
      ],
    },
    {
      name: [
        "N01–N04 · Chứng từ và nhật ký giả lập",
        "N01–N04 · Synthetic reports and evidence",
      ],
      text: [
        "Dấu giờ trong bài dùng UTC+7. Đọc mã tham chiếu, số tiền, nguồn và loại chứng từ trước khi đổi trạng thái.",
        "Times use UTC+7. Compare reference, amount, source and evidence type before changing state.",
      ],
      records: [
        {
          id: "N01 / MB-42",
          detail: [
            "Đồi Mơ nhận MB-42 số 650.000 lúc 09:00. ACK-42 lúc 09:01 chỉ đưa lệnh vào hàng chờ. Hỏi trạng thái lúc 09:02 không có phản hồi. Sổ mạng có ST-42 quyết toán đúng số lúc 09:06. Chưa có xác nhận ghi có của Bến Sậy.",
            "Đồi Mơ accepts MB-42 for 650,000 at 09:00. ACK-42 at 09:01 means queued. The 09:02 lookup has no reply. Network evidence ST-42 settles the matched amount at 09:06. There is no beneficiary posting confirmation from Bến Sậy.",
          ],
        },
        {
          id: "N02 / EX-08",
          detail: [
            "Sổ gửi của MB-08 ghi 210.000. Tệp đối soát lúc 10:30 ghi 200.000 cùng mã. Bảo tạo hồ sơ EX-08/v1. Tệp sửa 10:45 khớp 210.000; Bảo đính bản v2, Hà duyệt v2 lúc 10:48.",
            "MB-08's sender record says 210,000. The 10:30 reconciliation file says 200,000 for the same reference. Bảo opens EX-08/v1. A 10:45 corrected file matches 210,000, Bảo attaches v2 and Hà approves v2 at 10:48.",
          ],
        },
        {
          id: "N03 / Q-42, RT-42",
          detail: [
            "11:00 Bến Sậy gửi Q-42 vì chưa ghi có được. 11:18 sổ mạng xác nhận RT-42 trả toàn bộ 650.000, liên kết MB-42. Bản tin RT-42 gửi lại 11:21. Xác nhận ghi có hồi tiền của Đồi Mơ còn chờ.",
            "At 11:00 Bến Sậy sends Q-42 because recipient posting failed. At 11:18 the network confirms a full 650,000 return RT-42 linked to MB-42. RT-42 is replayed at 11:21. Đồi Mơ has not yet confirmed customer credit from the return.",
          ],
        },
        {
          id: "N04 / MB-55",
          detail: [
            "Biên nhận cho biết MB-55 bị từ chối trước quyết toán do thiếu trường tham chiếu. Không có mã ST hoặc RT; cần hướng dẫn khách sửa thông tin nếu muốn tạo lệnh khác.",
            "The receipt shows MB-55 was rejected before settlement due to a missing reference field. No ST or RT evidence exists; provide correction guidance if the customer wants a new transfer.",
          ],
        },
      ],
    },
    {
      name: ["N05 · Quy tắc và luồng đề xuất", "N05 · Proposed rules and flow"],
      text: [
        "Hiện bản thử cũ hiển thị Hoàn tất khi cổng tiếp nhận. Sửa thành Đã nhận → Đang chờ → Đã quyết toán khi có chứng từ đúng mã và số tiền; từ chối trước quyết toán là nhánh riêng. Trạng thái ghi có người nhận thuộc nguồn bên nhận. Không tạo lệnh mới khi tra cứu hết giờ. Bản tin đã xử lý chỉ dùng lại kết quả theo mã; nếu cùng mã nhưng khác dữ liệu thì gắn cờ. Đề nghị trả không tạo tiền. Khoản trả đã quyết toán phải có mã riêng và liên kết lệnh gốc; không ghi đè quyết toán cũ. Quyết định ngoại lệ cần người lập và người duyệt khác nhau, có quyền đúng phạm vi; bản đã duyệt phải khớp bản thực hiện.",
        "The current trial displays Complete on gateway acceptance. Use Received → Queued → Settled only when the network reference and amount match. Pre-settlement rejection is separate. Beneficiary posting comes from the receiving source. Do not send a new transfer after a lookup timeout. Replay returns the recorded result; flag a reused ID with different data. A return request creates no money movement. Settled returns have their own IDs and original-transfer linkage without rewriting original settlement. Manual exceptions require distinct authorized maker and checker, and the executed revision must match approval.",
      ],
    },
    {
      name: [
        "N06 · Đề nghị thay đổi và chạy thử",
        "N06 · Change request and trial",
      ],
      text: [
        "CR-44 muốn bỏ kiểm của người thứ hai với chênh tiền nhỏ. Đánh giá hậu quả sai tiền, phạm vi và cách giảm thời gian mà giữ được kiểm độc lập. Dừng thử nếu báo quyết toán từ ACK, thực hiện bản chưa duyệt hoặc trả lặp. Quân giữ sổ, Hà xác minh bản duyệt, Yến chạy lại, Phương xác nhận trạng thái bên nhận. Người duyệt vận hành quyết mở lại khi bằng chứng đủ.",
        "CR-44 would remove the second reviewer for small discrepancies. Assess amount errors, scope and faster approaches retaining independent review. Pause on settlement claims from ACKs, unapproved execution or duplicate returns. Quân retains reports, Hà verifies approval versions, Yến retests and Phương verifies receiving evidence. Operations approval is required to reopen on evidence.",
      ],
    },
  ],
  assignments: [
    {
      id: "discovery",
      title: [
        "1. Lần theo lệnh và nguồn chứng từ",
        "1. Trace the transfer and evidence sources",
      ],
      prompt: [
        "Dựng dòng thời gian MB-42 và MB-55. Giải thích dữ liệu nào đủ để đổi trạng thái và định nghĩa phép đo 38/40.",
        "Build MB-42 and MB-55 timelines. Identify status evidence and define the 38/40 metric.",
      ],
      solution: [
        "ACK-42 chỉ xếp hàng, hết thời gian tra không đổi kết quả. ST-42 lúc 09:06 xác nhận giữa ngân hàng, ghi có còn chờ Bến Sậy. MB-55 bị từ chối trước quyết toán và không có khoản trả. Đếm số bản tin quyết toán hợp lệ phản ánh đúng trong 5 phút từ nhận trên 40 bản tin hợp lệ; theo dõi thiếu bản tin riêng.",
        "ACK-42 only queues the payment; timeout is inconclusive. ST-42 confirms interbank settlement at 09:06, while Bến Sậy posting is pending. MB-55 was rejected before settlement and has no return. Count correct readings within five minutes of receipt across 40 valid settlement messages; track missing inputs separately.",
      ],
      rubric: [
        "Có nguồn, giờ, mã chứng từ và mẫu số đúng.",
        "Includes source, time, reference and correct denominator.",
      ],
      lessonIds: ["elicitation-05", "thinking-05"],
    },
    {
      id: "model",
      title: [
        "2. Mô hình hóa quyết toán và trả",
        "2. Model settlement and return",
      ],
      prompt: [
        "Vẽ mô hình trạng thái riêng cho lệnh, ghi có, đề nghị trả và giao dịch trả. Cho biết trạng thái sau ACK-42, ST-42, Q-42, RT-42 và khi RT-42 lặp.",
        "Model separate state tracks for transfer, beneficiary posting, return request and return transfer. State the result after ACK-42, ST-42, Q-42, RT-42 and replay.",
      ],
      solution: [
        "ACK-42 = Đang chờ; ST-42 = Đã quyết toán, chưa có dấu ghi có. Q-42 mở đề nghị, không đổi quyết toán gốc. RT-42 xác nhận một khoản trả 650.000, còn chờ dấu ghi có hồi tiền của Đồi Mơ; lần lặp không thêm khoản. Không gộp nhánh từ chối MB-55 với nhánh trả.",
        "ACK-42 queues the transfer. ST-42 settles it while beneficiary credit is unverified. Q-42 opens a request without changing original settlement. RT-42 settles one 650,000 return while Đồi Mơ customer posting awaits evidence; replay adds nothing. Keep MB-55 rejection separate from return.",
      ],
      rubric: [
        "Tách bốn lớp trạng thái và giữ được liên hệ gốc–trả.",
        "Separates all four state tracks and preserves original-to-return traceability.",
      ],
      lessonIds: ["system-08", "system-10", "doc-07"],
    },
    {
      id: "rules",
      title: [
        "3. Viết kiểm soát hai người với EX-08",
        "3. Specify dual control for EX-08",
      ],
      prompt: [
        "Viết điều kiện ghi nhận chênh, quyết định theo v2 và ca thử tự duyệt hoặc sửa dữ liệu sau duyệt. Chọn trường nhật ký cần đối soát.",
        "Specify discrepancy handling, v2 approval, self-approval and post-approval edits. Identify necessary audit fields.",
      ],
      solution: [
        "EX-08/v1 chưa có dữ liệu khớp nên mở ngoại lệ chứ không đổi sổ. Bảo gắn bằng chứng v2, Hà có quyền duyệt độc lập; tự duyệt bị từ chối. Hệ thống kiểm phiên bản khi thực hiện, v3 cần duyệt mới. Ghi mã ngoại lệ, bản, mã gốc, nguồn báo cáo, hai tác nhân, thời gian, quyết định và kết quả.",
        "EX-08/v1 remains open without ledger changes. Bảo attaches v2 and authorized Hà approves independently; self-approval is denied. Check the revision at execution, requiring new approval for v3. Log exception and original IDs, revision, report source, both actors, timestamps, decision and outcome.",
      ],
      rubric: [
        "Có kiểm độc lập, mốc và dấu có thể kiểm lại; dữ liệu không đổi trước duyệt.",
        "Includes independent review, recheckable evidence and no premature changes.",
      ],
      lessonIds: ["doc-04", "tech-13", "tech-16"],
    },
    {
      id: "delivery",
      title: [
        "4. Nghiệm thu và bàn giao mạng Mạch Nước",
        "4. Test and hand over Mạch Nước",
      ],
      prompt: [
        "Lập ca kiểm ACK, mất phản hồi, từ chối trước ST, EX sai tiền, lệnh sửa khác bản và trả lặp. Mẫu có 0/40 báo sai, 38/40 phản ánh trong 5 phút, một ca trả còn chờ ghi có. Đánh giá CR-44 và xuất hồ sơ.",
        "Test ACK, lookup timeout, pre-settlement rejection, amount mismatch, changed approval revision and replayed return. The pilot has 0/40 false notices, 38/40 timely updates and one return awaiting customer credit. Assess CR-44 and export the portfolio.",
      ],
      solution: [
        "Ba lớp kết quả đối chiếu theo nguồn gốc; mỗi lệnh hoặc khoản trả chỉ có tác động một lần. Mẫu đạt hai đích nhưng chưa cho biết tỷ lệ ở quy mô lớn. Phân một người ở Đồi Mơ theo dõi ghi có, hẹn lúc cập nhật và giữ chưa hoàn tất ở lớp tài khoản. Không bỏ người duyệt theo CR-44; thử rút ngắn hàng đợi kiểm, ghi điều kiện dừng và người mở lại. Hồ sơ gồm mô hình, bảng quyết định, ca kiểm, nhật ký và người nhận việc.",
        "Verify each outcome against its own authority and permit one effect per transaction. Sample meets targets without establishing performance at scale. Assign an owner and customer-update deadline for the pending Đồi Mơ credit. Keep dual control under CR-44, consider reducing reviewer queue time, and document pause and restart ownership. Include models, rules, tests, logs and handover.",
      ],
      rubric: [
        "Có sáu ca quan sát được, quyết định có điều kiện, giới hạn mẫu và người sở hữu việc còn mở.",
        "Six observable cases, a conditional decision, sample limits and accountable open work.",
      ],
      lessonIds: ["requirements-08", "test-08", "project-09", "career-03"],
    },
  ],
};
