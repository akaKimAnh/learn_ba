import { bankingCase, bankingInterviews } from "./banking-case";
import { cinemaCapstone, cinemaCapstoneInterview } from "./capstone";
import { companyHandover } from "./company-work";
import { employeeCase, employeeInterviews } from "./employee-case";
import { fashionCase, fashionInterviews } from "./fashion-case";
import { hotelCase, hotelInterviews } from "./hotel-case";
import { restaurantCase, restaurantInterviews } from "./restaurant-case";
import { travelCase, travelInterviews } from "./travel-case";
import { walletCase, walletInterviews } from "./wallet-case";

import { workplaceDrills } from "./workplace-drills";
import { workplaceJudgment } from "./workplace-judgment";

export type Copy = readonly [string, string];
interface Choice {
  label: Copy;
  consequence: Copy;
  next?: string;
}
interface Node {
  role: Copy;
  message: Copy;
  choices: Choice[];
}

export const milkTeaInterview: Record<string, Node> = {
  request: {
    role: ["Hương · Chủ quán", "Hương · Shop owner"],
    message: [
      "Giờ tan học khách chờ lâu. Em làm thêm một nút “Gửi nhanh” trên màn hình quầy nhé?",
      "Guests wait a long time after school. Can you add a “Send quickly” button to the counter screen?",
    ],
    choices: [
      {
        label: [
          "Chị kể lại một đơn chờ lâu gần đây được không?",
          "Could you walk me through a recent order with a long wait?",
        ],
        consequence: [
          "Hương chuyển bạn tới người pha chế để quan sát một lượt làm việc thật.",
          "Hương sends you to the bar to observe a real order.",
        ],
        next: "observe",
      },
      {
        label: [
          "Em ghi “thêm nút” rồi chuyển cho nhóm làm.",
          "I’ll send “add a button” to the team.",
        ],
        consequence: [
          "Nhóm làm nút mới. Khách vẫn chờ vì phiếu in thiếu lựa chọn của khách. Bạn cần quay lại tìm nguyên nhân.",
          "The team builds the button. Customers still wait because tickets omit preferences. Return to investigate what causes the delay.",
        ],
      },
    ],
  },
  observe: {
    role: ["Vy · Pha chế", "Vy · Barista"],
    message: [
      "Nếu phiếu không ghi mức đá, em để đơn sang một bên để hỏi thu ngân. Mấy đơn đó mất thêm vài phút.",
      "If the ticket omits the ice level, I set it aside and ask the cashier. Those orders take a few extra minutes.",
    ],
    choices: [
      {
        label: [
          "Mức đá bị bỏ ở màn hình nhập hay lúc in? Có đơn nào để đối chiếu không?",
          "Is the ice level missing at entry or when printing? Do you have an order we can compare?",
        ],
        consequence: [
          "Vy đưa phiếu M108 và mời bạn hỏi thu ngân về ghi chú sửa đơn.",
          "Vy shares ticket M108 and refers you to the cashier for corrections.",
        ],
        next: "correction",
      },
      {
        label: [
          "Vậy các đơn trống cứ pha mức đá mặc định?",
          "Should blank tickets use the default ice level?",
        ],
        consequence: [
          "Vy kể có khách yêu cầu không đá vì đau họng. Mặc định ở quầy pha chế có thể làm sai lựa chọn đã xác nhận.",
          "Vy mentions a customer who requested no ice because of a sore throat. A bar-side default could override an agreed preference.",
        ],
        next: "correction",
      },
    ],
  },
  correction: {
    role: ["Linh · Thu ngân", "Linh · Cashier"],
    message: [
      "Em sửa mức đá sau khi khách đổi ý. Màn hình đổi rồi mà quầy pha chế giữ phiếu cũ.",
      "I change the ice level when a guest changes their mind. The screen updates, but the bar still has the previous ticket.",
    ],
    choices: [
      {
        label: [
          "Thống nhất cách báo phiếu đã đổi và hỏi ai quyết định khi đã pha.",
          "Agree how to mark updated tickets and ask who decides once preparation starts.",
        ],
        consequence: [
          "Hai quầy thống nhất hiện phiên bản phiếu. Khi đã nhận pha, thu ngân xin xác nhận của ca trưởng trước khi sửa. Bạn có thể viết quy tắc và ca kiểm thử.",
          "The counters agree to display ticket revisions. Once preparation starts, the cashier gets shift-lead approval before updating. You can now draft the rule and test case.",
        ],
      },
      {
        label: [
          "Em đề xuất xóa đơn và tạo đơn mới mỗi lần khách đổi ý.",
          "I’ll propose deleting and reentering an order whenever a guest changes their mind.",
        ],
        consequence: [
          "QA tìm thấy hai lần pha cho một đơn đã thu tiền và báo cáo hết ca mất dấu sửa đổi. Thử lại với quy tắc theo dõi phiên bản trên cùng mã đơn.",
          "QA finds a paid order prepared twice and a shift report missing its edit history. Try keeping revisions under the original order code.",
        ],
      },
    ],
  },
};

