import type { InterviewScenario, ProjectCase } from "./company";

export const restaurantInterviews: InterviewScenario[] = [
  {
    id: "bep-mua",
    title: [
      "Bếp Mùa · Lần lại phiếu món sai",
      "Bếp Mùa · Trace an incorrect kitchen ticket",
    ],
    exit: {
      route: "/cases?project=bep-mua&assignment=discovery",
      label: ["Viết bản phân tích phát hiện", "Write the discovery brief"],
    },
    nodes: {
      request: {
        role: ["Duyên · Quản lý nhà hàng", "Duyên · Restaurant manager"],
        message: [
          "Tối thứ Bảy, bàn B07 nhận món có hành sau khi đã dặn bỏ hành. Bàn B11 lại phải đổi món cá vì bếp báo hết sau khi quầy đã nhận. Tôi tính mua thêm một máy in, em kiểm trước giúp tôi.",
          "On Saturday evening, table B07 received onion after asking for serving without it. B11 had to switch from fish because the kitchen reported it sold out after the counter accepted the order. I am considering another printer. Could you investigate first?",
        ],
        choices: [
          {
            label: [
              "Cho em xem phiếu tại bếp, lịch sử sửa món và ai nhận sửa",
              "Show me the kitchen ticket, its edits and who acknowledged them",
            ],
            consequence: [
              "Duyên chuyển bạn gặp Bảo để đối chiếu hai phiên bản R17.",
              "Duyên refers you to Bảo to compare the two R17 versions.",
            ],
            next: "kitchen",
          },
          {
            label: [
              "Em muốn theo dấu lúc món cá được hứa với khách và lúc số phần còn lại thay đổi",
              "I want to trace the promise of fish and when remaining portions changed",
            ],
            consequence: [
              "Duyên chuyển bạn gặp Liên cùng nhật ký R31 và R32.",
              "Duyên refers you to Liên with the R31 and R32 logs.",
            ],
            next: "counter",
          },
          {
            label: [
              "Em ghi thêm một máy in vào phạm vi luôn",
              "I will add another printer to scope now",
            ],
            consequence: [
              "Duyên chưa đồng ý mua. Nhiều bản in chưa giải thích được vì sao bếp nhận sai phiên bản hoặc bán quá số phần.",
              "Duyên has not approved the purchase. More printouts would not explain stale versions or excess promises.",
            ],
          },
        ],
      },
      kitchen: {
        role: ["Bảo · Tổ trưởng bếp", "Bảo · Kitchen lead"],
        message: [
          "Phiếu R17 bản đầu treo cạnh chảo. Lúc phục vụ gọi sửa, tôi đã bắt đầu làm món. Hệ thống quầy đổi nội dung rồi nhưng bếp không biết ai đã nghe lời gọi.",
          "The first R17 ticket was beside the pan. We had started cooking by the time the server called. The counter screen changed, but the kitchen did not know who heard the request.",
        ],
        choices: [
          {
            label: [
              "Sau khi bếp bắt đầu làm, ai được chấp nhận sửa và báo lại cho phục vụ?",
              "After cooking begins, who can accept an edit and tell the server?",
            ],
            consequence: [
              "Bảo chỉ ra quy tắc ẩn: tổ trưởng bếp xác nhận làm được, ca trưởng duyệt nếu cần làm lại, phục vụ chỉ hứa với khách sau khi có kết quả.",
              "Bảo reveals a hidden rule: the kitchen lead confirms feasibility, the shift lead approves a remake and servers promise a change only after a decision.",
            ],
            next: "safety",
          },
          {
            label: [
              "Phiếu mới cứ thay bản cũ mà không hỏi bếp",
              "Replace old tickets silently with edited ones",
            ],
            consequence: [
              "Với món đã làm, bản mới che mất việc cũ nhưng không đổi được món trên chảo. Quầy và bếp có thể cùng nghĩ mình đã làm đúng.",
              "For food already cooking, the new paper hides the prior instructions but cannot alter the pan. Counter and kitchen may both believe they followed the correct version.",
            ],
          },
        ],
      },
      counter: {
        role: ["Liên · Nhân viên nhận món", "Liên · Order clerk"],
        message: [
          "R31 và R32 đều chọn phần cá cuối. Màn hình của tôi vẫn hiện một phần; bếp trừ phần khi bắt đầu nấu, chứ chưa trừ lúc nhận món.",
          "R31 and R32 both chose the last portion. My screen still showed one left. The kitchen deducts it when cooking starts, not at acceptance.",
        ],
        choices: [
          {
            label: [
              "Chốt thời điểm giữ phần, xác nhận hành vi nếu hai quầy gửi cùng lúc",
              "Establish when to reserve a portion and what simultaneous submissions should do",
            ],
            consequence: [
              "Liên xác nhận lúc chọn món mới là lời dự kiến. Bếp có thể xác nhận một lượt giữ. Bạn cần hỏi Duyên cách xử lý lượt còn lại và thời điểm trả phần.",
              "Liên confirms a selection is provisional. Kitchen can accept one reservation. Ask Duyên about the rejected request and reservation release.",
            ],
          },
          {
            label: [
              "Cho quầy đổi dấu hết món thành còn món nếu khách muốn",
              "Let the counter override Sold out when a guest asks",
            ],
            consequence: [
              "Ghi đè sẽ tạo một lời hứa không có phần thật. Nếu nghi tồn sai, cần một yêu cầu kiểm đếm riêng có người chịu trách nhiệm.",
              "An override creates a promise without a portion. Suspected bad stock needs a separate, owned count check.",
            ],
          },
        ],
      },
      safety: {
        role: ["Mai · Nhân viên phục vụ", "Mai · Server"],
        message: [
          "Tôi hay nghe khách nói bỏ hành. Có người chỉ không thích mùi; có người nói dị ứng. Cùng một ghi chú có dùng được không?",
          "Customers often ask for no onion. Some dislike the taste; others say they have an allergy. Can the same note cover both?",
        ],
        choices: [
          {
            label: [
              "Ghi riêng yêu cầu do khách báo, chuyển cho ca trưởng và bếp xác nhận khả năng phục vụ",
              "Separate the guest-reported concern and ask the shift lead and kitchen to confirm what they can serve",
            ],
            consequence: [
              "Bạn phát hiện yêu cầu ẩn: quầy không được gắn nhãn an toàn. Nếu chưa có quyết định từ người có trách nhiệm, giữ trạng thái đang xác minh và trao đổi lựa chọn với khách.",
              "You uncover a hidden requirement: the counter cannot label a dish safe. If a responsible decision is pending, show that status and discuss options with the guest.",
            ],
          },
          {
            label: [
              "Cứ gắn nhãn an toàn khi phiếu có chữ bỏ hành",
              "Mark the dish safe whenever the ticket says no onion",
            ],
            consequence: [
              "Một tùy chọn bỏ hành không phải xác nhận về nguyên liệu hay quy trình của bếp. Bạn đang đưa ra lời hứa vượt quyền.",
              "A request to omit onion does not establish ingredient or kitchen-process safety. The promise exceeds the server's authority.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "bep-mua-cancellation",
    title: [
      "Bếp Mùa · Hủy món khi bếp đã nhận",
      "Bếp Mùa · Cancel an accepted dish",
    ],
    exit: {
      route: "/cases?project=bep-mua&assignment=rules",
      label: ["Về bài viết quy tắc", "Return to the rules assignment"],
    },
    nodes: {
      request: {
        role: ["Hà · QA", "Hà · QA"],
        message: [
          "Tôi bấm hủy R46 hai lần. Phiếu quầy ghi Hủy, số phần cá lại tăng hai. Làm sao biết tăng đúng một hay không nên tăng?",
          "I canceled R46 twice. The order says Canceled, and fish stock increased by two. How do we know whether the correct increase is one or zero?",
        ],
        choices: [
          {
            label: [
              "Tra trạng thái món và mã giữ trước khi hủy, rồi kiểm có sự kiện hủy lặp",
              "Check line state and reservation reference before cancellation, then inspect duplicate events",
            ],
            consequence: [
              "Bạn thấy K-046 ghi bếp bắt đầu lúc 19:04, trước yêu cầu hủy 19:05. Bảo giải thích vì sao phần đã dùng cần xử lý riêng.",
              "K-046 shows cooking began at 19:04, before cancellation at 19:05. Bảo explains why a consumed portion needs different handling.",
            ],
            next: "in-progress",
          },
          {
            label: [
              "Luôn trả một phần mỗi lần nhân viên bấm hủy",
              "Restore a portion for every cancellation press",
            ],
            consequence: [
              "Bạn vừa tạo thêm hai phần trên số tồn từ một dòng món đã dùng nguyên liệu. Sổ tồn mất khả năng đối chiếu.",
              "You created two available portions from one line that had already consumed stock. Inventory can no longer be reconciled.",
            ],
          },
        ],
      },
      "in-progress": {
        role: ["Bảo · Tổ trưởng bếp", "Bảo · Kitchen lead"],
        message: [
          "Phần nguyên liệu R46 đã vào chảo. Nếu ca trưởng duyệt hủy, tôi cần đánh dấu hao hụt. Còn món chưa làm thì có thể nhả phần về tồn.",
          "R46 ingredients were already in the pan. If the shift lead approves cancellation, I need to log waste. If cooking has not begun, the reserved portion can be released.",
        ],
        choices: [
          {
            label: [
              "Viết hai ca theo thời điểm bắt đầu và thử gửi lại cùng mã thao tác",
              "Write both cooking-state tests and replay the same action reference",
            ],
            consequence: [
              "Hà có ca trước lúc làm: nhả đúng một; ca sau bắt đầu: có phê duyệt và một mục hao hụt, phần có thể bán không tăng.",
              "Hà gets a pre-cooking case with one release and an in-progress case with approval, one waste record and no increase in sellable stock.",
            ],
          },
          {
            label: [
              "Chỉ kiểm rằng chữ Hủy đã hiện đúng",
              "Only check that Canceled is displayed",
            ],
            consequence: [
              "Cả hai ca có thể hiện chữ Hủy trong khi số tồn và hao hụt sai, nên chưa đủ bằng chứng.",
              "Both cases can say Canceled while availability and waste are wrong, so the evidence is incomplete.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "bep-mua-change",
    title: [
      "Bếp Mùa · Đề nghị cho sửa món ngay",
      "Bếp Mùa · Request for instant edits",
    ],
    exit: {
      route: "/cases?project=bep-mua&assignment=delivery",
      label: ["Về hồ sơ thử nghiệm", "Return to the trial handover"],
    },
    nodes: {
      request: {
        role: ["Sơn · Ca trưởng", "Sơn · Shift lead"],
        message: [
          "Tuần thử tới bàn nào cũng đông. Tôi muốn bỏ bước bếp xác nhận phiên bản sau khi món đã bắt đầu để quầy bấm sửa ngay.",
          "Next week's trial will be busy. I want to skip kitchen acknowledgment after cooking begins so the counter can edit immediately.",
        ],
        choices: [
          {
            label: [
              "Giữ yêu cầu ở trạng thái chờ, ước lượng lợi ích và thử tác động với ba trạng thái món",
              "Keep it pending, estimate benefits and inspect effects across three dish states",
            ],
            consequence: [
              "Sơn đồng ý gửi đề nghị cho Duyên. Hà yêu cầu bạn nêu cách kiểm trường hợp bếp đã nấu và mất kết nối.",
              "Sơn agrees to submit it to Duyên. Hà asks how you would test started cooking and loss of connectivity.",
            ],
            next: "decision",
          },
          {
            label: [
              "Bật luôn trong ca khách đông và chỉ ghi nếu có khiếu nại",
              "Enable it during peak service and log only complaints",
            ],
            consequence: [
              "Ca bếp có thể tiếp tục làm theo bản cũ trong khi phục vụ đã cam kết sửa. Quản lý thiếu cả bằng chứng và phương án dừng.",
              "Kitchen may cook the prior version while servers promise the edit. Management loses evidence and a clear stop option.",
            ],
          },
        ],
      },
      decision: {
        role: ["Duyên · Người duyệt phạm vi", "Duyên · Scope approver"],
        message: [
          "Nếu chưa bỏ bước đó, em đề xuất cách nào giảm đợi mà vẫn biết bếp đã nhận đúng bản?",
          "If we retain that step, how could we cut waiting while still knowing the kitchen has the correct version?",
        ],
        choices: [
          {
            label: [
              "Chỉ thử luồng trước nấu và tách bảng đếm chờ xác nhận sau nấu",
              "Pilot only pre-cook edits and separately measure post-start acknowledgment delays",
            ],
            consequence: [
              "Duyên giữ điều kiện dừng khi quầy và bếp khác phiên bản, đưa ca sau nấu vào thử riêng với tiêu chí và người duyệt.",
              "Duyên retains the stop rule for mismatched versions and sends post-start changes to a separate evaluation with criteria and a decision owner.",
            ],
          },
          {
            label: [
              "Chốt không thay đổi rồi xóa phiếu đề nghị",
              "Decline it and delete the change record",
            ],
            consequence: [
              "Nhóm mất lý do trì hoãn và không biết điều kiện nào cần đủ để cân nhắc sau kỳ thử.",
              "The team loses the reason for deferral and the conditions under which it could reconsider.",
            ],
          },
        ],
      },
    },
  },
];

export const restaurantCase: ProjectCase = {
  id: "bep-mua",
  draftPrefix: "restaurant-bep-mua-",
  title: ["Gọi món tại nhà hàng Bếp Mùa", "Bếp Mùa Restaurant Ordering"],
  scenarioIds: ["bep-mua", "bep-mua-cancellation", "bep-mua-change"],
  references: [
    "ba-interview",
    "ba-observation",
    "ba-rules",
    "bpmn",
    "istqb-acceptance-testing",
    "ba-assess-change",
  ],
  sections: [
    {
      name: [
        "B01 · Bối cảnh, yêu cầu ban đầu và mục tiêu",
        "B01 · Context, initial request and goals",
      ],
      text: [
        "Bếp Mùa là nhà hàng hư cấu có 18 bàn, hai máy nhận món và một quầy bếp. Quản lý Duyên nhận phản ánh món ra sai tùy chọn và món hết vẫn được quầy hứa với khách. Duyên đề nghị thêm máy in. Bạn cần xác minh nguyên nhân và đề xuất thử tại sáu bàn qua hai ca tối, tương ứng hai ca đo ban đầu. Đích đề xuất là tối đa 3/80 dòng món đã phục vụ bị làm lại do lệch tùy chọn, so với 9/80 trước thử, và không phát sinh lần hứa quá số phần trong mẫu lượt xin giữ. Ghi riêng số lượt đổi món do hết phần và số ca chờ xác nhận.",
        "Bếp Mùa is a fictional restaurant with 18 tables, two ordering stations and one kitchen counter. Manager Duyên hears complaints about incorrect dish modifiers and promises made for sold-out dishes. She proposes another printer. Investigate and suggest a six-table pilot over two evening shifts matching the baseline. Proposed goals: at most 3 of 80 served lines remade due to a modifier mismatch, down from 9 of 80, and zero commitments above available stock in the reservation sample. Track substitutions due to stock and pending acknowledgments separately.",
      ],
    },
    {
      name: [
        "B02 · Bằng chứng từ quầy và bếp",
        "B02 · Counter and kitchen evidence",
      ],
      text: [
        "Dữ liệu giả dưới đây gồm ba ca điển hình và một mẫu đo. Hãy tách dữ kiện có dấu giờ, lời kể cần đối chiếu và quyết định chưa duyệt. Một dòng món là một món có mã riêng trong đơn; một đơn có thể có nhiều dòng.",
        "These synthetic records cover three incident types and a baseline sample. Separate timestamped facts, statements to corroborate and pending decisions. A dish line is a uniquely identified item within an order; one order may contain multiple lines.",
      ],
      records: [
        {
          id: "R17",
          detail: [
            "B07, một phần bún. Quầy gửi bản 1 lúc 18:46:03. Bếp bắt đầu lúc 18:47:10. Quầy sửa “bỏ hành” thành bản 2 lúc 18:47:43. Sổ bếp còn bản 1, không có mốc xác nhận bản 2. 18:53 món bị trả vì có hành.",
            "B07, one bowl of noodles. Counter submits revision 1 at 18:46:03; kitchen starts at 18:47:10. Counter records no onion as revision 2 at 18:47:43. Kitchen still holds revision 1 without acknowledgment of revision 2. It is returned with onion at 18:53.",
          ],
        },
        {
          id: "R31 / R32",
          detail: [
            "Còn một phần cá theo bảng lúc 18:55. Máy A nhận R31 lúc 18:55:11; máy B nhận R32 lúc 18:55:13. Bếp trừ phần của R31 khi bắt đầu lúc 18:56 và báo R32 hết lúc 18:56:20. Khách R32 đổi món.",
            "One fish portion remained at 18:55. Station A accepted R31 at 18:55:11 and station B accepted R32 at 18:55:13. Kitchen deducted R31 at cooking start at 18:56 and reported R32 sold out at 18:56:20. The R32 guest chose a replacement.",
          ],
        },
        {
          id: "R46 / K-046",
          detail: [
            "19:04 bếp bắt đầu nấu, 19:05 quầy gửi lệnh hủy cùng mã AC-46 hai lần. Mục món ghi Hủy, bảng có thể bán tăng từ 0 lên 2 và chưa có mục hao hụt.",
            "Kitchen starts at 19:04; at 19:05 the counter sends cancellation AC-46 twice. The line says Canceled, sellable portions rose from 0 to 2 and the waste record is missing.",
          ],
        },
        {
          id: "M01",
          detail: [
            "Hai ca tối thứ Sáu và thứ Bảy: 80 dòng đã phục vụ; 9 dòng phải làm lại vì tùy chọn sai; 5 lượt xin giữ món chưa được xác nhận trước khi phục vụ đề nghị khách đổi. Chưa ghi được tổng lượt xin giữ ở mẫu ban đầu.",
            "Friday and Saturday evening baseline: 80 served lines, nine modifier remakes, and five requests not accepted before servers suggested a replacement. The baseline does not record the total reservation-request count.",
          ],
        },
      ],
    },
    {
      name: [
        "B03 · Ai tham gia và cần làm rõ điều gì",
        "B03 · Stakeholders and discovery questions",
      ],
      text: [
        "Duyên duyệt phạm vi và quyết định chạy hay dừng. Sơn, ca trưởng, ưu tiên phục vụ nhanh và duyệt hủy sau khi bếp đã bắt đầu. Liên quản lý lời hứa ở quầy, Bảo giữ thông tin thực tế trong bếp, Mai trao đổi trực tiếp với khách và Hà, QA, cần kiểm phiếu cũ, thao tác lặp và mất mạng. Quầy muốn cập nhật ngay, bếp cần xác nhận làm được trước khi quầy hứa. Khi phỏng vấn, tìm thời điểm lời yêu cầu trở thành cam kết, cách phân biệt sở thích với thông tin dị ứng do khách báo, và người nhận trách nhiệm khi ca chưa rõ.",
        "Duyên approves scope and decides whether to run or pause the trial. Sơn, shift lead, prioritizes speed and approves cancellations after cooking starts. Liên manages counter promises, Bảo owns kitchen state, Mai speaks with guests and Hà, QA, checks stale tickets, repeated actions and outages. Counter wants instant updates; kitchen needs to acknowledge feasibility before the counter promises them. In interviews, find when a request becomes a commitment, how preferences differ from guest-reported allergy concerns, and who owns uncertain cases.",
      ],
    },
    {
      name: [
        "B04 · Quy trình đang làm và cách thử",
        "B04 · Current and proposed flow",
      ],
      text: [
        "Hiện tại phục vụ ghi yêu cầu, quầy nhập và in phiếu, bếp nấu theo phiếu, quầy nghe phản hồi qua lời gọi. Tồn được trừ ở bước bắt đầu nấu. Luồng thử: mỗi dòng gửi yêu cầu giữ về một bảng phần chung; chỉ dòng có phần giữ và mã xác nhận mới được báo chắc với khách. Bếp đọc đúng phiên bản và xác nhận đã nhận. Khi có sửa, ghi bản mới và giữ bản bếp đang làm cho đến lúc có quyết định. Hết phần thì đề nghị món thay thế để khách chọn, không tự đổi món. Khi mất nguồn dùng chung, tạm dừng cam kết món giới hạn và báo ca trưởng; duy trì các dòng đã xác nhận để đối chiếu khi nối lại.",
        "Today a server captures the request, the counter enters and prints it, the kitchen cooks from paper, and the counter hears updates by voice. Stock is deducted on cooking start. In the pilot, each line reserves a portion from shared inventory; only a recorded reservation permits a commitment. Kitchen sees the version and acknowledges it. Edits create a new version while retaining the cooking version until a decision. Offer out-of-stock alternatives for the guest to choose. When shared availability is unavailable, pause new commitments for limited dishes, notify the shift lead and retain accepted lines for reconciliation.",
      ],
    },
    {
      name: [
        "B05 · Quy tắc, yêu cầu và phạm vi",
        "B05 · Rules, requirements and scope",
      ],
      text: [
        "Giữ phần khi dòng được chấp nhận; các yêu cầu đến gần nhau không làm tồn có thể bán xuống âm. Trước khi bắt đầu, hủy thành công nhả phần đúng một lần; sau khi bắt đầu, hủy cần ca trưởng duyệt, ghi hao hụt và không tăng phần bán được. Khi bếp đang nấu, đề nghị sửa được ghi Chờ, sau đó Bảo xác nhận làm được hoặc từ chối. Nếu khách báo dị ứng, lưu thông tin cần chuyển ca trưởng và bếp; quầy không tự gắn nhãn an toàn. Phạm vi thử gồm nhận, sửa, hủy, giữ và đối soát dòng món. Đặt đồ mang đi, thanh toán tích hợp và mua thiết bị mới ngoài phạm vi. Mục tiêu chất lượng dự kiến: 38/40 lượt giữ hợp lệ trả phản hồi trong 2 giây từ hai máy nhận món trên mạng thử; lỗi và hết thời gian chờ vẫn nằm trong mẫu. Kiểm đúng tồn riêng với đo tốc độ.",
        "Reserve when a line is accepted; near-simultaneous requests cannot make sellable stock negative. Successful pre-cook cancellation releases a reservation once. After cooking starts, cancellation requires shift-lead approval, records waste and does not increase sellable stock. In-progress edits stay Pending until Bảo confirms feasibility or rejects them. Guest-reported allergy concerns go to the shift lead and kitchen; the counter cannot certify safety. The pilot covers order lines, changes, cancellations, reservation and reconciliation. Takeaway, payment integration and device purchases are out of scope. Proposed quality target: 38 of 40 valid attempts receive a response within two seconds from both stations on the pilot network; failures and timeouts remain in the sample. Check inventory correctness separately from speed.",
      ],
    },
    {
      name: [
        "B06 · Thay đổi, nghiệm thu và kế hoạch bàn giao",
        "B06 · Change, UAT and handover",
      ],
      text: [
        "CR-07 đề nghị cho quầy sửa ngay dù bếp đã bắt đầu. Phân tích khả năng bếp dùng bản cũ, món làm lại, thông báo khách và khu vực không có mạng. Trong UAT, Mai dùng dữ liệu giả, Bảo xác nhận bản ở bếp, Hà ghi mã phiếu và kết quả, Sơn điều phối sự cố. Nếu bán vượt phần hoặc bếp đang dùng bản cũ sau khi quầy đã báo sửa thành công, dừng nhận mới ở phạm vi thử. So sổ đơn, bảng giữ phần, dấu xác nhận và hao hụt; Duyên duyệt mở lại khi ca liên quan đã chạy lại và các dòng tồn đọng có người phụ trách.",
        "CR-07 proposes instant edits after cooking starts. Assess stale kitchen versions, remakes, guest messaging and offline work. In UAT, Mai uses synthetic inputs, Bảo acknowledges kitchen versions, Hà records ticket evidence and Sơn coordinates incidents. Pause new pilot orders if a portion is oversold or kitchen still uses a prior version after the counter reports success. Reconcile orders, reservations, acknowledgments and waste; Duyên authorizes restart after successful retests and ownership of outstanding lines.",
      ],
    },
  ],
  assignments: [
    {
      id: "discovery",
      title: [
        "1. Đối chiếu phiếu quầy, phiếu bếp và lời khách",
        "1. Reconcile counter, kitchen and guest evidence",
      ],
      prompt: [
        "Dựng hai dòng thời gian R17 và R31/R32. Với mỗi dòng, nêu điều đã biết, một giả thuyết, dữ liệu cần kiểm và người xác nhận. Đề xuất đích thử và ghi rõ vì sao M01 không đủ để tính tỷ lệ hứa quá số phần.",
        "Build timelines for R17 and R31/R32. For each, state an observation, hypothesis, missing evidence and confirmation owner. Propose trial targets and explain why M01 cannot establish an overselling rate.",
      ],
      solution: [
        "R17 v1 gửi 18:46:03, bắt đầu 18:47:10; v2 ghi bỏ hành lúc 18:47:43 nhưng chưa có xác nhận ở bếp. Bảo đối chiếu dấu giờ và phiếu đang dùng để kiểm giả thuyết bếp tiếp tục làm theo v1. R31 và R32 đều được nhận trước khi phần cuối bị trừ. Liên kiểm lời hứa gửi khách, Bảo kiểm sổ giữ phần và mốc bắt đầu. M01 đo được 9/80 dòng phải làm lại; mục tiêu là nhiều nhất 3/80 dòng trên ca tương đương. Năm lượt được đề nghị đổi món không tự động là năm lần hứa quá phần, và chưa có tổng lượt giữ. Thu mã lượt, dấu giờ, trạng thái giữ và thời điểm đã cam kết ở cả hai máy.",
        "R17 v1 was sent at 18:46:03 and cooking began at 18:47:10. V2 requested no onion at 18:47:43 without kitchen acknowledgment. Bảo verifies timestamps and the active ticket against the stale-version hypothesis. R31 and R32 were accepted before the final portion was deducted. Liên checks promises made to guests, and Bảo verifies reservation and cooking records. M01 supports a 9/80 modifier-remake baseline and a comparable target of at most 3/80. Five substitution offers are not necessarily five overselling incidents, and total reservation attempts are missing. Collect attempt IDs, timestamps, reservation outcomes and commitments from both stations.",
      ],
      rubric: [
        "Đủ hai dòng thời gian, hai người xác nhận và hai phép đo có mẫu số phù hợp. Ghi rõ việc mua máy in là đề nghị của Duyên, còn nguyên nhân cần bằng chứng.",
        "Includes both timelines, two verification owners and correct measurement populations. Distinguishes Duyên's printer proposal from a verified cause.",
      ],
      lessonIds: ["elicitation-05", "thinking-05"],
    },
    {
      id: "rules",
      title: [
        "2. Viết quy tắc giữ phần và xử lý hủy",
        "2. Specify reservation and cancellation rules",
      ],
      prompt: [
        "Lập bảng quyết định cho một phần cá cuối với hai yêu cầu gần nhau, hủy trước nấu, hủy sau nấu đã duyệt và hủy sau nấu chưa duyệt. Thêm lần gửi lặp. Ghi mỗi ca có bao nhiêu phần bán được, lượt giữ, phiếu bếp và mục hao hụt.",
        "Make a decision table for two competing requests on the last fish portion, pre-cook cancellation, approved in-progress cancellation and unapproved in-progress cancellation. Add a repeated request. For each, specify sellable portions, reservations, kitchen ticket state and waste.",
      ],
      solution: [
        "BR-01: từ còn 1, hai máy gửi gần nhau thì một lượt có mã giữ, một lượt nhận hết phần, tồn bán được là 0. BR-02: hủy trước nấu nhả lượt giữ đúng một lần, tồn từ 0 lên 1, phiếu hủy và không có hao hụt. BR-03: sau bắt đầu, khi chưa duyệt thì vẫn đang làm, chưa cập nhật phiếu hay tồn. Nếu Sơn duyệt, phiếu hủy, tồn vẫn 0 và ghi đúng một mục hao hụt. Gửi lại cùng mã xử lý trả kết quả đã ghi, không nhả hay ghi hao hụt thêm. Khi gặp tranh chấp giữa bếp bắt đầu và quầy hủy, quyết theo trạng thái đã được ghi tại thời điểm hệ thống xử lý hủy.",
        "BR-01: with one left, competing stations receive one reservation reference and one sold-out outcome, leaving zero sellable portions. BR-02: a pre-cook cancellation releases once, raises sellable quantity from zero to one, cancels the ticket and produces no waste. BR-03: after cooking starts, an unapproved request keeps the line in progress with no ticket or stock changes. With Sơn's approval, cancel the ticket, retain zero sellable portions and record one waste entry. Repeating an action reference reports the existing outcome without additional release or waste. When start and cancel compete, use the recorded state when the cancellation is processed.",
      ],
      rubric: [
        "Mỗi dòng có điều kiện và trạng thái cuối; nói rõ ràng buộc tồn không âm, thời điểm xét hủy và cách nhận biết lệnh lặp.",
        "Each row has a condition and final state. Includes nonnegative inventory, when cancellation is evaluated and how duplicate actions are identified.",
      ],
      lessonIds: ["requirements-09", "doc-04"],
    },
    {
      id: "model",
      title: [
        "3. Vẽ luồng và viết tiêu chí cho phiếu sửa",
        "3. Model the workflow and write edit criteria",
      ],
      prompt: [
        "Vẽ luồng hiện tại và luồng thử cho phục vụ, quầy, bếp. Nộp một yêu cầu chức năng và hai tiêu chí theo Given–When–Then cho sửa lúc bếp đang làm. Thêm cách thông báo khi chưa xác nhận được yêu cầu liên quan đến dị ứng.",
        "Diagram current and proposed work across server, counter and kitchen. Submit one functional requirement and two Given–When–Then criteria for an in-progress edit. Add the customer-facing status for an unresolved allergy concern.",
      ],
      solution: [
        "Hiện tại v2 được ghi ở quầy nhưng cuộc gọi không tạo dấu xác nhận. Luồng thử ghi v2 = Chờ, giữ v1 là bản đang làm. FR-02: Bảo xác nhận theo mã dòng và bản, hoặc từ chối với lý do; phục vụ nhận kết quả. AC-02a: có v1 đang nấu và v2 chờ, khi bếp chấp nhận v2 thì việc đang làm chuyển sang v2 và khách mới được báo đã sửa. AC-02b: khi bếp từ chối v2 thì v1 vẫn có hiệu lực, v2 lưu lý do, phục vụ báo không sửa được. Yêu cầu dị ứng do khách báo cần một bước chuyển ca trưởng và bếp; màn hình báo đang xác minh khi chưa có kết quả.",
        "Today the counter records v2, but a voice call leaves no acknowledgment. The trial records v2 as Pending, keeping v1 active. FR-02 requires Bảo to accept by line ID and version or reject with a reason, and informs the server. AC-02a: given v1 is cooking and v2 pending, when the kitchen accepts v2, v2 becomes active and the server may confirm the edit. AC-02b: when the kitchen rejects v2, v1 stays active, v2 retains the reason and the server communicates that the edit cannot proceed. A guest-reported allergy concern goes to the shift lead and kitchen; the interface shows review pending while unresolved.",
      ],
      rubric: [
        "Sơ đồ có nơi trao đổi và nút quyết định; yêu cầu dùng mã dòng và phiên bản; hai tiêu chí kiểm được phản hồi quầy, phiếu bếp và dấu vết. Lời báo không tự cam kết an toàn.",
        "Diagram shows handoffs and decisions. The requirement identifies line and version. Criteria cover counter outcome, kitchen state and traceability. Pending wording makes no safety claim.",
      ],
      lessonIds: ["process-08", "process-11", "doc-06"],
    },
    {
      id: "delivery",
      title: [
        "4. Chuẩn bị nghiệm thu và bàn giao cho ca trưởng",
        "4. Prepare acceptance and handover for the shift lead",
      ],
      prompt: [
        "Nộp ca UAT cho giữ phần cùng lúc, sửa đang làm, lệnh hủy lặp và mất mạng. Ghi dữ liệu, kết quả mong đợi và bằng chứng. Đánh giá CR-07. Sau hai ca thử giả định có 2/80 dòng làm lại, 0 lần hứa quá phần trong 26 lượt giữ, ba lượt hết phần và một ca mất kết nối, đề xuất cho mở tiếp hay dừng với điều kiện. Tải bản Markdown sau khi tự rà.",
        "Submit UAT cases for simultaneous reservation, in-progress edits, duplicate cancellation and network loss. Include data, expected outcomes and evidence. Assess CR-07. Two fictional trial shifts show 2/80 remakes, zero excess promises in 26 reservation attempts, three sold-out outcomes and one outage. Recommend proceeding or pausing with conditions. Export the Markdown portfolio after reviewing it.",
      ],
      solution: [
        "UT-01 kiểm một mã giữ và tồn 0; UT-02 kiểm bản chờ, dấu Bảo chấp nhận hoặc từ chối và lời báo tương ứng; UT-03 phát lại AC-46 và so số mục hao hụt, không cộng tồn; UT-04 ngắt nguồn phần chung, xác nhận không hứa món giới hạn, giữ phiếu đã nhận và giao đối soát cho Sơn. Tạm hoãn CR-07 tới khi có phương án giữ đúng phiên bản và ca kiểm được Duyên duyệt. Hai ca thử đạt mục tiêu trên mẫu, song một ca mất kết nối cần xác minh không làm mất dòng đang xử lý. Nếu đối soát đủ và các ca quan trọng đạt, đề nghị thử thêm số bàn cũ, chưa mở rộng. Handover gồm phạm vi, quy tắc, sơ đồ, bảng truy vết, chứng cứ, CR-07 và người trực xử lý.",
        "UT-01 verifies one reservation and zero sellable portions. UT-02 checks pending instructions, Bảo's decision and matching notification. UT-03 replays AC-46 and verifies one waste item without adding stock. UT-04 disconnects shared inventory, verifies no new limited-dish promise, preserves accepted tickets and assigns reconciliation to Sơn. Defer CR-07 until Duyên approves a version-safe option with tests. Both shifts meet sampled targets, but verify that the outage did not lose in-flight lines. If reconciliation is complete and critical tests pass, recommend repeating on the same tables before expansion. Handover includes scope, rules, diagrams, traceability, evidence, CR-07 and support ownership.",
      ],
      rubric: [
        "Bốn ca có bằng chứng quan sát được; quyết định tách kết quả 2/80, 0/26 và ba lượt hết phần. Ghi điều kiện dừng, mở lại, vai người duyệt và giới hạn hai ca giả định.",
        "Four cases have observable evidence. Keeps 2/80, 0/26 and three sold-out outcomes distinct. Records pause and restart criteria, approval roles and the limits of two fictional shifts.",
      ],
      lessonIds: ["requirements-08", "test-08", "test-09", "career-03"],
    },
  ],
};
