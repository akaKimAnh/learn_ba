import type { Copy } from "./company";

export interface Template {
  id: string;
  title: Copy;
  fields: Copy[];
  example: Copy;
  exampleTable?: {
    columns: Copy[];
    rows: Copy[][];
  };
  review: Copy[];
}

export const templates: Template[] = [
  {
    id: "brd",
    title: [
      "BRD · Nhu cầu và mục tiêu kinh doanh",
      "BRD · Business Requirements Document",
    ],
    fields: [
      [
        "Vấn đề, nhóm bị ảnh hưởng và số liệu gốc",
        "Problem, affected groups, and baseline",
      ],
      [
        "Mục tiêu, cách đo và thời điểm đánh giá",
        "Objectives, measures, and review date",
      ],
      [
        "Phạm vi, ngoài phạm vi, và ràng buộc",
        "Scope, exclusions, and constraints",
      ],
      [
        "Yêu cầu kinh doanh, rủi ro và người phê duyệt",
        "Business requirements, risks, and approver",
      ],
    ],
    example: [
      "BR-01: Quầy pha chế cần nhận lựa chọn mức đá đúng ngay lần đầu. Hiện 8/30 đơn mẫu phải hỏi lại. Sau hai tuần, mục tiêu dưới 10% trong 30 đơn giờ cao điểm. Phạm vi quầy tại chỗ, dùng lại máy in hiện có. Không gồm tích điểm. Hương duyệt và Nam đo kết quả.",
      "BR-01: The bar needs accurate ice preferences from the first ticket. In the baseline, 8/30 orders required clarification. After two weeks, target fewer than 10% across 30 peak-hour orders. Cover in-store counter orders with the current printer. Loyalty is excluded. Hương approves and Nam measures.",
    ],
    review: [
      [
        "Mục tiêu có số liệu và mốc đo.",
        "Objectives name a metric and a time.",
      ],
      [
        "Mỗi yêu cầu gắn với một nhu cầu đã được xác nhận.",
        "Each requirement traces to a confirmed need.",
      ],
    ],
  },
  {
    id: "srs",
    title: [
      "SRS · Đặc tả yêu cầu phần mềm",
      "SRS · Software Requirements Specification",
    ],
    fields: [
      ["Mục đích và ranh giới hệ thống", "Purpose and system boundary"],
      [
        "Người dùng, chức năng và trường hợp lỗi",
        "Users, capabilities, and exceptions",
      ],
      ["Dữ liệu và giao tiếp với hệ thống khác", "Data and integrations"],
      [
        "Chất lượng, giới hạn, và tiêu chí kiểm tra",
        "Quality attributes, constraints, and verification",
      ],
    ],
    example: [
      "SRS-05: Sau khi xác nhận M108, dữ liệu đơn ghi mã, giờ xác nhận và phiên bản. Phiếu gửi tới máy in hiện mã và từng mức đá. Nếu máy in không nhận phiếu, quầy báo “chờ in” và cho phép in lại cùng mã. Thử bằng cách ngắt máy in với đơn đã thu tiền.",
      "SRS-05: On confirmation, order M108 stores its code, confirmation time, and revision. The ticket sent to the printer displays the code and ice level for each item. If the printer does not receive it, show “waiting to print” and allow reprinting under the same code. Verify by disconnecting the printer after recording payment.",
    ],
    review: [
      [
        "Xử lý lỗi có kết quả mà người dùng quan sát được.",
        "Error behavior has an observable outcome.",
      ],
      [
        "Có cách kiểm tra dữ liệu và yêu cầu chất lượng.",
        "Data and quality requirements are verifiable.",
      ],
    ],
  },
  {
    id: "frd",
    title: [
      "FRD · Đặc tả hành vi chức năng",
      "FRD · Functional Requirements Document",
    ],
    fields: [
      ["Tên chức năng và người thực hiện", "Feature name and actor"],
      ["Điều kiện trước, dữ liệu đầu vào", "Preconditions and inputs"],
      ["Luồng chuẩn và luồng ngoại lệ", "Main and exception flows"],
      [
        "Kết quả, thông báo và liên kết yêu cầu",
        "Outcomes, messages, and requirement links",
      ],
    ],
    example: [
      "FR-02: Thu ngân mở M108 đang chờ pha. Chọn Không đá và lưu. Hệ thống giữ mã M108, ghi bản v2 và giờ sửa, rồi báo cho quầy pha chế. Nếu đã nhận pha mà chưa có duyệt của ca trưởng, giữ v1 và báo cần duyệt.",
      "FR-02: The cashier opens M108 while waiting for preparation, selects no ice, and saves. Keep M108, record revision 2 and the edit time, and notify the bar. If preparation started without approval, retain revision 1 and request shift-lead approval.",
    ],
    review: [
      [
        "Ai làm gì và hệ thống phản hồi ra sao được nêu rõ.",
        "The actor, action, and system response are explicit.",
      ],
      [
        "Mỗi ngoại lệ có trạng thái sau cùng.",
        "Each exception has an outcome.",
      ],
    ],
  },
  {
    id: "story",
    title: ["Câu chuyện người dùng", "User story"],
    fields: [
      [
        "Người dùng cần việc gì vì lý do gì?",
        "Who needs what capability and why?",
      ],
      ["Giới hạn câu chuyện", "Story boundary"],
      ["Cách biết câu chuyện đã hoàn thành", "Acceptance measures"],
    ],
    example: [
      "Là nhân viên pha chế, tôi muốn thấy dấu nhận biết phiếu vừa sửa để tránh pha theo lựa chọn cũ. Câu chuyện này chỉ gồm hiển thị phiên bản và dấu cập nhật. Khi M108 có v2, danh sách chờ hiện v2 và tô dấu “Đã sửa”.",
      "As a barista, I want updated tickets to stand out so I can avoid preparing drinks from old preferences. This story covers the displayed revision and update marker. When M108 becomes revision 2, the queue shows v2 and an “Updated” label.",
    ],
    review: [
      [
        "Lợi ích gắn với một người dùng cụ thể.",
        "The benefit is tied to a specific user.",
      ],
      [
        "Có thể kiểm tra giá trị mà không đoán ý tác giả.",
        "A tester can verify the expected value.",
      ],
    ],
  },
  {
    id: "acceptance",
    title: ["Tiêu chí nghiệm thu", "Acceptance criteria"],
    fields: [
      [
        "Điều kiện ban đầu và ví dụ dữ liệu",
        "Given: initial conditions and sample data",
      ],
      ["Hành động cần thử", "When: action under test"],
      ["Kết quả quan sát được", "Then: observable outcome"],
      [
        "Trường hợp sai, giới hạn hoặc ngoại lệ",
        "Error, boundary, or exception case",
      ],
    ],
    example: [
      "Với đơn M108 v1 đã thu tiền, chưa nhận pha, khi Linh đổi ít đá thành không đá, hệ thống hiển thị v2 với cùng mã, giữ giao dịch và báo cập nhật ở quầy pha chế. Khi M108 đã nhận pha mà chưa có duyệt, thay đổi không được lưu và hệ thống nhắc xin duyệt.",
      "Given paid order M108 v1 before preparation, when Linh changes light ice to no ice, then the system shows v2 under the same code, keeps the payment, and marks the update at the bar. When preparation has started without approval, the change is rejected and the interface directs staff to seek approval.",
    ],
    review: [
      [
        "Từng kết quả có thể đối chiếu trực tiếp.",
        "Each outcome can be verified directly.",
      ],
      [
        "Có ít nhất một ngoại lệ có ý nghĩa.",
        "A meaningful exception is covered.",
      ],
    ],
  },
  {
    id: "minutes",
    title: ["Biên bản cuộc họp", "Meeting minutes"],
    fields: [
      ["Ngày, mục tiêu, người tham gia", "Date, purpose, and attendees"],
      ["Dữ kiện quan sát và quyết định", "Observations and decisions"],
      [
        "Việc tiếp theo, người phụ trách, hạn",
        "Actions, owners, and deadlines",
      ],
      [
        "Câu hỏi còn mở và cách xác nhận biên bản",
        "Open questions and confirmation method",
      ],
    ],
    example: [
      "12/12, Linh và Vy mô tả phiếu cũ. Quyết định D-01: bản sửa giữ mã đơn. Nam xác nhận trước ngày 14/12 quy tắc duyệt sau lúc nhận pha. Mai xây bộ dữ liệu giả lập hôm sau. Mở: có cần âm báo khi phiếu đổi không? Gửi biên bản để từng người xác nhận phần việc.",
      "12 Dec, Linh and Vy described stale tickets. Decision D-01: revisions keep the original code. Nam will confirm by 14 Dec how approval works after preparation starts. Mai prepares synthetic cases tomorrow. Open: should updates make a sound? Circulate the minutes for action-owner confirmation.",
    ],
    review: [
      [
        "Tách quyết định khỏi điều đang hỏi.",
        "Decisions and open questions are distinguished.",
      ],
      [
        "Việc đã giao có người và thời hạn.",
        "Action items have owners and deadlines.",
      ],
    ],
  },
  {
    id: "rtm",
    title: [
      "Bảng nối yêu cầu với kiểm thử · RTM",
      "Requirements Traceability Matrix",
    ],
    fields: [
      ["Mã yêu cầu và nguồn", "Requirement ID and source"],
      ["Mục tiêu hoặc yêu cầu cha", "Objective or parent requirement"],
      [
        "Thiết kế và ca kiểm tra liên quan",
        "Linked design and verification cases",
      ],
      [
        "Trạng thái, phiên bản và chủ quyết định",
        "Status, revision, and decision owner",
      ],
    ],
    example: [
      "FR-02 | Linh, phỏng vấn 12/12 | BR-01 giảm hỏi lại | Luồng sửa đơn v2 | TC-02 sửa trước pha, TC-03 chặn khi thiếu duyệt | Đã duyệt v1 | Nam.",
      "FR-02 | Linh, 12 Dec interview | BR-01 reduce clarifications | Edit flow v2 | TC-02 pre-preparation edit, TC-03 block unapproved edit | Approved v1 | Nam.",
    ],
    review: [
      [
        "Truy ngược được nguồn của yêu cầu.",
        "The requirement has a traceable source.",
      ],
      [
        "Ít nhất một ca kiểm tra bao quát hành vi cụ thể.",
        "At least one test verifies concrete behavior.",
      ],
    ],
  },
  {
    id: "rules",
    title: ["Sổ quy tắc nghiệp vụ", "Business Rules Register"],
    fields: [
      ["Mã, chủ quy tắc và nguồn xác nhận", "ID, rule owner, and source"],
      ["Điều kiện áp dụng và quyết định", "Conditions and required decision"],
      ["Ngoại lệ và người duyệt ngoại lệ", "Exceptions and exception approver"],
      ["Ví dụ đúng và trường hợp bị chặn", "Allowed and rejected examples"],
    ],
    example: [
      "BR-02 | Nam xác nhận | Với đơn đã nhận pha, cần ca trưởng duyệt trước khi đổi mức đá. Trước khi nhận pha, thu ngân có thể tự sửa. M108 đang pha, không có duyệt, hệ thống giữ mức đá hiện tại.",
      "BR-02 | Confirmed by Nam | Once preparation starts, the shift lead must approve an ice edit. Before preparation, cashiers may edit directly. M108 is being prepared without approval, so the current ice level remains.",
    ],
    review: [
      [
        "Điều kiện đủ rõ để viết quyết định có/không.",
        "The condition supports a yes/no decision.",
      ],
      ["Ai có quyền duyệt được nêu cụ thể.", "The approval role is named."],
    ],
  },
  {
    id: "change",
    title: ["Phiếu yêu cầu thay đổi", "Change request"],
    fields: [
      ["ID, người yêu cầu và lý do", "ID, requester, and reason"],
      ["Phương án và ảnh hưởng tới phạm vi", "Options and scope effects"],
      [
        "Ảnh hưởng công sức, quy trình, dữ liệu và kiểm thử",
        "Effects on effort, process, data, and testing",
      ],
      ["Quyết định, người duyệt và thời điểm", "Decision, approver, and date"],
    ],
    example: [
      "CR-01: Hương đề nghị âm báo phiếu sửa. Có thể giữ dấu màu hoặc thêm âm cho máy quầy. Kiểm tra quyền bật/tắt và tiếng ồn giờ cao điểm. QA bổ sung thử thông báo khi máy tắt tiếng. Nam thử dấu màu hai ca trước khi Hương quyết định thêm âm.",
      "CR-01: Hương requests a sound for updated tickets. Options are keeping visual markers or adding a sound at the bar. Check who may toggle it and noise during peak hours. QA covers muted devices. Nam pilots visual indicators for two shifts before Hương decides on audio.",
    ],
    review: [
      [
        "Nêu ít nhất hai phương án có thể cân nhắc.",
        "At least two options can be compared.",
      ],
      [
        "Ghi rõ ai quyết định và bằng chứng cần có.",
        "Names the decision owner and evidence required.",
      ],
    ],
  },
  {
    id: "uat",
    title: [
      "Kế hoạch kiểm thử chấp nhận · UAT",
      "User Acceptance Testing plan",
    ],
    fields: [
      [
        "Phạm vi, ca thử và người nghiệp vụ chạy",
        "Scope, scenarios, and business testers",
      ],
      [
        "Dữ liệu giả lập, thiết bị và điều kiện bắt đầu",
        "Synthetic data, devices, and entry criteria",
      ],
      [
        "Cách ghi kết quả và xử lý lỗi",
        "Results recording and defect handling",
      ],
      [
        "Điều kiện chấp nhận, người ký và hồ sơ lưu",
        "Exit criteria, sign-off owner, and evidence",
      ],
    ],
    example: [
      "Nam và Vy chạy TC-02 và TC-03 trên máy quầy thử với M108. Cần bản FR-02 v1, máy in tương đương và đơn giả đã thu tiền. Ghi bản phiếu, giờ, đạt/chưa đạt. Nếu pha trùng hoặc dù đã pha vẫn sửa không duyệt, dừng thử triển khai. Nam tổng hợp và Hương ký khi rủi ro trọng yếu được xử lý.",
      "Nam and Vy run TC-02 and TC-03 on a test terminal with M108. Use FR-02 v1, a comparable printer, and synthetic paid orders. Capture revision, time, and pass/fail. Stop trial rollout if a duplicate drink is made or an unauthorized edit succeeds during preparation. Nam consolidates evidence and Hương signs when critical risks are resolved.",
    ],
    review: [
      [
        "Tiêu chí bắt đầu và kết thúc quan sát được.",
        "Entry and exit criteria are observable.",
      ],
      [
        "Người nghiệp vụ chịu trách nhiệm nghiệm thu.",
        "Business users own acceptance.",
      ],
    ],
  },
  {
    id: "use-case",
    title: [
      "Use case · Đặc tả tương tác",
      "Use case · Interaction specification",
    ],
    fields: [
      ["Mã, mục tiêu và biên hệ thống", "ID, goal and system boundary"],
      [
        "Vai chính, bên hỗ trợ và mốc khởi động",
        "Primary actor, supporting roles and trigger",
      ],
      ["Điều kiện trước và dữ liệu đầu vào", "Preconditions and inputs"],
      ["Luồng chính · đánh số từng bước", "Main flow · number each step"],
      [
        "Luồng thay thế và ngoại lệ · điểm rẽ và cách kết thúc",
        "Alternatives and exceptions · branch and outcome",
      ],
      [
        "Điều kiện sau, quy tắc và câu hỏi mở",
        "Postconditions, rules and open questions",
      ],
    ],
    example: [
      "UC-03 · Hoàn tất giữ ghế H07. Trong biên Đặt vé Mây Chiếu, Khách yêu cầu thanh toán một lượt giữ còn hiệu lực. 1. Hệ thống tính tổng. 2. Khách xác nhận. 3. Bên thanh toán trả mã giao dịch, trạng thái và mã giữ. 4. Hệ thống đối chiếu và cấp đúng một vé. Nhánh 3a: Bị từ chối, giữ còn hiệu lực thì cho thử lại; chưa có vé. Nhánh 3b: Không rõ kết quả, ghi Chờ đối soát và cho khách xem tiến độ. Sau thành công: vé gắn đúng ghế và suất, lượt giữ Đã xác nhận. Việc mở: xử lý tiền về sau khi ghế được thả, do người giữ quy tắc quyết.",
      "UC-03 · Complete seat hold H07. Within Mây Chiếu booking, Customer requests checkout for an active hold. 1. Compute total. 2. Customer confirms. 3. Payment provider returns transaction ID, status and hold reference. 4. Reconcile and issue one matching ticket. Branch 3a: A decline issues no ticket and permits retry while the hold is active. Branch 3b: An inconclusive result stays Pending reconciliation and the customer can check progress. Success: ticket matches the screening and seat; hold is Confirmed. Open decision: late payment after release, owned by the policy owner.",
    ],
    review: [
      [
        "Mốc khởi động là một sự kiện; điều kiện trước đã đúng tại mốc đó.",
        "The trigger is an event; preconditions already hold at that point.",
      ],
      [
        "Mỗi nhánh chỉ ra bước rẽ và trạng thái cuối hoặc bước quay lại.",
        "Each branch identifies its origin and its outcome or rejoin point.",
      ],
      [
        "Kết quả nói rõ vé, ghế và tiền ở trạng thái nào.",
        "Outcomes specify ticket, seat and payment state.",
      ],
    ],
  },
  {
    id: "prd",
    title: ["PRD · Định hướng sản phẩm", "PRD · Product requirements document"],
    fields: [
      ["Nhóm người dùng, vấn đề và bằng chứng", "Users, problem and evidence"],
      [
        "Kết quả cần đạt, cách đo và giới hạn an toàn",
        "Outcome, measurement and guardrails",
      ],
      [
        "Đợt phát hành: phần có và phần để sau",
        "Release scope and deferred work",
      ],
      [
        "Giả định, phụ thuộc và quyết định sau đợt thử",
        "Assumptions, dependencies and pilot decision",
      ],
    ],
    example: [
      "PRD-LT-01 · Ở tiệm Lá Thư, khách nhận sách và nhân viên quầy cần tìm đúng túi trong giờ cao điểm. Hiện 18/60 lượt mất hơn 8 phút kể từ khi xuất trình mã đến khi giao túi đúng. Thử ở một tiệm trong bốn cuối tuần, với tra cứu và kiểm mã túi. Mục tiêu tối đa 6/60 lượt vượt 8 phút và tỷ lệ giao nhầm không tăng. Giao tận nhà và tích điểm để sau. Quản lý quầy kiểm tra số liệu mỗi cuối tuần và quyết định có mở rộng hay cần sửa đợt thử.",
      "PRD-LT-01 · Lá Thư pickup customers and counter staff need to locate the right bag at peak time. At baseline, 18/60 collections take over eight minutes from code presentation to correct handover. Pilot order lookup and bag verification at one shop over four weekends. Target at most 6/60 beyond eight minutes with no rise in wrong-bag rate. Defer delivery and loyalty. The counter manager reviews evidence each weekend and decides whether to expand or revise.",
    ],
    review: [
      [
        "Chỉ số có mốc đo, mẫu so và người xem kết quả.",
        "The metric specifies the measurement window, comparison sample and reviewer.",
      ],
      [
        "Phần để sau và điều kiện để mở rộng được ghi riêng.",
        "Deferred scope and the expansion conditions are explicit.",
      ],
    ],
  },
  {
    id: "decision-table",
    title: [
      "Bảng quyết định · Điều kiện và cách xử lý",
      "Decision table · Conditions and outcomes",
    ],
    fields: [
      [
        "Mã quy tắc, phạm vi và người quyết",
        "Rule ID, scope and decision owner",
      ],
      ["Điều kiện và các giá trị có thể có", "Conditions and allowed values"],
      ["Các hàng điều kiện → hành động", "Condition rows → outcomes"],
      [
        "Dữ liệu chưa biết, điểm chồng và cách kiểm tra",
        "Unknowns, overlaps and verification",
      ],
    ],
    example: [
      "BR-R04 do quản lý quầy Lá Thư phụ trách. Dấu – nghĩa là điều kiện không ảnh hưởng đến kết quả ở hàng đó. Nếu mất mạng và chưa biết đơn còn hạn hay không, giữ Chờ nhận và xin quản lý chốt cách dự phòng.",
      "The Lá Thư counter manager owns BR-R04. A dash means the condition does not affect the outcome for that row. When an outage leaves validity unknown, keep Pending pickup and ask the manager to confirm the fallback.",
    ],
    exampleTable: {
      columns: [
        ["Hiệu lực đơn", "Order validity"],
        ["Mã túi", "Bag code"],
        ["Người nhận", "Recipient"],
        ["Cách xử lý", "Outcome"],
      ],
      rows: [
        [
          ["Hết hạn", "Expired"],
          ["–", "–"],
          ["–", "–"],
          ["Chặn giao", "Block handover"],
        ],
        [
          ["Còn hạn", "Active"],
          ["Lệch", "Mismatch"],
          ["–", "–"],
          ["Tìm đúng túi, giữ Chờ nhận", "Find bag, retain Pending pickup"],
        ],
        [
          ["Còn hạn", "Active"],
          ["Khớp", "Match"],
          ["Chưa xác minh", "Unverified"],
          [
            "Hướng dẫn xác minh, giữ Chờ nhận",
            "Request verification, retain Pending pickup",
          ],
        ],
        [
          ["Còn hạn", "Active"],
          ["Khớp", "Match"],
          ["Đã xác minh", "Verified"],
          ["Giao và ghi Đã nhận", "Complete handover and mark Collected"],
        ],
      ],
    },
    review: [
      [
        "Mỗi tổ hợp đã biết khớp đúng một hàng.",
        "Each known combination matches exactly one row.",
      ],
      [
        "Giá trị chưa biết có cách giữ an toàn và người chốt.",
        "Unknown inputs have a safe hold and a decision owner.",
      ],
    ],
  },
  {
    id: "data-dictionary",
    title: ["Từ điển dữ liệu", "Data dictionary"],
    fields: [
      ["Tên nghiệp vụ và định nghĩa", "Business label and meaning"],
      ["Tên trường, kiểu và định dạng", "Field name, type and format"],
      [
        "Nguồn, người phụ trách và lúc cần có giá trị",
        "Source, owner and when required",
      ],
      [
        "Giá trị hợp lệ, ví dụ và dữ liệu thiếu",
        "Allowed values, examples and missing data",
      ],
    ],
    example: [
      "pickup_code · Mã nhận khách xuất trình để tìm đơn. Kiểu chữ, LT- rồi ba chữ số. Ví dụ LT-008, giữ số 0 đầu. Nguồn: phiếu nhận. Bắt buộc khi tra. Quản lý quầy duyệt định dạng. Khi trống, nhắc nhập mã trước khi tra.",
      "pickup_code · Code the customer presents to locate an order. Text, LT- plus three digits. Example LT-008, with leading zero intact. Source: claim ticket. Required for lookup. The counter manager approves the format. Prompt for a missing code before lookup.",
    ],
    review: [
      [
        "Tên, ý nghĩa và nguồn đủ rõ để phân biệt mã nhận với mã túi.",
        "The name, meaning and source distinguish the pickup code from the bag code.",
      ],
      [
        "Ví dụ giữ được số 0 đầu và ghi rõ cách xử lý khi thiếu dữ liệu.",
        "The example preserves leading zeroes and defines missing-data behavior.",
      ],
    ],
  },
  {
    id: "research-plan",
    title: ["Kế hoạch nghiên cứu người dùng", "User research plan"],
    fields: [
      [
        "Câu hỏi nghiên cứu và quyết định cần đưa ra",
        "Research question and decision",
      ],
      [
        "Nhóm người tham gia và tiêu chí mời",
        "Participants and recruitment criteria",
      ],
      [
        "Thông tin cho người tham gia và cách xin đồng ý",
        "Participant information and consent",
      ],
      [
        "Nhiệm vụ, cách ghi và dấu hiệu hoàn thành",
        "Task, notes and success evidence",
      ],
      [
        "Quan sát, cách hiểu và việc thử tiếp",
        "Observation, interpretation and follow-up",
      ],
    ],
    example: [
      "Gió Nhỏ · Chọn sửa tin nhắn hay biển nhận bánh. Mời người lần đầu tới tiệm, dùng mã giả G04. Giải thích mục đích, ai được xem ghi chú, hạn lưu và quyền dừng. Sau khi người thử đồng ý, giao nhiệm vụ tự tìm quầy. Ghi hướng đi, lần hỏi và mọi lần hỗ trợ. So kết quả ở lượt thử biển mới.",
      "Gió Nhỏ · Decide whether to revise the pickup message or sign. Recruit first-time visitors and use fictional code G04. Explain purpose, note access, retention and the option to stop. After consent, ask them to find pickup unaided. Record route, help requests and assistance. Compare with a later sign test.",
    ],
    review: [
      [
        "Nhiệm vụ không chỉ đường hoặc nói trước đáp án.",
        "The task does not give directions or reveal the outcome.",
      ],
      [
        "Có phạm vi đồng ý và cách ghi bằng chứng phù hợp.",
        "Consent scope and evidence collection are explicit.",
      ],
      [
        "Điều quan sát được tách khỏi cách hiểu và đề xuất.",
        "Observation remains separate from interpretation and proposed action.",
      ],
    ],
  },
  {
    id: "journey-map",
    title: ["Bản đồ hành trình khách hàng", "Customer journey map"],
    fields: [
      ["Người dùng, mục tiêu và phạm vi", "User, goal and scope"],
      ["Mốc, hành động và điểm chạm", "Stages, actions and touchpoints"],
      [
        "Bằng chứng, điều chưa rõ và biến thể",
        "Evidence, unknowns and variations",
      ],
      [
        "Chỗ khó, đề xuất, người phụ trách và cách đo",
        "Friction, opportunity, owner and measure",
      ],
    ],
    example: [
      "Gió Nhỏ · Khách lần đầu nhận G04, từ tin báo tới lúc nhận bánh. Tại cửa, P01 hỏi quầy. Nếu quầy thường đóng, hướng khách tới quầy thay thế. Quản lý quầy thử biển nhìn rõ từ cửa và đo tỷ lệ khách vào đúng hàng ngay lần đầu.",
      "Gió Nhỏ · A first-time visitor collects G04 from readiness message through handover. At the entrance, P01 asks which counter. If the regular counter is closed, route to the alternate counter. Operations tests a visible sign and measures correct queue choice on the first attempt.",
    ],
    exampleTable: {
      columns: [
        ["Mốc", "Stage"],
        ["Điểm chạm", "Touchpoint"],
        ["Điều quan sát", "Observation"],
      ],
      rows: [
        [
          ["Đọc tin", "Read message"],
          ["Tin nhắn", "Text message"],
          ["P01 thấy mã G04.", "P01 sees code G04."],
        ],
        [
          ["Tới cửa", "Arrive"],
          ["Biển hướng dẫn", "Wayfinding sign"],
          ["P01 đi vào hàng thanh toán.", "P01 joins checkout."],
        ],
        [
          ["Nhận bánh", "Collect order"],
          ["Nhân viên", "Counter staff"],
          [
            "P01 hỏi quầy rồi đưa mã.",
            "P01 asks where to collect and presents the code.",
          ],
        ],
      ],
    },
    review: [
      [
        "Có điểm chạm số, vật lý và con người.",
        "Includes digital, physical and human touchpoints.",
      ],
      [
        "Chỗ khó có bằng chứng và cách kiểm đề xuất.",
        "Friction has evidence and a plan to verify the improvement.",
      ],
    ],
  },
  {
    id: "test-case",
    title: ["Ca kiểm có thể làm lại", "Reproducible test case"],
    fields: [
      [
        "Mã ca, tình huống, quy tắc và mức rủi ro",
        "Case ID, scenario, rule and risk",
      ],
      [
        "Môi trường, phiên bản và điều kiện trước",
        "Environment, build and prerequisites",
      ],
      ["Dữ liệu giả và các bước thao tác", "Fictional test data and steps"],
      [
        "Kết quả mong đợi và trạng thái dữ liệu",
        "Expected feedback and persisted state",
      ],
      [
        "Kết quả thực, trạng thái chạy và bằng chứng",
        "Actual result, execution status and evidence",
      ],
      ["Cách đặt lại dữ liệu để chạy lại", "Fixture reset for reruns"],
    ],
    example: [
      "GN-T02 · Kiểm GN-R1 trên bản thử 0.5 với vai trò quầy. G04 và G07 đều Sẵn sàng. Mở G04, nhập G07 rồi thử giao. Mong đợi báo mã lệch, không giao và cả hai đơn vẫn Sẵn sàng. Khi chạy mẫu, cảnh báo đúng nhưng G07 đổi thành Đã nhận. Ghi Không đạt và lưu hai trạng thái làm bằng chứng. Đặt lại hai đơn trước khi chạy lại.",
      "GN-T02 · Check GN-R1 on test build 0.5 as a counter clerk. G04 and G07 are both Ready. Open G04, enter G07 and try handover. Expect a mismatch warning, no handover and both orders still Ready. In the sample run, the warning appears but G07 becomes Collected. Mark Failed and retain both states as evidence. Restore both fixtures before retesting.",
    ],
    review: [
      [
        "Người khác có thể chuẩn bị đúng dữ liệu, quyền và tình trạng ban đầu.",
        "Another tester can recreate the fixture, role and initial state.",
      ],
      [
        "Tách kết quả mong đợi khỏi kết quả đã thấy, gồm cả dữ liệu sau thao tác.",
        "Expected and observed results remain separate and include persisted data.",
      ],
      [
        "Nêu rõ Đạt, Không đạt hoặc Bị cản và căn cứ của trạng thái đó.",
        "Pass, fail or blocked status is supported by evidence.",
      ],
    ],
  },
  {
    id: "defect-report",
    title: ["Phiếu ghi lỗi", "Defect report"],
    fields: [
      ["Mã phiếu, tiêu đề, ngày và người ghi", "ID, title, date and reporter"],
      [
        "Yêu cầu, ca kiểm, lần chạy và bản thử",
        "Requirement, test case, run and build",
      ],
      [
        "Môi trường, vai trò, dữ liệu giả và cách làm lại",
        "Environment, role, fixtures and reproduction steps",
      ],
      [
        "Kết quả mong đợi, kết quả thực và bằng chứng",
        "Expected result, actual result and evidence",
      ],
      [
        "Ảnh hưởng, mức ưu tiên đề xuất và người xem xét",
        "Impact, proposed priority and reviewer",
      ],
      [
        "Trạng thái, bản sửa, kết quả kiểm lại",
        "Status, fixed build and retest outcome",
      ],
    ],
    example: [
      "D17 · Giao nhầm khi mã túi lệch. 10/10, QA Hạnh. R2/T2, lần chạy GN-52 trên SIT 0.5. Với vai trò quầy và G11, G12 đều Sẵn sàng, mở G11, nhập mã G12 rồi bấm giao. Mong đợi báo lệch và cả hai đơn vẫn Sẵn sàng. Thực tế G11 chuyển sang Đã nhận; G12 vẫn Sẵn sàng. Đính kèm ảnh trước và sau. Ảnh hưởng: có thể giao sai túi. Đề xuất xử lý trước khi thử tại quầy. Quản lý quầy và QA xem xét. Trạng thái Mới, chờ bản sửa để kiểm lại T2.",
      "D17 · Wrong handover with a mismatched bag code. 10 October, QA Hanh. R2/T2, run GN-52 on SIT 0.5. As counter staff with G11 and G12 both Ready, open G11, enter G12's code and confirm. Expect a mismatch warning and both orders to remain Ready. Actual: G11 becomes Collected, G12 stays Ready. Attach before-and-after screenshots. Impact: a wrong bag could be handed out. Propose fixing before the counter pilot. Counter manager and QA to review. Status New, awaiting a fix and confirmation with T2.",
    ],
    review: [
      [
        "Người khác có thể tìm căn cứ và lần thử đã phát hiện lỗi.",
        "A reviewer can locate the basis and failing run.",
      ],
      [
        "Các bước làm lại cho thấy điều mong đợi và điều đã xảy ra.",
        "Repeatable steps support separate expected and actual outcomes.",
      ],
      [
        "Bằng chứng đủ để xác minh và đã bỏ dữ liệu riêng tư.",
        "Evidence supports verification and removes private data.",
      ],
      [
        "Có người xem xét và mốc cập nhật kết quả kiểm lại.",
        "The report names a reviewer and a trigger for updating the retest result.",
      ],
    ],
  },
  {
    id: "release-decision",
    title: ["Phiếu quyết định phát hành", "Release decision record"],
    fields: [
      [
        "Phiên bản, phạm vi và xác nhận nghiệm thu",
        "Version, scope and sign-off",
      ],
      ["Kiểm tra sẵn sàng và giờ chuyển", "Readiness checks and cutover time"],
      [
        "Quyết định, người duyệt và đầu mối hỗ trợ",
        "Decision, owner and support contact",
      ],
      [
        "Tín hiệu dừng, cách đối soát và điều kiện mở lại",
        "Stop signal, reconciliation and resumption criteria",
      ],
    ],
    example: [
      "GN-REL-09 · Bản 0.9, quầy 1, giao thường. Thư xác nhận U1–U3 đạt. Chủ vận hành cho mở lúc 17:00 khi Hà trực, đã lưu danh sách đơn chờ và kiểm tra tra đơn, mã lệch đều đạt. Nếu có giao sai hoặc ghi trùng, dừng xác nhận ở quầy, giữ bằng chứng từng đơn và báo Hà. Hà cùng QA đối soát từ 17:00. Chủ vận hành quyết mở lại sau khi QA xác nhận biện pháp xử lý.",
      "GN-REL-09 · Build 0.9, standard pickup at counter 1. Thu accepts after U1–U3 pass. Operations opens at 17:00 if Ha is on call, pending orders are recorded and lookup and mismatch checks pass. A wrong or duplicate handover pauses confirmations; retain order evidence and contact Ha. Ha and QA reconcile orders since 17:00. Operations authorizes resumption after verification.",
    ],
    review: [
      [
        "Nghiệm thu và quyết định mở đều có phạm vi, bằng chứng và người duyệt.",
        "Acceptance and go-live each have scope, evidence and an owner.",
      ],
      [
        "Có dấu hiệu dừng quan sát được và hướng xử lý cho các đơn đã giao, còn chờ.",
        "The stop signal is observable and both completed and pending orders are covered.",
      ],
    ],
  },
  {
    id: "post-release-review",
    title: ["Đánh giá sau phát hành", "Post-release review"],
    fields: [
      [
        "Mục tiêu, phạm vi, thời gian và cách đếm",
        "Goal, scope, time window and counting rules",
      ],
      [
        "Mốc trước phát hành, kết quả sau phát hành và dữ liệu thiếu",
        "Baseline, live outcome and missing evidence",
      ],
      [
        "Giới hạn rủi ro, nguồn đối chiếu và sự việc đã xác minh",
        "Guardrail, cross-check sources and verified incidents",
      ],
      [
        "Quyết định, người duyệt, việc tiếp theo và ngày rà lại",
        "Decision, owner, action and review date",
      ],
    ],
    example: [
      "GN-PIR-01 · Quầy 1, giao thường, hai ca đối chiếu. Trước: 63/100 giao đúng trong ba phút. Sau: 89/120 đã xác minh, ba dấu giờ thiếu. Đích 75% còn chưa rõ. Hai cảnh báo cùng G41 được đối chiếu với sổ ca: một lượt giao đúng, rà lại nguyên nhân cảnh báo. Giữ phạm vi quầy 1. Chủ quầy xem lại sau hai ca đông với đủ dấu giờ và người trực quầy 2 sẵn sàng.",
      "GN-PIR-01 · Counter 1, standard pickup over two matched shifts. Baseline 63/100 correct within three minutes. Live: 89/120 verified with three missing timestamps. Achievement of 75% is uncertain. Two alerts for G41 reconcile to one correct pickup; investigate the alerts. Hold counter 1 and review after two comparable peak shifts with complete timestamps and counter 2 support ready.",
    ],
    review: [
      [
        "Giữ nguyên cách đếm khi so sánh và nói rõ dữ liệu thiếu.",
        "Before and after use the same counting rules and disclose missing evidence.",
      ],
      [
        "Có căn cứ về giới hạn rủi ro và điều kiện để đổi quyết định.",
        "The risk guardrail and conditions for changing the decision are documented.",
      ],
    ],
  },
  {
    id: "project-charter",
    title: ["Bản khởi động dự án", "Project charter"],
    fields: [
      [
        "Lời giao việc và vấn đề cần tìm hiểu",
        "Customer brief and problem to investigate",
      ],
      [
        "Mục tiêu, phạm vi và phần chưa duyệt",
        "Purpose, boundaries and pending scope",
      ],
      [
        "Trách nhiệm, quyền quyết và ngày gửi kết quả",
        "Responsibilities, decision authority and due date",
      ],
      [
        "Giả định, nguồn bằng chứng và việc cần kiểm",
        "Assumptions, evidence sources and open questions",
      ],
      ["Nhật ký quyết định và mốc xem lại", "Decision log and review trigger"],
    ],
    example: [
      "MM-CH-01 · Mộc Miên cần hiểu vì sao có lịch trùng chỉ được phát hiện khi khách tới. Phương duyệt quan sát điện thoại và tin nhắn ở một tiệm trong hai buổi, chưa duyệt xây app. Mai và Trâm cung cấp mẫu đã bỏ dữ liệu riêng tư. BA ghi lại lịch chồng và lượt khách hỏi lại, gửi kết quả 6/3. MM-D01 ghi phạm vi đã duyệt và mốc xem lại. Thanh toán nằm ngoài đợt tìm hiểu này.",
      "MM-CH-01 · Mộc Miên wants to understand conflicts discovered only on arrival. Phuong authorizes two sessions on phone and message booking at one site; software development remains pending. Mai and Tram share sanitized records. The BA measures overlaps and follow-up requests and submits findings on 6 March. MM-D01 records the agreed boundary and review date. Payments are outside this discovery effort.",
    ],
    review: [
      [
        "Mục đích nói được vấn đề cần tìm hiểu và bằng chứng cần có.",
        "Purpose names the issue to investigate and evidence needed.",
      ],
      [
        "Ghi rõ người quyết, phần đã duyệt và lúc xem lại.",
        "Names the decision owner, approved boundary and review trigger.",
      ],
    ],
  },
  {
    id: "clarification-log",
    title: ["Sổ làm rõ yêu cầu", "Requirement clarification log"],
    fields: [
      ["Mã câu hỏi, ngày và người nêu", "Question ID, date and requester"],
      [
        "Ví dụ, bản tham chiếu và điều chưa rõ",
        "Example, reference revision and ambiguity",
      ],
      [
        "Kết luận, căn cứ và người xác nhận",
        "Resolution, decision basis and authority",
      ],
      [
        "Trạng thái, phần cần sửa và người thực hiện",
        "Status, impacted artifacts and action owner",
      ],
      [
        "Ca kiểm, dữ liệu và lần rà soát tiếp",
        "Test case, fixture and next review",
      ],
    ],
    example: [
      "MM-Q04 · Khánh hỏi dùng giờ bấm hay xử lý. Phương xác nhận MM-B3 v1.1 dùng giờ hệ thống khi xét chốt: bấm 17:49:58, xử lý 17:50:01, hết hạn 17:50:00 thì từ chối và trả chỗ. Trạng thái Đã làm rõ. BA cập nhật MM-AC03B; Linh thử lời báo và lịch thợ trên bản tiếp theo. Nếu đổi sang giờ bấm, mở phiếu thay đổi riêng.",
      "MM-Q04 · Khanh asks whether click or processing time counts. Phuong confirms MM-B3 v1.1 uses system time at processing: click 17:49:58, process 17:50:01, expiry 17:50:00 means reject and release. Status Clarified. BA updates MM-AC03B; Linh checks feedback and availability on the next build. Open a separate request if switching to click time.",
    ],
    review: [
      [
        "Có căn cứ xác minh, bản tham chiếu và người có quyền.",
        "Includes a verifiable basis, revision and authority.",
      ],
      [
        "Đọc được kết quả, phần cập nhật và người kiểm lại.",
        "Makes the outcome, affected artifacts and verifier visible.",
      ],
    ],
  },
  {
    id: "capability-pilot",
    title: [
      "Bản phân tích năng lực và bước thử",
      "Capability analysis and pilot brief",
    ],
    fields: [
      ["Mục tiêu, phạm vi và mốc hiện tại", "Objective, scope and baseline"],
      [
        "Năng lực hiện tại, chỗ vướng và điều chưa biết",
        "Current capabilities, constraints and uncertainties",
      ],
      [
        "Năng lực tương lai và tiêu chí kết quả",
        "Future capabilities and outcome criteria",
      ],
      [
        "Phương án, điều kiện dừng, người quyết",
        "Options, stop condition and authority",
      ],
    ],
    example: [
      "MS-C01 · Mạch Sách cần biết ai đang giữ mỗi bản sách giữa hai nơi. Mẫu có 31/40 lượt hiển thị trong một phút và bốn hẹn đôi. So người trực chốt, danh sách chung và thay nền tảng. Thử danh sách chung cho 40 lượt ở hai nơi, đích 38/40 và không hẹn đôi. Lan dừng nếu có một hẹn đôi đã xác minh; giữ mã, đối soát sổ và trình Minh.",
      "MS-C01 · Mạch Sách needs verified reservation ownership for each copy across two branches. Baseline: 31/40 visible in one minute, four duplicates. Compare a designated confirmer, shared queue and platform replacement. Pilot the queue for 40 transfers at two sites, targeting 38/40 and no duplicates. Lan pauses on one verified duplicate, preserves IDs for reconciliation and escalates to Minh.",
    ],
    review: [
      [
        "Có năng lực mô tả được và chỉ số dùng cùng định nghĩa.",
        "Defines an observable capability and comparable metrics.",
      ],
      [
        "So phương án với cùng điều kiện và có bước thử quay về được.",
        "Compares with common criteria and defines a reversible pilot.",
      ],
    ],
  },
  {
    id: "negotiation-brief",
    title: ["Bản chuẩn bị đàm phán", "Negotiation preparation brief"],
    fields: [
      [
        "Điều cần quyết và người có thẩm quyền",
        "Decision question and authorized owner",
      ],
      [
        "Vai chịu tác động, lập trường, lợi ích và ví dụ",
        "Affected roles, positions, interests and examples",
      ],
      ["Tiêu chí chung và các phương án", "Agreed criteria and options"],
      [
        "Cách làm nếu chưa chốt và mốc xem lại",
        "Feasible alternative and review trigger",
      ],
    ],
    example: [
      "MS-N01 · Minh quyết phạm vi. Lan muốn giảm khách đợi khi mất mạng; Bảo muốn tránh hẹn đôi. Hương đưa ca tối. So báo đã nhận bằng phiếu tạm và chỉ chốt trong giờ có người theo tốc độ, giữ một lời hẹn và có dấu đối soát. Nếu chưa thỏa thuận, giữ luồng cũ và giao một người kiểm mã trong giờ đã có nhân sự. Minh xem lại sau khi Hương xác nhận lịch trực.",
      "MS-N01 · Minh owns scope. Lan needs fast responses during outages; Bao needs a single reliable commitment. Huong contributes evening evidence. Compare temporary acknowledgment with staffed-hours confirmation on speed, uniqueness and reconciliation. Without agreement, retain the existing flow and assign code checks in staffed hours. Minh reviews after Huong validates coverage.",
    ],
    review: [
      [
        "Tách điều các bên nói muốn khỏi lý do đã được hỏi lại.",
        "Separates stated positions from verified interests.",
      ],
      [
        "Cách làm tạm không cần nguồn lực chưa duyệt.",
        "The fallback does not rely on unapproved resources.",
      ],
    ],
  },
  {
    id: "weighted-decision",
    title: ["Bảng so phương án có trọng số", "Weighted option comparison"],
    fields: [
      [
        "Câu hỏi, điều kiện bắt buộc và phương án bị loại",
        "Question, mandatory criteria and screened-out options",
      ],
      [
        "Tiêu chí ưu tiên, trọng số và căn cứ chấm",
        "Preferences, weights and scoring evidence",
      ],
      [
        "Kết quả gốc và kết quả khi đổi giả định",
        "Base score and sensitivity results",
      ],
      [
        "Người quyết, ý kiến còn khác và mốc rà",
        "Decision owner, dissent and review point",
      ],
    ],
    example: [
      "MS-D02 · A bị loại vì cho hai nơi xác nhận cùng cuốn. B có điểm nhanh/dễ trực 4/2, C là 2/5. Trọng số 60/40: cả hai 3,2. Trọng số 70/30: B 3,4 và C 2,9. Minh duyệt thử B nếu Hương xác nhận ca tối có người và Lan được phép dừng. Rà lại sau ca thử.",
      "MS-D02 · A fails because two branches can promise the same copy. B scores 4/2 on speed/staffing; C scores 2/5. At 60/40 both score 3.2. At 70/30 B is 3.4 and C is 2.9. Minh authorizes a B pilot subject to Huong verifying evening coverage and Lan having pause authority. Revisit after the pilot.",
    ],
    review: [
      [
        "Loại phương án rớt điều bắt buộc trước khi tính điểm.",
        "Screens mandatory failure before scoring.",
      ],
      [
        "Giữ cả kết quả khi đổi trọng số và điều cần xác minh.",
        "Retains sensitivity results and verification needs.",
      ],
    ],
  },
  {
    id: "risk-register",
    title: ["Sổ theo dõi rủi ro", "Risk register"],
    fields: [
      [
        "Mã, nguyên nhân, sự kiện và hậu quả",
        "ID, cause, event and consequence",
      ],
      [
        "Mức khả năng, tác động và bằng chứng",
        "Likelihood, impact and evidence",
      ],
      [
        "Tín hiệu, giới hạn và người theo dõi",
        "Indicator, thresholds and monitoring owner",
      ],
      [
        "Kiểm soát, dự phòng và điều kiện mở lại",
        "Controls, contingency and resumption criteria",
      ],
      ["Rủi ro còn lại và ngày rà", "Residual risk and review date"],
    ],
    example: [
      "MS-R01 · Mất kết nối làm hai nơi thấy khác trạng thái, có thể hẹn đôi và khiến khách đi uổng. Tạm đánh giá vừa/cao từ diễn tập và mốc cũ. Lan theo dõi. Một bản lệch quá hai phút thì dừng chốt bản đó, Bảo đối soát. Một hẹn đôi thật thì dừng chốt tại hai nơi, giữ cả hai mã và báo Minh. Rà người trực ca tối trước mở lại.",
      "MS-R01 · Outages create stale status and may lead to conflicting promises and wasted trips. Initially medium/high based on rehearsal and earlier evidence. Lan monitors. If a copy diverges for over two minutes, pause that copy and have Bao reconcile. One verified duplicate pauses both sites, preserves both IDs and is escalated to Minh. Verify evening coverage before reopening.",
    ],
    review: [
      [
        "Phân biệt cảnh báo sớm, sự cố thật và phản ứng cho từng mức.",
        "Distinguishes early warning, confirmed incident and actions for each.",
      ],
      [
        "Có người, bằng chứng thử và rủi ro còn lại cần rà.",
        "Names owners, rehearsal evidence and residual risk.",
      ],
    ],
  },
  {
    id: "investment-case",
    title: [
      "Đề xuất đầu tư và phân tích độ nhạy",
      "Investment case and sensitivity",
    ],
    fields: [
      [
        "Mục tiêu, mốc so và khoảng thời gian",
        "Objective, baseline and horizon",
      ],
      [
        "Phương án, chi phí đầu kỳ và dòng ròng",
        "Options, upfront costs and net flows",
      ],
      [
        "Kịch bản bất lợi và điểm làm đổi quyết định",
        "Downside scenario and switching condition",
      ],
      [
        "Ràng buộc vận hành, người kiểm và người duyệt",
        "Operational constraints, verifier and approver",
      ],
    ],
    example: [
      "MS-BC01 · Mốc là tiếp tục quy trình hiện hành trong 12 tháng. B chi 24 triệu, ròng 3 triệu/tháng, hoàn vốn 8 tháng. C chi 60 triệu, ròng 5 triệu/tháng, hoàn vốn 12 tháng. Nếu B chỉ ròng 1,5, hoàn vốn 16 tháng. Giữ thử hai nơi đến khi xác minh ròng tối thiểu 2 triệu/tháng, 38/40 lượt đúng hạn, không hẹn đôi và có phương án đối soát đã thử. Minh duyệt mở rộng.",
      "MS-BC01 · Baseline is the current process for twelve months. B costs 24 million upfront, nets three monthly and pays back in eight months. C costs 60 million, nets five and pays back in twelve. At 1.5 net B pays back in sixteen. Retain two pilot sites until two million monthly net, 38/40 timely, no duplicate and verified recovery are supported. Minh decides expansion.",
    ],
    exampleTable: {
      columns: [
        ["Phương án", "Option"],
        ["Chi đầu kỳ, triệu đồng", "Upfront, VND million"],
        ["Ròng/tháng, triệu đồng", "Monthly net, VND million"],
        ["Ròng 12 tháng", "Twelve-month net"],
      ],
      rows: [
        [
          ["A · Giữ hiện hành", "A · Current"],
          ["0", "0"],
          ["0", "0"],
          ["0", "0"],
        ],
        [
          ["B · Danh sách chung", "B · Shared queue"],
          ["24", "24"],
          ["3", "3"],
          ["+12", "+12"],
        ],
        [
          ["C · Thay nền tảng", "C · Replace platform"],
          ["60", "60"],
          ["5", "5"],
          ["0", "0"],
        ],
        [
          ["B · Kịch bản thấp", "B · Downside"],
          ["24", "24"],
          ["1,5", "1.5"],
          ["−6", "−6"],
        ],
      ],
    },
    review: [
      [
        "Dùng cùng mốc và tách lợi ích tiền mặt khỏi giờ làm được giải phóng.",
        "Uses a common baseline and distinguishes cash from freed capacity.",
      ],
      [
        "Có kịch bản bất lợi và điều kiện vận hành trước khi duyệt.",
        "Includes downside and operational gates before approval.",
      ],
    ],
  },
  {
    id: "cross-system-impact",
    title: [
      "Bảng tác động khi đổi qua nhiều hệ thống",
      "Cross-system change impact map",
    ],
    fields: [
      [
        "Mã đề nghị, nhu cầu và phiên bản đang dùng",
        "Change ID, need and current revision",
      ],
      [
        "Phần đổi ngay và tác động tới các bước sau",
        "Direct and downstream impacts",
      ],
      [
        "Chủ xác minh, điều chưa rõ và ca kiểm",
        "Verification owners, unknowns and test cases",
      ],
      [
        "Mốc chuyển, dữ liệu đang mở và cách quay về",
        "Cutover, in-flight data and fallback",
      ],
    ],
    example: [
      "MS-CR02 · Quét phiếu nhanh hơn. Giữ mã chính, thay nhãn in. Lan thử máy in, Hương tra phiếu cũ còn mở qua 9:00, Bảo đối chiếu báo cáo theo mã chính. Hai bí danh giống nhau cần mã chi nhánh. Dừng mẫu mới khi tra sai cuốn, giữ các phiếu đã phát và đối soát trước khi quay lại.",
      "MS-CR02 · Speed up slip scanning. Keep primary identity and change print. Lan verifies printing, Huong checks open slips after 09:00 and Bao reconciles counts by primary ID. Duplicate aliases require branch context. Halt the new print on wrong-copy lookup and reconcile issued slips before reverting.",
    ],
    review: [
      [
        "Có tác động trực tiếp, qua hệ thống khác và tới người vận hành.",
        "Includes direct, downstream and operational impacts.",
      ],
      [
        "Có ca qua mốc và xử lý phiếu đang mở.",
        "Includes cross-cutover cases and in-flight data handling.",
      ],
    ],
  },
  {
    id: "data-authority",
    title: [
      "Bảng quyền dữ liệu và quy tắc đồng bộ",
      "Data authority and synchronization agreement",
    ],
    fields: [
      [
        "Trường, nguồn được ghi và vai chịu trách nhiệm",
        "Field, authorized writer and accountable role",
      ],
      [
        "Bên đọc, trường cần dùng và thời điểm gửi",
        "Readers, necessary fields and event timing",
      ],
      [
        "Quy tắc bản cũ, lặp và dữ liệu thiếu",
        "Stale, duplicate and missing-data rules",
      ],
      ["Tín hiệu đối soát và bộ ca kiểm", "Reconciliation trigger and tests"],
    ],
    example: [
      "MS-DATA-01 · Lịch giữ ghi trạng thái, hệ thống chuyển ghi giờ nhận và báo cáo chỉ đọc. Đích nhận Hủy bản 7 trước Giữ bản 6 thì giữ Hủy. Gửi lại cùng mã sự kiện 7 vẫn chỉ đếm một lượt. Thiếu mã thì không sửa lịch. Quá hai phút lệch, giữ bản sách đó và báo Bảo đối soát.",
      "MS-DATA-01 · Reservation writes status, transfer writes receipt time and reporting reads. Cancelled revision 7 survives late Held revision 6. Repeat event 7 counts once; missing ID cannot update any hold. After two minutes of divergence, pause confirmations for that copy and ask Bao to reconcile.",
    ],
    review: [
      [
        "Phân biệt nơi lưu bản sao với nơi có quyền ghi.",
        "Distinguishes replica storage from write authority.",
      ],
      [
        "Có kết quả quan sát được cho bản cũ, lặp, thiếu mã và đối soát.",
        "Defines observable outcomes for stale, duplicate, missing and reconciliation cases.",
      ],
    ],
  },
  {
    id: "transition-readiness",
    title: [
      "Lộ trình chuyển đổi và bảng sẵn sàng",
      "Transition roadmap and readiness checks",
    ],
    fields: [
      [
        "Trạng thái hiện tại, trung gian và đích đến",
        "Current, transition and target states",
      ],
      [
        "Điều kiện, chủ việc và bằng chứng theo đợt",
        "Wave prerequisites, ownership and evidence",
      ],
      [
        "Phạm vi chưa mở, phương án tạm và dấu hiệu phải dừng",
        "Excluded scope, fallback and stop conditions",
      ],
      [
        "Chỉ số áp dụng, người duyệt và ngày rà",
        "Adoption metric, decision owner and review date",
      ],
    ],
    example: [
      "MS-TR01 · Hai nơi đang dùng hàng chờ. Đợt kế tiếp thêm C trong giờ có người, đích tới sáu nơi. Bảo đối soát 7/7 phiếu; Hương chạy bàn giao; Linh thử bản đến trễ; Lan diễn tập quay về và trình Minh số liệu. Nếu ca tối chưa có người, giữ phạm vi trước 18 giờ theo quyết định. Đo lượt xác nhận làm đúng trên hệ thống mới. Ghi mốc rà trước đợt tiếp theo.",
      "MS-TR01 · Two branches use the queue. The next wave adds C during staffed hours, with six as the target. Bao reconciles all seven slips; Huong tests handoff; Linh verifies late events; Lan rehearses fallback and submits evidence to Minh. Keep scope before 18:00 if evening coverage is absent and that limit is authorized. Measure correct confirmations on the new workflow and set an exit review.",
    ],
    review: [
      [
        "Mô tả cách vận hành từng đợt và điều kiện kiểm được để chuyển bước.",
        "Describes each wave’s operating state and verifiable prerequisites.",
      ],
      [
        "Có chủ việc, cách quay về và dấu hiệu việc mới thật sự được dùng.",
        "Names owners, fallback and actual workflow adoption evidence.",
      ],
    ],
  },
  {
    id: "career-evidence",
    title: ["Kế hoạch luyện năng lực BA", "BA competency practice plan"],
    fields: [
      ["Tin tuyển và việc cần tự làm", "Posting and expected ownership"],
      [
        "Đầu ra đã có, bối cảnh và người từng góp ý",
        "Available evidence, context and reviewers",
      ],
      ["Khoảng trống, việc luyện và hạn", "Gap, practice task and date"],
      [
        "Tiêu chí cần đạt và ca thử lại",
        "Success criterion and repeat scenario",
      ],
    ],
    example: [
      "Tin giả yêu cầu biên bản, ca kiểm và phối hợp QA. Hân có biên bản mô phỏng thiếu người nhận, ba ca hết hạn đã được bạn đọc thử, chưa có biên bản trao đổi QA. Đến thứ Sáu, Hân diễn tập hỏi về ca trùng mã, ghi bản sửa và thử một tình huống mới có yêu cầu tương tự.",
      "A fictional posting asks for minutes, test cases and QA collaboration. Han has simulated minutes missing action owners, three expiry cases reviewed by a peer and no QA discussion record. By Friday, Han will rehearse a duplicate-ID review, record changes and repeat with a comparable case.",
    ],
    review: [
      [
        "Từng yêu cầu có đầu ra thật, bài luyện hoặc khoảng trống ghi rõ.",
        "Each requirement links to a real or simulated artifact, or an explicit gap.",
      ],
      [
        "Có hạn, người góp ý và đầu ra kiểm được.",
        "Includes a date, reviewer and verifiable outcome.",
      ],
    ],
  },
  {
    id: "career-resume",
    title: ["Bản nháp CV BA theo tin tuyển", "BA résumé tailored to a posting"],
    fields: [
      ["Tên giả và vị trí ứng tuyển", "Fictional name and target role"],
      [
        "Yêu cầu chính và hai đầu ra liên quan",
        "Key requirements and two relevant artifacts",
      ],
      [
        "Dự án học tập, phần mình làm và kết quả",
        "Learning projects, contribution and outcomes",
      ],
      ["Hoạt động chuyển giao kỹ năng", "Transferable experience"],
      [
        "Rà nguồn số liệu, định dạng và quyền xem link",
        "Evidence, format and viewer access check",
      ],
    ],
    example: [
      "Gia Hân · Fresher BA. Dự án mô phỏng Mộc Miên: soạn ba ca hết hạn và bổ sung kiểm chỗ được trả sau một buổi bạn học chạy thử. Hoạt động câu lạc bộ: đối chiếu lịch thuê phòng và ghi người phụ trách. Đính kèm link tới sơ đồ cùng một ca mẫu. Bỏ số 40% vì không có nguồn đo.",
      "Gia Han · Fresher BA. Mộc Miên simulation: authored three expiry tests and added capacity-release verification after a peer walkthrough. Club work: reconciled room schedules and recorded ownership. Link the workflow and one test case. Omit the 40% figure because it was not measured.",
    ],
    review: [
      [
        "Mỗi gạch cho thấy việc mình làm, đầu ra và bối cảnh.",
        "Each bullet names personal action, evidence and context.",
      ],
      [
        "Mở được tệp và link theo quyền người xem, không đưa thông tin thật vào bản luyện.",
        "File and links open for viewers and the practice draft omits real personal data.",
      ],
    ],
  },
  {
    id: "career-portfolio",
    title: ["Trang tình huống portfolio BA", "BA portfolio case narrative"],
    fields: [
      ["Bối cảnh, vấn đề và vai trò", "Context, problem and role"],
      ["Quyết định và các phương án đã cân nhắc", "Decision and alternatives"],
      [
        "Đầu ra, phiên bản và bằng chứng thử",
        "Artifacts, versions and verification",
      ],
      ["Kết quả, hạn chế, bước tiếp", "Outcome, limitations and next step"],
      [
        "Kiểm quyền chia sẻ và dữ liệu giả",
        "Sharing permission and synthetic-data check",
      ],
    ],
    example: [
      "Mộc Miên · Bài mô phỏng. Hân vẽ luồng đặt sơn cơ bản, ghi điều kiện MM-B3 và viết ca U2 tại 17:50:00. Sau góp ý, thêm kiểm trạng thái lịch được trả chỗ. Mẫu chưa đưa vào dùng thật. Dẫn người xem tới sơ đồ, quy tắc và một đoạn kết quả thử bằng dữ liệu giả.",
      "Mộc Miên · Simulation. Han mapped the basic-polish workflow, documented MM-B3 and wrote U2 at 17:50:00. After feedback, she added a check for released capacity. Nothing was deployed. Link the workflow, rule and a synthetic test excerpt.",
    ],
    review: [
      [
        "Người xem theo được vấn đề, phần mình làm và phép kiểm.",
        "A reader can follow the problem, contribution and verification.",
      ],
      [
        "Có giới hạn kết quả và quyền chia sẻ, không lộ dữ liệu riêng.",
        "Includes outcome limits and safe sharing context.",
      ],
    ],
  },
];