const salonInterview: Record<string, Node> = {
  request: {
    role: ["Phương · Chủ tiệm Mộc Miên", "Phuong · Mộc Miên owner"],
    message: [
      "Mai muốn mọi lịch được xác nhận ngay. Trâm bảo cần kiểm thợ cho ca nối móng. Chiều nay khách Hà muốn đặt lúc 18 giờ. Em muốn hỏi ai trước?",
      "Mai wants every request confirmed immediately. Tram needs to check technician availability for extensions. Ha wants 18:00 today. Who would you ask first?",
    ],
    choices: [
      {
        label: [
          "Hỏi Hà về lần nhận một lời hẹn chưa rõ.",
          "Ask Ha about a previous ambiguous reply.",
        ],
        consequence: [
          "Phương mời Hà kể lại lần chị nhận lời nhắn “để em giữ 18 giờ”.",
          "Phuong invites Ha to describe a message that said, “I’ll hold 18:00.”",
        ],
        next: "customer",
      },
      {
        label: [
          "Đề nghị xác nhận mọi lịch ngay để giảm người chờ.",
          "Recommend confirming every request immediately to reduce waiting.",
        ],
        consequence: [
          "Tiệm báo hẹn chắc với Hà trước khi kiểm thợ. Lúc Hà đến, không còn thợ làm nối móng. Tiệm phải tìm giờ khác. Bạn chưa có bằng chứng để đề xuất xác nhận tự động.",
          "The salon promises a time before checking capacity. Ha arrives and no technician can do extensions. Reception needs to reschedule. The automatic confirmation proposal lacks evidence.",
        ],
      },
    ],
  },
  customer: {
    role: ["Hà · Khách quen", "Ha · Regular customer"],
    message: [
      "Chị đã đi từ sớm vì nghe chữ “giữ” như đã hẹn. Nếu giờ còn chờ, chị cần biết trước khi lên đường.",
      "I left early because I read “held” as confirmed. If the time is pending, I need to know before travelling.",
    ],
    choices: [
      {
        label: [
          "Xác nhận chị cần biết trạng thái và giờ sẽ nhận trả lời, rồi hỏi Trâm điều kiện để chốt.",
          "Confirm her need for status and reply timing, then ask Tram what a firm booking requires.",
        ],
        consequence: [
          "Hà xác nhận nhu cầu thông tin. Bạn có căn cứ hỏi Trâm về phần xác định công suất.",
          "Ha confirms her information need. You can now ask Tram about the capacity check.",
        ],
        next: "technician",
      },
      {
        label: [
          "Hỏi Mai ai tiếp quản yêu cầu nếu đang đổi ca.",
          "Ask Mai who owns requests across shift change.",
        ],
        consequence: [
          "Bạn giữ đúng lời Hà về trạng thái và chuyển sang kiểm điểm bàn giao giữa hai ca.",
          "You preserve Ha’s need for a clear status and proceed to investigate handoff between shifts.",
        ],
        next: "reception",
      },
    ],
  },
  technician: {
    role: ["Trâm · Phụ trách thợ", "Tram · Technician lead"],
    message: [
      "MM-31 cần 75 phút và thợ biết nối móng. Lúc 18 giờ chưa biết ai trống. Nếu giữ chỗ thì phải trả nếu không tìm được thợ.",
      "MM-31 needs 75 minutes and a technician qualified for extensions. We have not verified availability at 18:00. Any hold needs to be released if we cannot staff it.",
    ],
    choices: [
      {
        label: [
          "Soạn hai lời nhắn, rồi đưa hạn giữ chỗ và người trả chỗ cho Phương chốt.",
          "Draft distinct messages, then take hold expiry and release ownership to Phuong.",
        ],
        consequence: [
          "Bạn có nhu cầu đã xác nhận, điều kiện chốt giờ và một câu hỏi có người quyết. Ghi MM-Q03 chờ quyết định rồi diễn tập ca đông.",
          "You have a confirmed need, a condition for firm booking, and a question with an owner. Record MM-Q03 as pending and rehearse a busy shift.",
        ],
      },
      {
        label: [
          "Giữ mọi chỗ chưa rõ tới hết ngày để không bị trùng.",
          "Hold every uncertain slot until the end of the day.",
        ],
        consequence: [
          "Lịch 18 giờ bị giữ dù không có người phục vụ. Khách khác hỏi dịch vụ đơn giản không thấy chỗ. Bạn cần so thời hạn giữ và cách trả chỗ.",
          "18:00 is held despite unavailable specialist capacity. Another guest cannot book a simple service. Compare hold limits and release procedures before adopting a rule.",
        ],
      },
    ],
  },
  reception: {
    role: ["Mai · Lễ tân", "Mai · Reception"],
    message: [
      "Khi đổi ca em có thể báo nhanh “đã nhận”, nhưng người sau hay bỏ sót lịch chưa có tên phụ trách. Em muốn thử có người nhận việc rõ ràng.",
      "At handoff I can send an acknowledgment quickly, but the next shift misses requests without an owner. I want to test explicit ownership.",
    ],
    choices: [
      {
        label: [
          "Yêu cầu ca sau nhận vụ việc, ghi giờ dự kiến trả lời và hỏi Trâm điều kiện xác nhận.",
          "Have the next shift accept ownership, record a reply time and ask Tram what confirmation requires.",
        ],
        consequence: [
          "Mai diễn tập giao MM-31 cho ca sau và ghi được người tiếp quản. Bước còn thiếu là kiểm công suất với Trâm.",
          "Mai rehearses handing MM-31 to the next shift and records an owner. Capacity still needs checking with Tram.",
        ],
        next: "technician",
      },
      {
        label: [
          "Chỉ sửa câu nhắn cho khách, để ca sau tự xem lịch.",
          "Only change the customer message and let the next shift discover outstanding work.",
        ],
        consequence: [
          "Khách hiểu yêu cầu đang chờ nhưng không ai nhận việc đúng hạn. Rà lại cách bàn giao trước khi cam kết mốc phản hồi.",
          "The customer understands the request is pending, but no one takes ownership by the deadline. Review handoff before promising a reply window.",
        ],
      },
    ],
  },
};

