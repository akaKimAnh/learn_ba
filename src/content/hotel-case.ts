import type { InterviewScenario, ProjectCase } from "./company";

export const hotelInterviews: InterviewScenario[] = [
  {
    id: "may-doc",
    title: [
      "Mây Dốc · Hai đêm đều còn phòng?",
      "Mây Dốc · Is there a room for both nights?",
    ],
    exit: {
      route: "/cases?project=may-doc&assignment=model",
      label: ["Vẽ mô hình ngày ở", "Model the stay dates"],
    },
    nodes: {
      request: {
        role: ["An · Lễ tân", "An · Receptionist"],
        message: [
          "Tôi thấy còn phòng vào cả tối 12 và tối 13, vậy xác nhận cho khách ở hai đêm được không? Khách nói không muốn dọn sang phòng khác giữa kỳ.",
          "I see an available room on the 12th and the 13th; can I confirm the two-night stay? The guest does not want to move between rooms.",
        ],
        choices: [
          {
            label: [
              "So mã phòng còn trống ở từng đêm và loại các phòng ngừng bán.",
              "Compare available room IDs for each night and exclude out-of-service rooms.",
            ],
            consequence: [
              "An mở H01. Đêm 12 chỉ còn 205. Đêm 13 còn 204 và 206. Bạn cần xác nhận điều kiện giữ liên tục.",
              "An opens H01. Only 205 is free on the 12th, and 204 and 206 are free on the 13th. Confirm the continuity rule.",
            ],
            next: "inventory",
          },
          {
            label: [
              "Đêm nào cũng còn ít nhất một phòng, cứ xác nhận.",
              "Each night has at least one room, so confirm.",
            ],
            consequence: [
              "Ca sau phải báo khách chuyển phòng dù chưa xin ý kiến, hoặc không giao được như đã hứa.",
              "The next shift must ask for an unagreed move or fail to deliver the promised room.",
            ],
          },
        ],
      },
      inventory: {
        role: ["Tâm · Điều phối phòng", "Tâm · Room coordinator"],
        message: [
          "Đợt thử gán một phòng vật lý ngay lúc giữ. Khách ở phòng đó suốt kỳ. Ngày trả phòng chỉ là mốc kết thúc, không chiếm một đêm.",
          "The pilot assigns one physical room when a hold is made. Guests stay in that room for the full stay. Checkout is an exclusive end date and does not consume a night.",
        ],
        choices: [
          {
            label: [
              "Xét giao các tập phòng theo từng đêm rồi giữ mọi đêm cùng lúc.",
              "Intersect room sets across the nights and reserve all nights together.",
            ],
            consequence: [
              "Giao hai tập rỗng thì không giữ dở. An có thể đề xuất ngày khác hoặc loại phòng khác để khách chọn.",
              "An empty intersection creates no partial hold. An can offer different dates or room types for the guest to choose.",
            ],
          },
          {
            label: [
              "Giữ phòng 205 cho đêm đầu rồi để ca sau lo đêm hai.",
              "Reserve 205 for the first night and leave the second to the next shift.",
            ],
            consequence: [
              "Khách yêu cầu một phòng liên tục, nhưng hệ thống đã khóa một đêm không đủ để phục vụ.",
              "The guest needs one continuous room, but the system blocked an isolated night it cannot fulfill.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "may-doc-maintenance",
    title: [
      "Mây Dốc · Phòng đã hứa phải ngừng bán",
      "Mây Dốc · A promised room goes out of service",
    ],
    exit: {
      route: "/cases?project=may-doc&assignment=discovery",
      label: ["Về mục đối chiếu sự cố", "Return to the incident investigation"],
    },
    nodes: {
      request: {
        role: ["Phương · Bảo trì", "Phương · Maintenance"],
        message: [
          "Phòng 205 cần khóa bán đêm 13, nhưng tôi thấy đặt chỗ H35 đã xác nhận. Tôi sửa trạng thái phòng trên bảng là xong chứ?",
          "Room 205 must be blocked for the night of the 13th, but confirmed booking H35 is assigned there. Is changing the room status enough?",
        ],
        choices: [
          {
            label: [
              "Đối chiếu kỳ ở và mở việc cho ca trưởng xử lý H35 trước khi báo gì cho khách.",
              "Check the booked night and open an owned incident before promising a resolution.",
            ],
            consequence: [
              "Bạn giữ thông tin H35, khóa không bán mới và chuyển cho Linh tìm phương án.",
              "You retain H35, block new sales and hand over to Linh for a resolution.",
            ],
            next: "shift",
          },
          {
            label: [
              "Xóa H35 để bảng không còn xung đột.",
              "Delete H35 so the board shows no conflict.",
            ],
            consequence: [
              "Khách vẫn có mã xác nhận. Hệ thống mất dấu việc phải xử lý và các ca sau không biết lý do.",
              "The guest still has a confirmation, while the record and handover trail disappear.",
            ],
          },
        ],
      },
      shift: {
        role: ["Linh · Ca trưởng", "Linh · Shift lead"],
        message: [
          "Đêm 13, 204 và 206 có vẻ còn. Khách cần phòng yên và cùng hạng. Tôi muốn chuyển ngay sang 204 để kịp ca.",
          "Rooms 204 and 206 appear free on the 13th. The guest requires a quiet room of the same class. I want to move the booking to 204 before shift change.",
        ],
        choices: [
          {
            label: [
              "Kiểm lại cả kỳ và điều khách cần, xin chấp thuận rồi chuyển một lần có nhật ký.",
              "Recheck the full stay and guest needs, obtain agreement and record one reassignment.",
            ],
            consequence: [
              "Linh chốt phương án đã xác minh, giữ mã H35 và bàn giao dấu cũ/mới. Nếu chưa tìm được phòng, Linh nhận việc và hẹn lúc cập nhật khách.",
              "Linh records the verified alternative and retains H35 with old and new assignments. If none fits, Linh owns the incident and agrees a guest update time.",
            ],
          },
          {
            label: [
              "Đổi ngay theo số phòng đầu tiên đang hiện trống.",
              "Use the first room that currently appears empty.",
            ],
            consequence: [
              "Không chứng minh phòng đáp ứng mọi đêm và điều khách cần. Thông báo có thể lại phải rút.",
              "The room may not meet all nights and guest needs, so the next promise may also fail.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "may-doc-cutoff",
    title: [
      "Mây Dốc · Hủy đúng giờ và khách báo đến muộn",
      "Mây Dốc · Exact cancellation cutoff and late arrival",
    ],
    exit: {
      route: "/cases?project=may-doc&assignment=rules",
      label: ["Về mục quy tắc hủy", "Return to the cancellation rules"],
    },
    nodes: {
      request: {
        role: ["Vy · Hỗ trợ đặt phòng", "Vy · Booking support"],
        message: [
          "H50 nhận phòng 14/09. Tin hủy đến đúng 18:00 ngày 13/09. Một ký hiệu trên tờ hướng dẫn ghi 'trước 18h'; tôi có thể chọn phí theo ý mình không?",
          "H50 checks in on 14 September. The cancellation arrived at exactly 18:00 on 13 September. One note says 'before 18:00'; can I choose the fee myself?",
        ],
        choices: [
          {
            label: [
              "Đối chiếu bản chính sách đã duyệt và thời điểm hệ thống ghi yêu cầu.",
              "Verify the approved policy and the system-recorded request time.",
            ],
            consequence: [
              "H03 giữ cả hai dấu: 17:59:59 và 18:00:00. Trang hỏi có miễn phí hay chuyển xem xét theo đúng quy tắc.",
              "H03 records both boundary instants. The policy decides whether to waive or review.",
            ],
            next: "arrival",
          },
          {
            label: [
              "Dùng thời điểm nhân viên đọc tin để phân loại.",
              "Use when the agent reads the message to decide eligibility.",
            ],
            consequence: [
              "Hai điện thoại có thể đọc khác lúc. Cùng một yêu cầu sẽ có hai kết quả.",
              "Staff devices may see it at different times. One request can then get two outcomes.",
            ],
          },
        ],
      },
      arrival: {
        role: ["Chi · Trưởng bộ phận đặt phòng", "Chi · Reservations lead"],
        message: [
          "H51 báo tới sau hạn. Linh đã duyệt giữ phòng đến 23:30. Trình tự tự đánh khách không đến chạy lúc 22:00. Làm sao tránh nhả phòng nhầm?",
          "H51 reported a late arrival. Linh approved retaining the room through 23:30. The initial no-show check runs at 22:00. How do we avoid releasing it early?",
        ],
        choices: [
          {
            label: [
              "Kiểm gia hạn đã duyệt trước khi xét vắng mặt; chạy lại khi đến hạn đã duyệt.",
              "Check the approved extension before marking a no-show and re-evaluate at the approved cutoff.",
            ],
            consequence: [
              "H51 vẫn giữ tại 22:00; chỉ xét sau khi hết hạn gia hạn, khách chưa nhận phòng và đủ bằng chứng. Nhắc lại cùng mã không nhả thêm lần nữa.",
              "H51 stays allocated at 22:00. Reassess after the extension expires if no check-in is recorded. Replays cannot release inventory twice.",
            ],
          },
          {
            label: [
              "Mọi phòng chưa nhận lúc 22:00 đều nhả.",
              "Release every unchecked-in room at 22:00.",
            ],
            consequence: [
              "Luồng hủy bỏ lời hứa đến muộn đã duyệt. Khách có thể tới mà phòng đã bán lại.",
              "The approved late-arrival promise is lost, and the room may be resold before the guest arrives.",
            ],
          },
        ],
      },
    },
  },
];

export const hotelCase: ProjectCase = {
  id: "may-doc",
  draftPrefix: "hotel-may-doc-",
  title: ["Đặt phòng khách sạn Mây Dốc", "Mây Dốc Hotel Reservation"],
  scenarioIds: ["may-doc", "may-doc-maintenance", "may-doc-cutoff"],
  references: [
    "ba-document-analysis",
    "ba-rules",
    "uml",
    "ba-assess-change",
    "istqb-acceptance-testing",
    "istqb-test-traceability",
  ],
  sections: [
    {
      name: [
        "H00 · Đề bài, vai trò và mục tiêu",
        "H00 · Brief, roles and measures",
      ],
      text: [
        "Mây Dốc là khách sạn hư cấu có web đặt phòng và quầy lễ tân. Tâm quản phòng, Phương phụ trách bảo trì, An tiếp khách, Vy hỗ trợ hủy, Linh xử lý sự cố ca và Chi duyệt chính sách. Chủ khách sạn muốn tự xác nhận khi cả hai ngày đều có số phòng dương. Phân tích rủi ro trước khi thử trên ba phòng hạng Tiêu chuẩn, tối đa ba đêm liên tiếp. Giữ một phòng suốt kỳ, không tự chuyển phòng giữa kỳ. Đồng bộ đại lý và đối soát tiền thật ngoài phạm vi. Mục tiêu thử gồm 0 đặt vượt số phòng có thể giao trong 40 yêu cầu giữ hợp lệ, và giảm yêu cầu quầy phải gọi xác minh đặt phòng từ 8/40 xuống tối đa 3/40 yêu cầu tương đương về kênh và kỳ ở.",
        "Mây Dốc is a fictional hotel with web booking and reception. Tâm owns room availability, Phương maintenance, An reception, Vy cancellation support, Linh shift incidents and Chi policy. The owner proposes auto-confirming when each night has a positive count. Investigate the risks before piloting three Standard rooms for up to three consecutive nights. Offer one continuous room without automatic moves. Agent synchronization and real payment reconciliation are out of scope. Target zero confirmations beyond assignable availability in 40 eligible requests and at most 3/40 requests needing a reception verification call, down from 8/40 in a comparable channel and stay-length mix.",
      ],
    },
    {
      name: [
        "H01–H04 · Sổ phòng, đặt chỗ và dấu giờ",
        "H01–H04 · Room ledger, booking and timestamps",
      ],
      text: [
        "Đêm được ghi theo ngày bắt đầu. Mọi giờ dùng giờ Việt Nam (UTC+7). Các bản ghi tách thành từng ca giả lập để người học đặt lại trạng thái trước khi kiểm.",
        "Night dates are start dates. All times use Vietnam time (UTC+7). These are independent fictional fixtures; reset state before exercising each one.",
      ],
      records: [
        {
          id: "H01 / 204, 205, 206",
          detail: [
            "Ảnh chụp trước sự cố: đêm 12/09, 204 đã đặt, 205 trống, 206 ngừng bán. Đêm 13/09, 204 trống, 205 đã đặt H35, 206 trống sau khi mở bán đúng hạn. Khách H30 xin nhận ngày 12, trả ngày 14 và ở cùng một phòng.",
            "Pre-incident snapshot: for 12 September, 204 is booked, 205 free and 206 out of service. For 13 September, 204 is free, 205 booked for H35 and 206 free after reopening. H30 requests check-in on the 12th, checkout on the 14th, in one room.",
          ],
        },
        {
          id: "H02 / H35",
          detail: [
            "H35 đã xác nhận 205 trong đêm 13/09. Ngay ngày 13 lúc 12:20 bảo trì thêm khóa bán cho 205 đêm đó. Chưa có mã chuyển phòng hoặc bản ghi phản hồi khách. 204 và 206 là lựa chọn cần kiểm lại.",
            "H35 is confirmed in 205 for 13 September. At 12:20 that day maintenance adds a service block for that night. There is no reassignment reference or recorded guest reply. Recheck candidate rooms 204 and 206.",
          ],
        },
        {
          id: "H03 / H50-A và H50-B",
          detail: [
            "Hai lượt kiểm độc lập trên bản sao H50 nhận 14/09. Giờ hệ thống lưu yêu cầu hủy lần lượt là 17:59:59 và 18:00:00 ngày 13/09, trước ngày nhận phòng một ngày.",
            "Two independent test runs reset H50 with check-in on 14 September. The system records cancellation times of 17:59:59 and 18:00:00 on 13 September, one day before check-in.",
          ],
        },
        {
          id: "H04 / H51",
          detail: [
            "Khách nhận 14/09 và báo chậm. Linh duyệt giữ đến đúng 23:30 ngày 14 trong hồ sơ LA-51. Tại 22:00 chưa có nhận phòng. 23:00 lễ tân ghi khách đã đến. Sổ chuyển trạng thái chỉ được có một lần Đã nhận phòng.",
            "H51 starts on 14 September and the guest reports a delay. Linh records approved hold-until 23:30 on the 14th in LA-51. There is no check-in at 22:00; reception records arrival at 23:00. The transition ledger should record one check-in.",
          ],
        },
      ],
    },
    {
      name: [
        "H05 · Quy trình hiện tại và đề xuất thử",
        "H05 · Current flow and proposed trial",
      ],
      text: [
        "Hiện web cộng phòng trống mỗi đêm, quầy đối chiếu bằng tay và bảo trì gửi tin riêng. Thử giao các tập phòng có thể bán ở từng đêm, rồi ghi giữ cùng một phòng cho trọn kỳ hoặc không giữ gì. Tính từ ngày nhận đến sát ngày trả, không tính ngày trả. Một đêm-phòng là cặp mã phòng và ngày đầu đêm. Khi hai yêu cầu tranh một kỳ, kiểm lại khi ghi; không để cả hai giữ cùng đêm-phòng. Giữ chờ xác nhận hết hạn sau 10 phút, trừ đặt chỗ đã xác nhận; lặp cùng mã yêu cầu trả kết quả đã ghi. Khi không nối được kho phòng, báo chờ và ngừng hứa mới. Mục tiêu chất lượng thử là 38/40 phản hồi hợp lệ trong tối đa 2 giây; giữ lỗi và hết thời gian chờ trong mẫu, kiểm độ đúng riêng.",
        "Today the web sums availability by night, reception verifies manually and maintenance messages separately. The trial intersects sellable-room sets for every covered night and reserves one room for the entire stay or nothing. Check-in is inclusive and checkout exclusive. A room-night is a physical room and night-start date. On contention, verify at write time; a room-night cannot be allocated twice. Pending holds expire after ten minutes; confirmed bookings do not. Replays with the same ID return the recorded result. When inventory is unavailable, show pending and stop new promises. The trial quality target is 38 of 40 eligible responses within two seconds; retain failures and timeouts in the denominator and verify correctness separately.",
      ],
    },
    {
      name: [
        "H06 · Quy tắc, thay đổi và bàn giao",
        "H06 · Rules, change and handover",
      ],
      text: [
        "Chính sách giả của bài: hủy miễn phí trước 18:00 ngày liền trước ngày nhận phòng; đúng hoặc sau 18:00 là hủy muộn và chuyển bộ phận đặt phòng xem khoản phải thu. Đây là nhánh xử lý trong mô phỏng, không tính số tiền. Khách không đến được xét lúc 22:00 ngày nhận; nếu có giờ giữ muộn đã duyệt, xét khi đạt giờ đó và chưa nhận phòng. Đề nghị CR-18 muốn cho đổi phòng giữa hai đêm để tận dụng phòng lẻ. Chi duyệt sau khi kiểm việc xin ý kiến khách, công dọn phòng và hiển thị hai mã phòng. Dừng thử khi xác nhận kỳ thiếu đêm hoặc hệ thống nhả phòng đã nhận. Linh nhận ca, giữ nhật ký; Chi duyệt mở lại sau khi đối soát đặt chỗ và chạy lại ca lỗi.",
        "Fictional policy: cancellation is free strictly before 18:00 on the calendar day before check-in. At or after 18:00, classify it late and send it for charge review; the exercise computes no payment. Evaluate no-shows at 22:00 on check-in day, or at the approved extension cutoff if no check-in exists. CR-18 proposes mid-stay moves to sell isolated nights. Chi evaluates guest consent, housekeeping workload and showing two room IDs. Pause if a stay is confirmed without a night or checked-in inventory is released. Linh owns incidents and retains the logs. Chi approves reopening after reconciliation and retest.",
      ],
    },
  ],
  assignments: [
    {
      id: "discovery",
      title: [
        "1. Đối chiếu phòng ngừng bán và lời hứa",
        "1. Reconcile a service block and guest commitment",
      ],
      prompt: [
        "Dùng H02 để lập dòng thời gian, tìm các bản ghi còn thiếu, phân vai xác nhận và viết hai kết quả khách có thể nhận.",
        "Use H02 to build a timeline, identify missing records, assign verification owners and write two possible guest outcomes.",
      ],
      solution: [
        "H35 có xác nhận trước 12:20, khi Phương khóa 205. Giữ mã H35 để truy, chặn bán mới phòng-đêm 205/13 nhưng không dùng thao tác khóa để hủy đặt. Tâm kiểm từng đêm của 204/206 và tiêu chí phòng yên; Linh xác nhận lựa chọn và khách đồng ý trước khi đổi. Nếu có phương án, giữ nguyên mã H35, ghi phòng cũ/mới và giờ báo. Nếu chưa có phương án, chuyển chờ xử lý với Linh là người nhận và giờ hẹn phản hồi.",
        "H35 predates Phương's 12:20 block. Retain the booking ID, stop new sales of room-night 205/13 and do not use the block to cancel the confirmed stay. Tâm validates every night and suitability for 204/206. Linh verifies an alternative and obtains consent before moving. If resolved, retain H35 and log both rooms and update time. If unresolved, assign it to Linh with a guest update deadline.",
      ],
      rubric: [
        "Có cả dấu bảo trì và dấu đặt, phân biệt việc khóa bán với nghĩa vụ xử lý đặt chỗ đang có.",
        "Includes maintenance and booking evidence, distinguishes blocking sales from resolving an active commitment.",
      ],
      lessonIds: ["elicitation-05", "project-02"],
    },
    {
      id: "model",
      title: [
        "2. Tính kỳ ở và mô hình hóa trạng thái",
        "2. Compute stay availability and model states",
      ],
      prompt: [
        "Vẽ ERD hoặc bảng liên kết Phòng, Đêm-phòng, Đặt chỗ và Lượt giữ. Với H01, ghi phòng còn theo đêm, kết quả H30 và hai ca kiểm cạnh tranh hoặc hết hạn.",
        "Draw an ERD or relationship table for Room, Room-night, Booking and Hold. For H01, list nightly sets, decide H30 and give two contention or expiry tests.",
      ],
      solution: [
        "Phòng là mã riêng; đêm-phòng dùng khóa phòng + ngày. Đặt chỗ ghi [nhận, trả); với H30 chọn đêm 12 và 13. Tập phòng đêm 12 là {205}, đêm 13 là {204,206}; giao rỗng nên từ chối cả kỳ, không ghi giữ lẻ. Lượt giữ chờ ghi toàn kỳ hoặc không ghi gì; hết hạn nhả đúng bản giữ, không nhả nếu đã xác nhận. Hai yêu cầu trùng phòng-đêm chỉ một được xác nhận quyền giữ.",
        "Room has its own ID; room-night uses room and date. Booking stores [check-in, checkout); H30 covers nights 12 and 13. Free sets are {205} and {204,206}, with no intersection, so reject the whole stay without a partial hold. Reserve all nights or none. Expiry releases only the pending reservation, never a confirmed booking. Overlapping room-night requests yield one winning reservation.",
      ],
      rubric: [
        "Có khóa phòng-đêm, tập giao, thời hạn giữ và trạng thái sau xác nhận. Giải thích vì sao không tính đêm 14.",
        "Includes room-night key, intersection, hold expiry and confirmation state. Explains exclusion of the 14th.",
      ],
      lessonIds: ["system-08", "system-10", "requirements-09"],
    },
    {
      id: "rules",
      title: [
        "3. Viết bảng quyết định hủy và không đến",
        "3. Write cancellation and no-show decision rules",
      ],
      prompt: [
        "Tạo bảng ca hủy đúng biên H03, hủy bị gửi lặp, khách chưa tới H04 và trường hợp không có gia hạn. Nêu ngày giờ xét và dấu vết phải giữ.",
        "Write cases for H03 exact cancellation boundary, duplicate cancellation, H04 late arrival and an unextended stay. Identify the evaluation time and retained evidence.",
      ],
      solution: [
        "17:59:59 ngày 13/09 trước hạn nên miễn phí; 18:00:00 là hủy muộn và chuyển xem khoản thu. Lặp cùng mã trả lại kết quả cũ, chỉ nhả đêm-phòng một lần. Với H51, 22:00 chưa xét Không đến vì LA-51 giữ đến 23:30; 23:00 đã nhận nên 23:30 không nhả. Không gia hạn, chưa nhận, tới đúng 22:00 thì xét Không đến; phải ghi giờ xét, căn cứ gia hạn, trạng thái trước/sau và dấu cập nhật kho.",
        "17:59:59 on 13 September qualifies for free cancellation; 18:00:00 routes to late-cancellation review. Replaying the same reference returns the recorded outcome and releases once. H51 remains held at 22:00 under LA-51 through 23:30; check-in at 23:00 blocks release. Without extension or check-in, 22:00 qualifies for no-show evaluation. Retain evaluation time, extension evidence, state changes and inventory updates.",
      ],
      rubric: [
        "Chỉ rõ dấu giờ nhận của hệ thống, hai phía biên, trạng thái phòng và điều kiện khách đã nhận phòng.",
        "Specifies authoritative request time, both boundary sides, room state and the check-in guard.",
      ],
      lessonIds: ["doc-04", "test-04", "test-05"],
    },
    {
      id: "delivery",
      title: [
        "4. Nghiệm thu, đánh giá CR-18 và bàn giao",
        "4. Plan acceptance, assess CR-18 and hand over",
      ],
      prompt: [
        "Viết ca kiểm kỳ nhiều đêm, tranh phòng, phòng ngừng bán, hủy đúng biên và khách báo muộn. Đợt thử giả định có 0/40 lời hứa không giao được, 3/40 yêu cầu phải gọi và một ca bảo trì còn chờ khách. Đánh giá CR-18 và đề xuất khi nào chạy thêm.",
        "Write acceptance tests for multi-night availability, contention, service block, cutoff cancellation and late arrival. The fictional trial has 0/40 false promises, 3/40 verification calls and one maintenance case awaiting the guest. Assess CR-18 and propose conditions for another run.",
      ],
      solution: [
        "Kiểm H30 không giữ nửa kỳ; hai lượt cạnh tranh một đêm chỉ một thành công; H35 còn dấu xác nhận và Linh có việc; ca hủy 18:00 không miễn; H51 còn phòng cho tới khi đã nhận. Hai chỉ số đạt trong mẫu, chưa chứng minh được giờ cao điểm lớn hơn. Cho thử thêm phạm vi cũ nếu Linh đã nhận ca còn chờ, có giờ báo khách và các ca trọng yếu đạt. Dừng nếu nhả phòng đã nhận hoặc xác nhận thiếu đêm; Chi duyệt mở lại sau đối soát. Hoãn CR-18 tới khi có quy tắc xin đồng ý chuyển phòng, công vận hành và cách kiểm hai lần giao chìa. Hồ sơ gồm bảng đêm-phòng, quy tắc, ca thử, quyết định đổi và người bàn giao.",
        "Verify no partial H30 hold, one winner under contention, H35 confirmation retained with Linh as owner, late classification at 18:00 and H51 still assigned after check-in. Metrics meet sampled targets but do not establish larger peak performance. Repeat the same scope if Linh owns the open issue, a guest update is scheduled and critical cases pass. Pause on released checked-in inventory or a missing night. Chi approves reopening after reconciliation. Defer CR-18 pending consent, operating effort and verification of both key handovers. Include room-night evidence, rules, acceptance tests, change decision and handover ownership.",
      ],
      rubric: [
        "Có năm ca quan sát được, quyết định có điều kiện, giới hạn mẫu và người xử lý việc còn mở.",
        "Includes five observable tests, a conditional decision, sample limits and open-issue ownership.",
      ],
      lessonIds: ["requirements-08", "test-08", "project-09", "career-03"],
    },
  ],
};
