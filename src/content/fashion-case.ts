import type { InterviewScenario, ProjectCase } from "./company";

export const fashionInterviews: InterviewScenario[] = [
  {
    id: "lua-he",
    title: [
      "Lụa Hè · Ai đã giữ chiếc áo cuối?",
      "Lụa Hè · Who reserved the last shirt?",
    ],
    exit: {
      route: "/cases?project=lua-he&assignment=discovery",
      label: ["Viết phân tích tồn kho", "Write the inventory investigation"],
    },
    nodes: {
      request: {
        role: ["Khánh · Quản lý cửa hàng", "Khánh · Store manager"],
        message: [
          "Tối qua hai khách cùng thấy áo xanh cỡ M còn hàng. Một người đã được báo sẽ giao, sau đó kho nhắn không còn. Tôi muốn ẩn cả mẫu áo vào giờ cao điểm.",
          "Last night two customers saw the blue medium shirt available. One received a delivery promise that the warehouse later withdrew. I want to hide the entire style at peak time.",
        ],
        choices: [
          {
            label: [
              "Xem đúng mã theo màu và cỡ, giờ giữ và giờ báo giao của hai đơn.",
              "Compare the exact variant, reservation times and delivery promises across both orders.",
            ],
            consequence: [
              "Khánh mở L01. Áo xanh M và áo xanh L là hai mã; chỉ cỡ M có hai lượt cạnh tranh.",
              "Khánh opens L01. Blue M and blue L are separate variants; only size M had competing requests.",
            ],
            next: "inventory",
          },
          {
            label: [
              "Ẩn toàn bộ mẫu ngay để chặn phản ánh.",
              "Hide the whole style immediately to stop complaints.",
            ],
            consequence: [
              "Người mua cỡ L cũng mất lựa chọn. Hai lượt tranh cỡ M vẫn chưa được giải thích.",
              "Size L customers lose their option too. The two competing M requests remain unexplained.",
            ],
          },
        ],
      },
      inventory: {
        role: ["Ngân · Điều phối kho", "Ngân · Fulfillment coordinator"],
        message: [
          "Trang sản phẩm vẫn hiển thị số còn khi khách bấm mua. Chỉ kho mới thấy lượt giữ đã ghi; lệnh giữ thứ hai chưa có kết quả mà ứng dụng đã nhắn xác nhận.",
          "The page showed its last availability count when customers clicked Buy. The warehouse sees stored reservations; the second request had no reservation outcome when the app sent confirmation.",
        ],
        choices: [
          {
            label: [
              "Đặt quy tắc chỉ xác nhận sau khi lượt giữ đúng mã thành công, có kết quả chờ hoặc hết hàng cho lượt kia.",
              "Confirm only after a successful reservation for the right variant and specify a pending or sold-out outcome for the other attempt.",
            ],
            consequence: [
              "Ngân đồng ý cung cấp sổ giữ theo mã biến thể và nhật ký thông báo. Bạn có thể kiểm riêng một lượt hết hàng hợp lệ với một lời hứa sai.",
              "Ngân provides the variant reservation log and message history. You can distinguish a legitimate stockout from a false commitment.",
            ],
          },
          {
            label: [
              "Cho phép mã M lấy từ tồn L nếu tổng mẫu còn ít nhất một chiếc.",
              "Let size M reserve from L if total style inventory is positive.",
            ],
            consequence: [
              "Tổng mẫu vẫn dương nhưng giao sai cỡ. Kho yêu cầu giữ và đối soát đúng mã.",
              "Style inventory remains positive but the item ships in the wrong size. Fulfillment needs exact-variant reservations and reconciliation.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "lua-he-split",
    title: [
      "Lụa Hè · Hai kiện, một đơn, hai hạn đổi trả",
      "Lụa Hè · One order, two parcels, two return deadlines",
    ],
    exit: {
      route: "/cases?project=lua-he&assignment=model",
      label: [
        "Về bài tách trạng thái",
        "Return to the state-modeling assignment",
      ],
    },
    nodes: {
      request: {
        role: ["Phúc · Hỗ trợ khách", "Phúc · Customer support"],
        message: [
          "Khách hỏi trả cả hai món đơn LH-21. Trang báo đã giao khi kiện đầu tới, nhưng kiện áo vẫn đang chuyển. Chúng tôi phải tính hạn theo ngày nào?",
          "The customer asks to return both items in LH-21. The order showed Delivered when parcel one arrived, while the shirt was still in transit. Which date starts the return window?",
        ],
        choices: [
          {
            label: [
              "So bản ghi từng kiện với dòng hàng rồi hỏi chính sách tính hạn ở cấp nào.",
              "Match parcel records to order lines and ask which entity owns the return deadline.",
            ],
            consequence: [
              "L02 có hai mã kiện. Phúc đưa bạn sang người duyệt chính sách để tránh tự suy từ trạng thái toàn đơn.",
              "L02 has two parcel IDs. Phúc refers you to the policy owner instead of inferring from the aggregate order state.",
            ],
            next: "policy",
          },
          {
            label: [
              "Dùng ngày giao kiện đầu cho toàn đơn.",
              "Use the first delivered parcel's date for the entire order.",
            ],
            consequence: [
              "Áo chưa tới nhưng đồng hồ của áo đã chạy. Hạn hiện không phản ánh lúc khách thật sự nhận áo.",
              "The shirt's clock starts before it arrives, shortening the real customer window.",
            ],
          },
        ],
      },
      policy: {
        role: ["Vân · Người duyệt đổi trả", "Vân · Returns policy owner"],
        message: [
          "Trong ca học này, mỗi dòng hoàn tất giao theo giờ có xác nhận của kiện chứa nó. Bảy ngày lịch kể từ ngày kế tiếp, tính theo giờ Việt Nam. Dòng chưa giao không tính hạn trả, hỗ trợ bằng luồng báo chậm.",
          "In this fictional policy, a line is delivered when its parcel is confirmed delivered. The window is seven calendar days starting the following day in Vietnam time. An undelivered line has no return deadline and uses delivery support.",
        ],
        choices: [
          {
            label: [
              "Dùng dấu giao từng dòng, kiểm đúng 23:59 ngày cuối và giây đầu ngày sau.",
              "Use line-level delivery and test the last minute of the final day and the first second of the next day.",
            ],
            consequence: [
              "Vân xác nhận đề nghị nhận đến hết ngày cuối: 23:59:59 còn hợp lệ; 00:00:00 ngày kế tiếp muộn. Thư có điều kiện rõ để kiểm.",
              "Vân confirms 23:59:59 on the last day is included; 00:00:00 next day is late. QA has a concrete boundary.",
            ],
          },
          {
            label: [
              "Chốt rằng khách luôn được trả đúng bảy lần 24 giờ kể từ lúc kiện tới.",
              "Assume the window is always seven periods of 24 hours from delivery.",
            ],
            consequence: [
              "Đây là cửa sổ trượt khác với ngày lịch; các kiện giao sớm trong ngày sẽ có hạn sai.",
              "A rolling hours window differs from calendar days; parcels delivered early in a day would get the wrong cutoff.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "lua-he-refund",
    title: [
      "Lụa Hè · Hoàn tiền lặp và đề nghị đổi quy trình",
      "Lụa Hè · Duplicate refunds and a process change",
    ],
    exit: {
      route: "/cases?project=lua-he&assignment=delivery",
      label: ["Về bản chuẩn bị nghiệm thu", "Return to the acceptance plan"],
    },
    nodes: {
      request: {
        role: ["Thư · Kiểm thử", "Thư · Tester"],
        message: [
          "Khách trả một dòng và kho bấm nhận hai lần do mạng chập chờn. Sau đó tài chính thấy hai lệnh hoàn. Cửa hàng lại đề nghị hoàn ngay khi khách tạo yêu cầu để nhanh hơn.",
          "A shopper returned one line; the depot pressed Receive twice during an outage. Finance saw two refund instructions. The store now proposes refunding as soon as a return request is opened.",
        ],
        choices: [
          {
            label: [
              "Đối chiếu mã hồ sơ trả và khóa lệnh hoàn; tách lỗi lặp với đề nghị CR-12.",
              "Reconcile return and refund identifiers, and separate the duplicate bug from CR-12.",
            ],
            consequence: [
              "L03 có một hồ sơ trả nhưng hai lệnh hoàn cùng số tiền. Phương án ứng xử khi phản hồi chưa rõ cần người duyệt.",
              "L03 shows one return with two equal refund instructions. Handling an uncertain result still needs an owner.",
            ],
            next: "finance",
          },
          {
            label: [
              "Cho tạo lệnh mới nếu nút chưa báo thành công.",
              "Issue a new instruction whenever success is not displayed.",
            ],
            consequence: [
              "Phản hồi chậm không chứng minh lệnh cũ chưa chạy. Động tác mới có thể hoàn hai lần.",
              "A slow reply does not prove the earlier instruction failed. Another action may refund twice.",
            ],
          },
        ],
      },
      finance: {
        role: ["Tú · Đối soát thanh toán", "Tú · Payment reconciliation"],
        message: [
          "Tôi có thể tra mã lệnh đã gửi. Tôi chưa biết khách đã bàn giao hàng ở CR-12, và kho vẫn phải xác nhận điều kiện.",
          "I can look up the instruction reference. CR-12 would run before we know whether the shopper handed over the goods or the return passed inspection.",
        ],
        choices: [
          {
            label: [
              "Giữ hoàn sau kho xác nhận trong đợt thử, kiểm lệnh lặp và thời gian chờ tra, ghi Tú chịu trách nhiệm.",
              "Keep inspection-triggered refunds in the trial, test repeated instructions and pending lookup, and assign Tú to reconciliation.",
            ],
            consequence: [
              "Vân giữ phạm vi. Để xem lại CR-12 cần số ca khách không giao hàng, chi phí hoàn sai, ví dụ ngoại lệ và thẩm quyền phê duyệt.",
              "Vân retains scope. Reconsider CR-12 with non-handover cases, incorrect-refund costs, exceptions and approval authority.",
            ],
          },
          {
            label: [
              "Bật hoàn ngay và bỏ qua kiểm kiện trả vì giảm thời gian.",
              "Enable instant refunds and skip returned-item checks because it is faster.",
            ],
            consequence: [
              "Nhanh hơn trên màn hình nhưng có thể hoàn cho hàng chưa nhận. Chưa có căn cứ quản lý tiền và quyền xử lý ngoại lệ.",
              "The screen looks faster, yet money may go back before receipt. Control and exception authority are unverified.",
            ],
          },
        ],
      },
    },
  },
];

export const fashionCase: ProjectCase = {
  id: "lua-he",
  draftPrefix: "fashion-lua-he-",
  title: ["Bán thời trang online Lụa Hè", "Lụa Hè Fashion E-commerce"],
  scenarioIds: ["lua-he", "lua-he-split", "lua-he-refund"],
  references: [
    "ba-document-analysis",
    "ba-rules",
    "ba-assess-change",
    "istqb-acceptance-testing",
    "istqb-test-traceability",
  ],
  sections: [
    {
      name: [
        "L00 · Đề bài, phạm vi và người phụ trách",
        "L00 · Brief, scope and roles",
      ],
      text: [
        "Lụa Hè là cửa hàng hư cấu bán áo và quần qua trang web, hai kho giao độc lập. Khánh đề nghị ẩn mẫu dễ hết; Ngân cần giữ đúng màu–cỡ; Phúc cần báo rõ giao nhiều kiện; Vân duyệt quy tắc trả; Tú đối soát tiền và Thư kiểm thử. Chạy thử một nhóm áo, hai kho và luồng trả từng dòng. Mỗi dòng trong mẫu chỉ có một sản phẩm. Thanh toán mới và đổi trực tiếp sang mã khác ngoài phạm vi. Mục tiêu gồm 0 cam kết giao sai tồn trong 40 lượt giữ hợp lệ, giảm số lần khách hỏi lại vị trí kiện từ 12/60 xuống tối đa 6/60 đơn giao tách ở khung giờ và kênh tương đương, và không phát lệnh hoàn lặp trong các ca kiểm.",
        "Lụa Hè is a fictional apparel store with two independently shipping warehouses. Khánh proposes hiding items likely to sell out; Ngân needs exact color-size reservations; Phúc needs parcel-level visibility; Vân owns returns policy; Tú reconciles payments and Thư designs tests. Pilot one shirt category, both warehouses and line-level returns. Each sample line represents one item. New payment methods and direct item exchanges are excluded. Target zero false stock commitments in 40 valid attempts, reduce order-level parcel follow-ups from 12/60 to at most 6/60 split orders in comparable channels and hours, and issue no duplicate refund instructions in the test set.",
      ],
    },
    {
      name: ["L01–L04 · Bằng chứng giả lập", "L01–L04 · Synthetic evidence"],
      text: [
        "Đọc nhật ký trước khi kết luận. Ngày giờ theo Việt Nam (UTC+7), số liệu chỉ dùng trong bài học.",
        "Read the logs before drawing conclusions. Timestamps are Vietnam time (UTC+7). Data is synthetic and for learning.",
      ],
      records: [
        {
          id: "L01 / LH-14–15",
          detail: [
            "Tại 20:11:00, kho Nam có 1 áo AH-X-M và 4 áo AH-X-L. LH-14 giữ AH-X-M thành công lúc 20:11:04, mã RV14. LH-15 yêu cầu cùng mã lúc 20:11:06, không tạo lượt giữ. Nhật ký thông báo lại cho thấy hai lời hứa giao.",
            "At 20:11:00 South warehouse held one AH-X-M and four AH-X-L. LH-14 reserved AH-X-M at 20:11:04 as RV14. LH-15 requested the same variant at 20:11:06 without a reservation. The message log shows two delivery promises.",
          ],
        },
        {
          id: "L02 / LH-21",
          detail: [
            "Dòng 21A, quần đen, giao trong P21A lúc 09:12 ngày 03/06. Dòng 21B, áo trắng, giao trong P21B lúc 14:36 ngày 06/06. Khi chỉ P21A đã giao, trang đơn báo Đã giao mà không nêu P21B đang chuyển.",
            "Line 21A, black trousers, was delivered in P21A at 09:12 on 3 June. Line 21B, a white shirt, was delivered in P21B at 14:36 on 6 June. The site reported Delivered after P21A without showing P21B was still in transit.",
          ],
        },
        {
          id: "L03 / RT-09",
          detail: [
            "Dòng 21B có giá thực trả 320.000 đồng sau giảm. Kho ghi đạt kiểm lúc 10:02 ngày 10/06; lặp xác nhận cùng RT-09 lúc 10:03. Nhật ký ghi RF-01 và RF-02, đều 320.000 đồng. Chưa có xác nhận lệnh nào đã ghi có.",
            "Line 21B was paid at VND 320,000 after discount. Warehouse inspection passed at 10:02 on 10 June and repeated confirmation for RT-09 at 10:03. Logs show RF-01 and RF-02 for VND 320,000 each. Neither credit is yet confirmed.",
          ],
        },
        {
          id: "L04 / Mẫu vận hành",
          detail: [
            "Trong 60 đơn giao tách có 12 đơn khách hỏi lại kiện đang ở đâu; chỉ đếm một lần mỗi đơn. Chưa ghi đủ dấu giờ ở nhóm đơn giao một kiện, nên không thể dùng nhóm đó làm đối chứng.",
            "Twelve of 60 split orders generated a parcel-location follow-up, counted once per order. Single-parcel orders lack complete timestamps and cannot serve as a comparison group.",
          ],
        },
      ],
    },
    {
      name: [
        "L05 · Quy trình hiện tại và quy tắc thử",
        "L05 · Current flow and pilot rules",
      ],
      text: [
        "Hiện tại trang chốt theo số hiển thị, báo đơn đã giao theo kiện đầu, kho gửi lệnh hoàn sau mỗi lần bấm nhận. Luồng thử giữ theo đúng mã biến thể và kho, cập nhật tồn có thể bán ngay khi giữ thành công, chỉ hứa theo mã giữ; nếu yêu cầu hết thời gian chờ, tra mã cũ trước khi thử lại. Đơn có thể đã thanh toán và giao một phần; kiện có dấu riêng, mỗi dòng gắn đúng kiện. Mỗi dòng được yêu cầu trả đến hết ngày thứ bảy lịch kể từ ngày sau giao theo giờ Việt Nam. Đơn chưa giao chuyển qua hỗ trợ vận chuyển. Nếu dòng đã có hồ sơ trả đang mở hoặc đã hoàn tiền, tra hồ sơ đó khi khách xin trả lại. Khi kho nhận và kiểm đạt, cho phép đúng một lệnh hoàn theo hồ sơ và dòng; dựa vào giá đã trả, tra trạng thái chưa rõ bằng cùng mã. Đợt thử yêu cầu ít nhất 38/40 lượt giữ phản hồi dưới hoặc bằng 2 giây trên môi trường thử hai kho, gồm cả lỗi và hết thời gian chờ trong mẫu. Tốc độ cần đo riêng với độ đúng.",
        "Today the page commits from displayed availability, reports Delivered from the first parcel and issues a refund on each receipt action. The trial reserves an exact variant in a warehouse, immediately updates sellable stock on success and promises only against the reservation. After a timeout, look up the original reference before retrying. A paid order may be partially delivered. Parcels have their own events and lines point to the correct parcel. A line can be requested for return through the seventh calendar day starting the day after confirmed delivery in Vietnam time. Undelivered lines go to delivery support. If a line already has an open return or a completed refund, look up that record on a new request. After receipt and passing inspection, authorize one refund per return and line using the amount paid; resolve uncertainty with the same reference. At least 38 of 40 valid reservations must respond within two seconds in the two-warehouse pilot, with errors and timeouts retained in the denominator. Assess correctness separately.",
      ],
    },
    {
      name: [
        "L06 · Thay đổi và điều kiện bàn giao",
        "L06 · Change and handover gates",
      ],
      text: [
        "CR-12 muốn hoàn ngay khi khách mở yêu cầu. Kiểm ảnh hưởng khi hàng không về, kiện trả thiếu hoặc sự kiện lặp. Vân duyệt phạm vi; Tú xác nhận dấu tiền và đề xuất cách thu hồi nếu từng có phương án. Chạy UAT trên dữ liệu giả cho giữ cùng biến thể, giao tách, đúng hạn trả, lặp và mất phản hồi. Tạm dừng thử nếu gửi hai lệnh hoàn cho một dòng hoặc báo giao khi chưa có lượt giữ; giữ nguyên nhật ký và rà mã dòng, kiện, trả, khoản tiền. Vân duyệt mở lại khi Thư chạy lại ca liên quan và Tú đã nhận mọi mục chưa đối soát.",
        "CR-12 requests refunds at initiation. Assess non-return, incomplete parcels and repeated events. Vân approves scope; Tú verifies payment evidence and recovery options if applicable. Run synthetic UAT for same-variant contention, split delivery, return boundary, duplicate events and lost replies. Pause if two instructions are sent for one line or a delivery promise lacks a reservation. Preserve logs and reconcile order lines, parcels, returns and payments. Resume only when Vân approves, Thư reruns the relevant tests and Tú owns all open reconciliation items.",
      ],
    },
  ],
  assignments: [
    {
      id: "discovery",
      title: [
        "1. Lần theo biến thể và thiết kế chỉ số",
        "1. Trace the variant and design measures",
      ],
      prompt: [
        "Dựng dòng thời gian L01. Phân biệt số còn lúc hiển thị, lượt giữ và lời hứa. Viết một giả thuyết có người kiểm; định nghĩa hai chỉ số từ L00 và L04 sao cho có mẫu số và khoảng đo.",
        "Build the L01 timeline. Distinguish displayed availability, reservation and commitment. Write a hypothesis with an owner and define two metrics from L00 and L04 with denominators and observation windows.",
      ],
      solution: [
        "LH-14 giữ một chiếc M; LH-15 không có mã giữ nhưng hệ thống vẫn hứa. Ngân và nhóm gửi tin so RV14 với cả hai bản ghi thông báo để kiểm giả thuyết đã xác nhận quá sớm. Trong cùng đợt thử đếm lời hứa thiếu lượt giữ trên 40 yêu cầu hợp lệ. Chỉ số hỗ trợ đếm số đơn giao tách có ít nhất một lần hỏi vị trí kiện trên tổng đơn giao tách, so khung giờ và kênh như nhau. Mốc trước thử 12/60 = 20%, mục tiêu tối đa 6/60 = 10%; không gộp đơn một kiện thiếu dữ liệu.",
        "LH-14 reserved the sole M; LH-15 lacked a reservation but was promised delivery. Ngân and messaging owners match RV14 and both notices to validate premature confirmation. Count false commitments within 40 valid attempts. The support metric is split orders with at least one parcel-location follow-up over comparable split orders, with matched time and channels. Baseline 12/60 is 20%; target 6/60 or less is 10%. Exclude single parcels with missing data.",
      ],
      rubric: [
        "Có mã biến thể, dấu giờ, nguồn bằng chứng, người kiểm, tử số và mẫu số của từng chỉ số.",
        "Includes variant, timestamps, evidence, verification owner and numerator and denominator for each metric.",
      ],
      lessonIds: ["thinking-05", "elicitation-05", "ux-09"],
    },
    {
      id: "model",
      title: [
        "2. Tách đơn, kiện và yêu cầu trả",
        "2. Separate orders, parcels and returns",
      ],
      prompt: [
        "Vẽ ERD cho Biến thể, Tồn kho, Dòng đơn, Kiện và Hồ sơ trả. Ghi mức chi tiết và trạng thái khi chỉ kiện P21A tới. Tính hai hạn trả L02, nêu hai ca kiểm ở ranh giới.",
        "Draw an ERD for Variant, Inventory, Order Line, Parcel and Return. Define granularity and status when only P21A has arrived. Compute both L02 deadlines and two boundary tests.",
      ],
      solution: [
        "Tồn theo Biến thể × Kho; đơn có nhiều dòng; mỗi dòng trong kỳ thử thuộc tối đa một kiện, một kiện có nhiều dòng. Hồ sơ trả gắn dòng và lịch sử quyết định, còn lệnh hoàn gắn hồ sơ và dòng. Khi P21A tới, 21A đã giao, 21B đang chuyển, toàn đơn giao một phần. 21A hết hạn 10/06, 21B hết hạn 13/06 theo giờ Việt Nam. Với 21B, 13/06 23:59:59 còn trong hạn; 14/06 00:00:00 nằm ngoài hạn. Luồng khác khi chưa giao dùng hỗ trợ, không bắt đầu tính ngày.",
        "Inventory is per variant and warehouse. An order has many lines; each line in the pilot belongs to at most one parcel and a parcel may have many lines. Return records link to lines and retain decisions; a refund instruction references the return and line. After P21A arrives, 21A is delivered, 21B in transit and the order partially delivered. Deadlines are 10 June for 21A and 13 June for 21B in Vietnam time. For 21B, 13 June 23:59:59 is eligible and 14 June 00:00:00 is late. Before delivery route to support and do not start the window.",
      ],
      rubric: [
        "Có khóa đúng, quan hệ, trạng thái đúng cấp, hạn riêng cho từng dòng và ca đúng ranh giới.",
        "Includes correct keys, relationships, entity-specific states, separate line deadlines and exact boundary cases.",
      ],
      lessonIds: ["system-10", "system-08", "test-04"],
    },
    {
      id: "rules",
      title: [
        "3. Đặc tả giữ hàng và hoàn theo dòng",
        "3. Specify reservation and line-level refunds",
      ],
      prompt: [
        "Viết FR-01 cho giữ một áo xanh M cuối và FR-02 cho hoàn tiền sau kiểm hàng. Dùng tiêu chí chấp nhận để kiểm trùng mã và phản hồi bị mất; nối mỗi quy tắc với bằng chứng.",
        "Write FR-01 for reserving the last blue M and FR-02 for refunds after inspection. Use acceptance criteria to test repeat references and lost replies and trace each rule to evidence.",
      ],
      solution: [
        "L01→FR-01→AC-01: tồn 1, hai yêu cầu cạnh tranh, đúng một mã giữ và một lời hứa. Hết thời gian chờ không cho phát lời hứa khác; tra bằng mã yêu cầu và trả kết quả đã ghi. L03→FR-02→AC-02: hồ sơ RT-09 đạt kiểm, ghi một lệnh 320.000 đồng. Lặp ghi nhận trả lại mã hoàn cũ hoặc trạng thái đang tra; sổ không có lệnh thứ hai. Tách lệnh đã gửi và tiền đã về tài khoản để không báo nhầm.",
        "L01→FR-01→AC-01: with one left, competing attempts produce one reservation and one commitment. A timeout permits no new promise; look up the request and recover its recorded result. L03→FR-02→AC-02: passing RT-09 inspection records one VND 320,000 instruction. Repeated receipt returns the same reference or pending lookup without a second instruction. Distinguish an issued instruction from confirmed customer credit.",
      ],
      rubric: [
        "Có mã truy vết, kết quả phía khách và kết quả lưu, đúng giá thực trả, không tạo tác dụng lần hai.",
        "Includes trace IDs, visible and persisted outcomes, the paid amount and no repeated side effect.",
      ],
      lessonIds: ["requirements-09", "doc-06", "doc-07", "tech-15"],
    },
    {
      id: "delivery",
      title: [
        "4. Nghiệm thu và đề xuất xử lý CR-12",
        "4. Plan UAT and assess CR-12",
      ],
      prompt: [
        "Viết năm ca nghiệm thu: giữ đồng thời, giao tách, ranh giới trả, xác nhận kho lặp và phản hồi hoàn bị mất. Đợt thử giả định có 5/60 đơn hỏi lại, 0/40 cam kết sai và một ca hoàn đang tra được Tú nhận. Nêu quyết định mở tiếp, điều kiện dừng và phân công; xuất hồ sơ Markdown sau tự rà.",
        "Write five acceptance cases: concurrent holds, split delivery, return boundary, repeated receipt and lost refund reply. A fictional run shows 5/60 follow-up orders, 0/40 false commitments and one pending refund assigned to Tú. Decide whether to continue, with stop conditions and owners; export Markdown after review.",
      ],
      solution: [
        "Kiểm một lượt giữ; khách thấy kiện và dòng đúng; cả hai phía 23:59:59/00:00:00; sổ một lệnh khi lặp; tra mã cũ khi mất phản hồi. So 5/60 với 12/60 trên mẫu tương đương, 0/40 không chứng minh mọi lượt sau đều đúng. Xác nhận Tú có hạn đối soát và không phát sinh lệnh thứ hai; nếu các ca trọng yếu đạt, đề nghị lặp phạm vi nhỏ. Nếu sai lời hứa hoặc lệnh hoàn trùng, ngừng thử và yêu cầu Vân duyệt mở lại dựa trên nhật ký và ca chạy lại của Thư. Hoãn CR-12 đến khi có bằng chứng về thất lạc hàng trả, tác động tiền và người được quyền duyệt.",
        "Verify one reservation, correct parcel and line display, both boundary sides, one refund instruction under replay and reuse of the reference after a lost reply. Compare 5/60 with 12/60 in comparable samples; 0/40 does not establish universal correctness. Confirm Tú has a deadline and no second instruction exists. Repeat the small pilot if critical cases pass. Pause for false commitments or duplicate instructions and reopen after Vân reviews logs and Thư's retest. Defer CR-12 pending evidence of missing returns, payment impact and ownership.",
      ],
      rubric: [
        "Có đầu vào và bằng chứng cho năm ca, quyết định có điều kiện, giới hạn mẫu, người chịu trách nhiệm và hồ sơ có thể trình bày.",
        "Includes inputs and evidence for five cases, a conditional decision, sample limits, owners and a presentable portfolio.",
      ],
      lessonIds: ["requirements-08", "test-08", "test-09", "career-03"],
    },
  ],
};