export const interviewGroups = [
  "project",
  "discovery",
  "handoff",
  "change",
  "quality",
  "stakeholders",
] as const;

export interface InterviewScenario {
  id: string;
  title: Copy;
  nodes: Record<string, Node>;
  group?: (typeof interviewGroups)[number];
  references?: string[];
  exit: { route: string; label: Copy };
}

export const interviewScenarios: [InterviewScenario, ...InterviewScenario[]] = [
  {
    id: "tra-may",
    title: ["Trà Mây · Làm rõ đơn ở quầy", "Trà Mây · Clarify a counter order"],
    nodes: milkTeaInterview,
    exit: {
      route: "/cases",
      label: ["Mở hồ sơ dự án", "Open the project brief"],
    },
  },
  {
    id: "moc-mien",
    title: [
      "Mộc Miên · Khách đã có lịch chưa?",
      "Mộc Miên · Is the booking confirmed?",
    ],
    nodes: salonInterview,
    exit: {
      route: "/classroom/project-03?preview=1",
      label: [
        "Về bài phân tích xung đột",
        "Return to the conflict analysis lesson",
      ],
    },
  },
  cinemaCapstoneInterview,
  ...restaurantInterviews,
  ...fashionInterviews,
  ...hotelInterviews,
  ...employeeInterviews,
  ...travelInterviews,
  ...walletInterviews,
  ...bankingInterviews,
  companyHandover,
  ...workplaceDrills,
  ...workplaceJudgment,
];

export interface ProjectCase {
  id: string;
  kind?: "capstone";
  draftPrefix: string;
  title: Copy;
  scenarioIds?: string[];
  references?: string[];
  sections: {
    name: Copy;
    text: Copy;
    records?: { id: string; detail: Copy }[];
  }[];
  assignments: {
    id: string;
    title: Copy;
    prompt: Copy;
    solution: Copy;
    rubric: Copy;
    lessonIds?: string[];
  }[];
}

export const milkTeaCase: ProjectCase = {
  id: "tra-may",
  draftPrefix: "milk-tea-",
  title: ["Quản lý quán trà sữa Trà Mây", "Trà Mây Milk Tea Shop Management"],
  sections: [
    {
      name: ["Bối cảnh và đề nghị ban đầu", "Context and initial request"],
      text: [
        "Trà Mây là quán giả lập có một quầy nhận tiền và một quầy pha chế. Sau 16:00 có khoảng 45 đơn mỗi giờ. Hương, chủ quán, đề nghị thêm nút Gửi nhanh vì nhiều khách phải chờ. Nhóm ghi nhận giả thuyết này và quan sát trước khi chốt phạm vi.",
        "Trà Mây is a fictional shop with one checkout counter and one bar. It serves about 45 orders per hour after 4 p.m. Owner Hương proposes a “Send quickly” button after customers complain about waiting. Record this proposal as a hypothesis and observe the work before agreeing on scope.",
      ],
    },
    {
      name: ["Vấn đề và đích cần đạt", "Problem and objective"],
      text: [
        "Khảo sát mẫu 30 đơn trong hai ca giả lập cho thấy 8 đơn phải hỏi lại mức đá. Thời gian trung vị từ lúc khách trả tiền đến lúc quầy trao đồ là 7 phút. Sau hai tuần thử, mục tiêu là giảm tỷ lệ hỏi lại xuống dưới 10% và thời gian trung vị xuống 5 phút trở xuống trên 30 đơn giờ tương đương.",
        "A sample of 30 orders over two fictional shifts shows that 8 required an ice-level clarification. The median time from payment to handover was 7 minutes. After a two-week trial, target fewer than 10% clarifications and a median of at most 5 minutes on 30 orders in comparable hours.",
      ],
    },
    {
      name: ["Người tham gia và mâu thuẫn", "Stakeholders and tension"],
      text: [
        "Hương duyệt phạm vi. Linh, thu ngân, muốn sửa nhanh sau khi khách đổi ý. Vy, pha chế, cần biết chính xác phiếu nào mới nhất. Nam, ca trưởng, lo đồ làm lại và duyệt thay đổi sau khi đã nhận pha. Mai, QA, cần dữ liệu thử không chứa thông tin khách thật. Hỏi Linh và Vy trong phần phỏng vấn để khám phá nguyên nhân phiếu cũ.",
        "Hương approves scope. Linh, the cashier, wants fast edits when guests change their minds. Vy, the barista, needs to identify the newest ticket. Nam, the shift lead, manages remakes and approves edits once preparation starts. Mai, the tester, needs synthetic order data. Interview Linh and Vy to discover how the bar ends up with old tickets.",
      ],
    },
    {
      name: ["Cách làm hiện tại và cách làm đề xuất", "As-is and to-be"],
      text: [
        "Hiện tại: chọn món → thu tiền → in phiếu → hỏi miệng khi phiếu thiếu hoặc cũ → pha → giao. Đề xuất: chọn mức đá bắt buộc cho món có đá → xác nhận đơn → in phiếu có mã và phiên bản → xử lý phiếu sửa có dấu cập nhật → nhận pha → giao. Khi máy in lỗi, quầy pha chế tra đơn trên máy dùng chung; không tạo lại đơn đã thu tiền.",
        "As-is: choose item → pay → print → ask when a ticket is incomplete or old → prepare → hand over. To-be: select ice for an eligible drink → confirm → print order code and revision → mark any revised ticket → start preparation → hand over. If the printer fails, look up the existing order on a shared device without creating another paid order.",
      ],
    },
    {
      name: ["Quy tắc và yêu cầu", "Rules and requirements"],
      text: [
        "BR-01: một đơn dùng một mã suốt ca. BR-02: sau lúc nhận pha, ca trưởng duyệt sửa mức đá. FR-01: nhân viên chọn mức đá riêng cho từng món phù hợp. FR-02: khi chưa nhận pha, sửa mức đá tạo phiên bản phiếu mới cho cùng mã và ghi lại giờ sửa. FR-03: khi in lại, in phiên bản hiện tại và hiển thị “Bản in lại”. NFR-01: trong giờ thử 45 đơn/giờ, ít nhất 95% yêu cầu in phải được nhận vào hàng đợi trong 2 giây, đo từ lúc bấm xác nhận. Ràng buộc: dùng lại máy in nhiệt; phạm vi không gồm tích điểm hay giao hàng.",
        "BR-01: one order keeps the same code during the shift. BR-02: after preparation starts, the shift lead approves edits. FR-01: staff select the ice level for each eligible item. FR-02: editing before preparation creates a new ticket revision under the same order code and records the edit time. FR-03: reprinting uses the current revision and shows “Reprint.” NFR-01: during a test at 45 orders/hour, at least 95% of print requests enter the print queue within two seconds of confirmation. Constraints: reuse the thermal printer. Loyalty and delivery are outside scope.",
      ],
    },
    {
      name: [
        "Yêu cầu thay đổi và kiểm thử chấp nhận",
        "Change request and acceptance testing",
      ],
      text: [
        "CR-01: chủ quán muốn báo bằng âm thanh ở quầy pha chế khi đơn đổi. Hãy hỏi giới hạn âm lượng và ai cần bật/tắt. So với phương án dấu cập nhật. UAT: ca trưởng và pha chế thực hiện xác nhận M108, sửa v2 trước pha, từ chối sửa khi đã pha mà chưa duyệt, thử in lại khi máy khôi phục; kiểm tra một lần thu tiền, dấu phiên bản, giờ sửa và không lặp đồ pha. Ca trưởng ghi lỗi còn mở trước khi đồng ý chạy thử.",
        "CR-01: the owner requests a sound at the bar when an order changes. Ask about noise limits and who controls alerts. Compare this idea to the visible revision marker. In UAT, the shift lead and barista confirm M108, create revision 2 before preparation, reject an unapproved edit after preparation starts, and reprint after the printer recovers. Verify a single payment, revision marker, time, and no duplicate preparation. Record open issues before approving the trial.",
      ],
    },
  ],
  assignments: [
    {
      id: "problem",
      title: ["Viết bản mô tả vấn đề", "Write a problem statement"],
      prompt: [
        "Viết vấn đề, hai giả thuyết và cách kiểm chứng. Dùng 30 đơn mẫu và mục tiêu đã nêu.",
        "Write a problem statement, two hypotheses, and how to test them. Use the 30-order sample and the stated outcomes.",
      ],
      solution: [
        "Trong mẫu 30 đơn giờ cao điểm, 8 đơn thiếu thông tin hay phiếu cũ khiến pha chế hỏi lại. Giả thuyết H1: khách sửa nhưng thu ngân không in bản mới; so thời điểm sửa và phiên bản phiếu. H2: món chưa chọn mức đá vẫn xác nhận được; tái hiện bằng một món có đá. Đích thử: <10% hỏi lại, trung vị ≤5 phút, không tăng đơn pha lại.",
        "In the 30-order peak sample, 8 orders required clarification because the ice information was missing or stale. H1: edits occur without new tickets; compare edit timestamps and ticket revisions. H2: orders can be confirmed with missing ice preferences; test with an eligible drink. Trial goals: fewer than 10% clarifications, median at most 5 minutes, and no increase in remakes.",
      ],
      rubric: [
        "Có số liệu gốc, có hai giả thuyết phân biệt, và mỗi giả thuyết có phép kiểm chứng.",
        "Includes the baseline, two distinct hypotheses, and a test for each.",
      ],
    },
    {
      id: "flow",
      title: [
        "Vẽ luồng hiện tại và luồng đề xuất",
        "Draw the current and proposed flows",
      ],
      prompt: [
        "Chia hai làn Thu ngân và Pha chế. Thể hiện nhánh sửa sau khi nhận pha và máy in hỏng.",
        "Use Cashier and Bar lanes. Include edits after preparation starts and a failed printer.",
      ],
      solution: [
        "Thu ngân xác nhận → pha chế nhận phiên bản mới nhất → quyết định “đã nhận pha?”. Nếu có, yêu cầu duyệt của ca trưởng trước khi lưu phiếu sửa. Nếu máy in hỏng, pha chế mở cùng mã trên màn hình rồi bấm nhận pha một lần. Đóng luồng bằng trạng thái đã giao.",
        "Cashier confirms → bar reads the current revision → decision: “Preparation started?” If yes, obtain shift-lead approval before saving a revision. If the printer fails, the bar opens the same code on screen and starts preparation once. End the flow at handed over.",
      ],
      rubric: [
        "Có người chịu trách nhiệm từng bước, hai nhánh ngoại lệ, và giữ cùng mã đơn.",
        "Names the responsible role at each step, covers both exceptions, and preserves the order code.",
      ],
    },
    {
      id: "story",
      title: [
        "Viết câu chuyện và tiêu chí nghiệm thu",
        "Write a user story and acceptance criteria",
      ],
      prompt: [
        "Trình bày FR-02 bằng một câu chuyện người dùng và hai ví dụ Given–When–Then. “Given” là điều kiện trước khi thao tác, “When” là hành động, “Then” là kết quả.",
        "Express FR-02 as one user story and two Given–When–Then examples. Given is the initial state, When is the action, and Then is the observable outcome.",
      ],
      solution: [
        "Là thu ngân, tôi muốn ghi lại mức đá mới trên cùng đơn để pha chế đọc đúng lựa chọn. Với M108 v1 chưa nhận pha, khi đổi ít đá thành không đá, hệ thống lưu v2 và giữ phần thu tiền. Với M108 đang pha và chưa duyệt, khi yêu cầu sửa, hệ thống giữ bản hiện tại và báo cần ca trưởng duyệt.",
        "As a cashier, I want to save the new ice level on the same order so the bar uses the right preference. Given M108 v1 and preparation has not started, when I change light ice to no ice, then the system saves v2 and retains payment. Given M108 is being prepared and no approval exists, when I attempt an edit, then the current revision remains and the system requests shift-lead approval.",
      ],
      rubric: [
        "Có giá trị cho người dùng và kết quả quan sát được cho cả hai trường hợp.",
        "States user value and observable outcomes for both scenarios.",
      ],
    },
    {
      id: "uat",
      title: [
        "Lập kịch bản UAT và gói bàn giao",
        "Draft the UAT script and handover",
      ],
      prompt: [
        "Tạo bốn ca kiểm tra có dữ liệu giả, người chạy, kết quả và quyết định. Gói hồ sơ gồm sơ đồ, câu chuyện, quy tắc, ca kiểm tra và ghi nhận UAT.",
        "Draft four trials with synthetic data, test owner, expected outcome, and decision. Package the flow, story, rules, test cases, and UAT record.",
      ],
      solution: [
        "TC-01 Thu ngân tạo M108 có đá hợp lệ và nhận một mã. TC-02 Pha chế thấy v2 sau chỉnh sửa trước khi pha. TC-03 Ca trưởng kiểm tra thay đổi bị chặn khi chưa duyệt. TC-04 Thu ngân in lại sau lỗi máy in, vẫn dùng M108 và không tạo thêm giao dịch. Ghi đạt/chưa đạt từng ca và người chịu trách nhiệm xử lý lỗi. Chỉ đề xuất chạy thử khi không còn rủi ro pha trùng chưa có cách kiểm soát.",
        "TC-01 Cashier creates M108 with a valid ice level and receives one code. TC-02 Barista sees v2 after a pre-preparation edit. TC-03 Shift lead verifies an unapproved edit is blocked. TC-04 Cashier reprints after printer recovery using M108 without another payment. Record pass/fail and the owner of each open issue. Propose piloting only if duplicate preparation risk is controlled.",
      ],
      rubric: [
        "Ca kiểm tra có người chạy và kết quả cụ thể; gói hồ sơ nối từ nhu cầu đến kiểm thử; quyết định dựa trên kết quả.",
        "Cases name test owners and concrete outcomes; the package links the need to testing; the decision is evidence-based.",
      ],
    },
  ],
};

const salonCase: ProjectCase = {
  id: "moc-mien",
  draftPrefix: "moc-mien-",
  title: [
    "Mộc Miên · Dự án đặt lịch tiệm nail",
    "Mộc Miên · Nail salon booking",
  ],
  sections: [
    {
      name: ["Bối cảnh và lời giao việc", "Background and customer brief"],
      text: [
        "Mộc Miên có một quầy và ba thợ. Khách gọi điện hoặc nhắn tin để đặt. Phương, chủ tiệm, đề nghị làm app vì đôi lúc hai khách cùng tới mới phát hiện trùng thợ. Dữ liệu hai ca: 48 lượt đủ điều kiện, 11 lượt hỏi lại, sáu sự cố chồng lịch. Bốn sự cố liên quan lệch bản ghi giữa hai kênh; hai do ca trước kéo dài.",
        "Mộc Miên has one counter and three technicians. Guests request times by phone or message. Owner Phuong proposes an app after customers arrive to find a double-booked technician. Two sample shifts contain 48 eligible requests, 11 follow-ups and six overlaps. Four overlaps involved inconsistent channel records and two followed service overruns.",
      ],
    },
    {
      name: ["Người tham gia và mục tiêu", "Stakeholders and objectives"],
      text: [
        "Phương duyệt phạm vi; Mai phụ trách quầy; Thảo nhận ca sau; Trâm xếp dịch vụ cần tay nghề; Hà đại diện khách; Khánh phát triển; Linh kiểm thử. Sau hai ca tương đương, thử đạt không quá 15% yêu cầu phải hỏi lại và không quá một sự cố lịch chồng đã xác minh. Giữ đích riêng cho phạm vi sơn cơ bản.",
        "Phuong approves scope; Mai owns reception; Thao receives handoff; Tram schedules specialist work; Ha represents customers; Khanh develops; Linh tests. Across two comparable shifts, target up to 15% with follow-ups and at most one verified overlap incident. Keep the target scoped to basic polish.",
      ],
    },
    {
      name: ["Phỏng vấn và điểm chưa rõ", "Interview and discovery clues"],
      text: [
        "Dùng nút phỏng vấn. Hỏi Hà trước khi đi chị hiểu chữ “giữ” ra sao. Hỏi Mai ai nhận yêu cầu chờ khi đổi ca, hỏi Trâm điều kiện làm nối móng. Mai muốn phản hồi ngay, Trâm muốn kiểm thợ trước khi xác nhận. Dữ liệu giả MM-12 được nhận 17:10, ghi giấy 17:11 và vào lịch chung 17:25. MM-23 có tin đã nhận nhưng thiếu người tiếp quản.",
        "Use the scripted interview. Ask Ha what ‘held’ meant before leaving, Mai who owns pending work at shift change, and Tram what extensions require. Reception wants a quick reply; Tram requires a capacity check before commitment. Synthetic MM-12 arrives at 17:10, goes to paper at 17:11 and reaches the shared calendar at 17:25. MM-23 was acknowledged but lacked a receiving owner.",
      ],
    },
    {
      name: [
        "Quy trình đang dùng và quy trình đề xuất",
        "Current and proposed workflow",
      ],
      text: [
        "Hiện tại: điện thoại hoặc tin nhắn → ghi tạm → nhập lịch → báo khách hoặc chuyển ca. Đề xuất: ghi mã → báo đã nhận → kiểm loại dịch vụ → nối móng chuyển Trâm, sơn cơ bản kiểm thợ và giờ → giữ hoặc gợi ý giờ khác → chốt trước hạn hoặc trả chỗ → ghi người sở hữu việc chờ.",
        "Current: phone or message → temporary note → shared calendar → reply or handoff. Proposed: record ID → acknowledge → check service → route extensions to Tram or check basic-polish capacity → hold or offer another slot → confirm before expiry or release → record the pending-work owner.",
      ],
    },
    {
      name: [
        "Quy tắc, phạm vi và yêu cầu chất lượng",
        "Rules, boundaries and quality requirements",
      ],
      text: [
        "MM-D02: một tiệm, lễ tân nhập từ hai kênh, không tự phục vụ hay thu cọc. MM-B1 tách Đã nhận, Đang giữ và Đã xác nhận. MM-B2 không để hai lượt giữ hoặc lịch xác nhận chồng trên cùng thợ. MM-B3 giữ 10 phút theo giờ hệ thống, đúng hạn đã hết. Nối móng dùng quy trình riêng nhưng phải chiếm công suất đúng trên bảng có thẩm quyền. Nhóm chỉ dùng dữ liệu giả khi thử. Khi mất phản hồi, tra cùng mã; khi đổi ca, phải thấy chủ việc trên màn hình hẹp.",
        "MM-D02 scopes one salon, reception entry from both channels, no self-service or deposits. MM-B1 separates Received, Held and Confirmed. MM-B2 prevents conflicting active holds or bookings for one technician. MM-B3 uses a ten-minute system-time hold with exclusive expiry. Extensions follow separate scheduling but must block capacity in the authoritative roster. Use synthetic test data only. Recover lost responses by the same ID and keep ownership visible at narrow widths.",
      ],
    },
    {
      name: ["Đề nghị thay đổi và cách quyết", "Change request and decision"],
      text: [
        "MM-CR01 đề nghị tăng thời lượng giữ từ 10 lên 20 phút sau khi 3/8 lượt trả lời muộn trong buổi diễn tập. Phương giữ 10 phút, thử lời nhắn rõ hơn và xem lại sau hai ca. Nếu duyệt đổi về sau, nêu mốc áp dụng và bảo toàn giờ hết hạn của lượt cũ hoặc ghi rõ phương án chuyển đổi khác.",
        "MM-CR01 requests twenty minutes after three of eight rehearsal responses arrived late. Phuong retains ten minutes, tests clearer wording and reviews after two shifts. If approved later, set an effective time and preserve expiry for existing holds or explicitly document another transition policy.",
      ],
    },
    {
      name: [
        "Nghiệm thu, phát hành và đánh giá",
        "Acceptance, rollout and evaluation",
      ],
      text: [
        "U1 chốt sơn còn hạn, U2 chốt đúng mốc trả chỗ, U3 chuyển nối móng, U4 mất phản hồi giữ một lịch, U5 giao việc qua ca. Thảo thiếu quyền nên U5 ban đầu bị chặn. Mở thử bản 0.7 sau khi có đủ quyền và bằng chứng; dừng chốt nếu hai xác nhận trùng thợ, giữ mã để đối soát. Hai ca sau có 7/52 hỏi lại, một sự cố trùng và 4/18 lượt giữ hết hạn. Giữ phạm vi, giao Mai theo dõi hỏi lại và Trâm kiểm công suất.",
        "U1 confirms valid basic polish, U2 releases at expiry, U3 routes extensions, U4 retains one appointment after a lost response, and U5 transfers ownership. U5 is initially blocked by missing access. Enable 0.7 once permissions and evidence are ready. Pause confirmations on an overlap and retain IDs. Two live shifts show 7/52 follow-ups, one verified overlap and 4/18 expired holds. Keep scope and assign follow-up tracking to Mai and capacity to Tram.",
      ],
    },
  ],
  assignments: [
    {
      id: "charter-evidence",
      title: [
        "01 · Bản khởi động và bằng chứng",
        "01 · Charter and evidence brief",
      ],
      prompt: [
        "Từ lời giao việc, viết mục tiêu và phạm vi khảo sát. Dùng MM-12 và MM-23 để phân biệt điều đã biết, giả định và câu hỏi cho Mai.",
        "Draft discovery purpose and scope from the brief. Use MM-12 and MM-23 to distinguish known facts, assumptions and questions for Mai.",
      ],
      solution: [
        "Khảo sát hai kênh tại Mộc Miên, theo dõi yêu cầu từ lúc nhận tới khi báo và giao ca. MM-12 có 15 phút từ nhận đến lịch chung, chưa biết lúc báo khách. MM-23 thiếu người tiếp quản. Phương duyệt, BA hỏi Mai về tin xác nhận và sổ ca, Trâm xác nhận tác động thợ.",
        "Observe both channels at Mộc Miên from receipt to response and shift handoff. MM-12 has a 15-minute entry delay; customer confirmation time is unknown. MM-23 lacks an owner. Phuong authorizes, the BA checks messages and handoff notes with Mai, and Tram verifies technician impact.",
      ],
      rubric: [
        "Có phạm vi, căn cứ tách khỏi giả định và người xác nhận. Không coi app đã được duyệt.",
        "Includes scope, facts separated from assumptions and verification owners. Does not treat the app as already approved.",
      ],
    },
    {
      id: "flow-rules",
      title: ["02 · Luồng và ca biên", "02 · Flow and boundary cases"],
      prompt: [
        "Vẽ quy trình đề xuất có nhánh nối móng, thiếu thợ, hết hạn và mất phản hồi. Viết ba ca 17:49:59, 17:50:00 và 17:50:01.",
        "Model extensions, unavailable technicians, expiry and lost response. Specify boundary cases for 17:49:59, 17:50:00 and 17:50:01.",
      ],
      solution: [
        "Báo nhận không chiếm chỗ. Nối móng chuyển Trâm. Sơn đủ công suất mới giữ. Với hạn 17:50:00, chốt hợp lệ ở 17:49:59; từ đúng hạn trả chỗ và giữ mã. Mất phản hồi tra theo cùng mã để thấy lịch đã lưu hay còn chờ.",
        "Acknowledgment reserves no capacity. Route extensions to Tram. Hold basic polish only after verifying capacity. For expiry 17:50:00, confirm only at 17:49:59 if valid; release at or after expiry and retain the ID. Recover by lookup after a lost response.",
      ],
      rubric: [
        "Nêu trạng thái và chủ việc từng nhánh, giữ mã, dùng dữ liệu độc lập và kiểm lịch đi kèm lời báo.",
        "Identifies status and ownership per path, retains IDs, uses independent fixtures and checks the roster as well as messaging.",
      ],
    },
    {
      id: "handoff-change",
      title: [
        "03 · Bàn giao và đổi phạm vi",
        "03 · Handoff and change assessment",
      ],
      prompt: [
        "Viết MM-Q04 cho dev và QA. Phân tích MM-CR01 theo ba phương án và nêu việc làm với các lượt giữ cũ nếu được duyệt đổi.",
        "Write MM-Q04 for development and QA. Compare three MM-CR01 options and specify what happens to active holds if approved.",
      ],
      solution: [
        "MM-Q04 dùng giờ xử lý của hệ thống, thử bấm trước hạn nhưng xử lý sau. Với MM-CR01, cân nhắc 20 phút ngay, giữ 10 phút với lời báo rõ, hoặc thử 20 phút ở khung vắng sau UAT. Phương giữ 10 phút. Nếu đổi cho lượt mới, thử dữ liệu hai bên mốc và giữ hạn cũ của lượt cũ.",
        "MM-Q04 uses system processing time, with a click before expiry processed after. For MM-CR01 compare immediate extension, clearer messaging at ten minutes and an off-peak trial after UAT. Phuong retains ten minutes. If later approved for new holds, test both sides of the effective boundary and preserve old expiry.",
      ],
      rubric: [
        "Có căn cứ, mã ca, tác động công suất, người duyệt và chính sách chuyển đổi kiểm được.",
        "Includes evidence, test references, capacity impact, decision authority and verifiable transition behavior.",
      ],
    },
    {
      id: "uat-release",
      title: ["04 · Nghiệm thu và mở thử", "04 · Acceptance and rollout"],
      prompt: [
        "Lập tóm tắt U1–U5 cho Phương, gồm U5 thiếu quyền và một sự cố có hai lịch trùng. Chỉ rõ ai dừng, ai đối soát và điều kiện mở lại.",
        "Summarize U1–U5 for Phuong, including missing U5 access and an overlapping confirmation. Name who pauses and reconciles and when booking can resume.",
      ],
      solution: [
        "U1–U4 đạt, U5 bị chặn đến khi Thảo có quyền. Chưa chấp nhận phần bàn giao. Khi mở thử thấy hai lời hẹn cùng thợ, Mai dừng giữ và chốt mới, giữ mã, Linh tra lịch và Phương phân công gọi khách. Chỉ mở lại khi đối soát bảng và thử lại ca chặn trùng và chốt đúng.",
        "U1–U4 pass; U5 is blocked until Thao has access. Handoff remains pending. During rollout, Mai pauses new holds and confirmations on an overlap and preserves IDs; Linh reconciles and Phuong assigns callbacks. Reopen only after reconciliation and passing collision and valid-confirmation tests.",
      ],
      rubric: [
        "Bị chặn được ghi đúng; có quyền quyết, cách giữ dấu và kiểm trước mở lại.",
        "Reports the blocker accurately and names authority, evidence preservation and pre-resumption checks.",
      ],
    },
    {
      id: "closeout",
      title: ["05 · Báo cáo khép dự án", "05 · Closeout report"],
      prompt: [
        "So sánh 11/48 với 7/52, nêu ý nghĩa 4/18, và gói những phần đã làm thành hồ sơ gửi Phương. Đưa ra điều kiện xem xét mở nối móng.",
        "Compare 11/48 with 7/52, interpret 4/18 and assemble deliverables for Phuong. Define when specialist booking can be reconsidered.",
      ],
      solution: [
        "Hỏi lại khoảng 22,9% xuống 13,5%; 4/18 là hết hạn trong nhóm giữ. Mẫu hai ca có khác biệt nhân sự. Giữ sơn cơ bản và 10 phút, lưu bản phạm vi, quy tắc, luồng và kết quả thử. Giao Mai theo dõi, Trâm kiểm công suất, Linh nhận sự cố trùng. Chỉ xét nối móng khi thử đủ thời lượng, tay nghề và xung đột.",
        "Follow-ups move from about 22.9% to 13.5%. Four of 18 is expiry among holds. The two-shift sample differs in staffing. Retain basic scope and ten-minute holds; attach scope, rules, diagrams and verification. Mai monitors, Tram checks capacity and Linh tracks overlap incidents. Reconsider extensions after skill, duration and collision evidence.",
      ],
      rubric: [
        "Dùng đúng mẫu số, nêu giới hạn, người nhận trách nhiệm và tài liệu portfolio có thể tra.",
        "Uses correct denominators, states limits and names owners and traceable portfolio evidence.",
      ],
    },
  ],
};

export const caseStudies: [ProjectCase, ...ProjectCase[]] = [
  milkTeaCase,
  salonCase,
  cinemaCapstone,
  restaurantCase,
  fashionCase,
  hotelCase,
  employeeCase,
  travelCase,
  walletCase,
  bankingCase,
];
