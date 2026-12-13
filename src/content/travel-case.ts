import type { InterviewScenario, ProjectCase } from "./company";

export const travelInterviews: InterviewScenario[] = [
  {
    id: "gio-khoi",
    title: [
      "Gió Khơi · Hai giờ địa phương, một kết nối",
      "Gió Khơi · Two local clocks, one connection",
    ],
    exit: {
      route: "/cases?project=gio-khoi&assignment=model",
      label: ["Về bài mô hình lịch trình", "Return to itinerary modeling"],
    },
    nodes: {
      request: {
        role: ["Lâm · Điều phối hành trình", "Lâm · Trip coordinator"],
        message: [
          "BI-21 đến Cảng Tràm lúc 14:05 theo giờ cảng. Xe cũ rời lúc 07:30 UTC. Lịch còn kịp không?",
          "BI-21 reaches Tram Harbor at 14:05 harbor time. The old shuttle leaves at 07:30 UTC. Does the connection still work?",
        ],
        choices: [
          {
            label: [
              "Đổi hai mốc về cùng múi giờ, tính khoảng đệm và so quy tắc 60 phút.",
              "Convert both to the same zone, calculate the buffer and compare the 60-minute rule.",
            ],
            consequence: [
              "Xe 07:30 UTC là 15:30 ở cảng UTC+8; nếu cùng ngày thì khoảng đệm mới là 85 phút. Tuy nhiên đó là xe chuẩn bị cho ngày 09; em phải kiểm ngày trên vé.",
              "The 07:30 UTC shuttle is 15:30 at UTC+8: an 85-minute gap if on the same date. But that is the shuttle for the 9th; check the ticket date.",
            ],
            next: "correct-date",
          },
          {
            label: [
              "Đọc 07:30 bên xe như giờ địa phương rồi kết luận xe đã đi.",
              "Read the 07:30 UTC time as local and conclude it already left.",
            ],
            consequence: [
              "Sai múi giờ nên báo trễ dù chưa kiểm đúng vé.",
              "The timezone is wrong and the ticket has not yet been checked.",
            ],
          },
        ],
      },
      "correct-date": {
        role: ["Nhi · Đại diện nhà xe", "Nhi · Shuttle operator"],
        message: [
          "BI-21 đi ngày 08. Xe đã đặt S42 là 06:30 UTC ngày 08, còn S77 dự phòng rời lúc 16:15 giờ cảng ngày 08.",
          "BI-21 travels on the 8th. Its booked S42 departs at 06:30 UTC on the 8th; backup S77 leaves at 16:15 harbor time that day.",
        ],
        choices: [
          {
            label: [
              "S42 là 14:30 cùng ngày, chỉ cách 25 phút; kiểm S77, hạn giữ chỗ và giờ báo khách sạn.",
              "S42 is 14:30 the same day with only 25 minutes; check S77, its hold deadline and the hotel update deadline.",
            ],
            consequence: [
              "S77 cách 130 phút, đến khách sạn lúc 17:50 nếu đi 95 phút. Chiều nay chỗ chỉ được giữ đến 15:00; cần khách đồng ý trước khi xác nhận.",
              "S77 gives 130 minutes and reaches the hotel at 17:50 if the ride takes 95 minutes. Its hold expires at 15:00, so obtain consent before confirmation.",
            ],
          },
          {
            label: [
              "Dùng xe ngày 09 vì khoảng đệm 85 phút là đủ.",
              "Use the shuttle on the 9th because its 85-minute gap looks sufficient.",
            ],
            consequence: [
              "Sai ngày sẽ đổi hành trình một đêm. Hệ thống cần so cả ngày và khoảng nối.",
              "The wrong date adds an unapproved night. Verify both date and connection buffer.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "gio-khoi-events",
    title: [
      "Gió Khơi · Bản tin đến sai thứ tự",
      "Gió Khơi · Supplier updates arrive out of order",
    ],
    exit: {
      route: "/cases?project=gio-khoi&assignment=rules",
      label: ["Về bảng quy tắc cập nhật", "Return to update rules"],
    },
    nodes: {
      request: {
        role: ["Phúc · Phụ trách tích hợp", "Phúc · Integration lead"],
        message: [
          "Nhà tàu gửi bản 43 báo đến 14:05, rồi bản 42 báo 13:10 tới sau. Hệ thống còn nhận lại bản 43. Nên lấy bản đến cuối cùng không?",
          "The vessel supplier sent version 43 (arrival 14:05), then version 42 (13:10) arrived later. Version 43 was also retried. Should the last delivery win?",
        ],
        choices: [
          {
            label: [
              "Đối chiếu mã dịch vụ, phiên bản và mã sự kiện.",
              "Compare service ID, revision and event ID.",
            ],
            consequence: [
              "Nhật ký G02 có đủ ba lần nhận. Bản 42 cũ hơn dù đến sau. Hai lần nhận bản 43 dùng cùng mã EVT-43.",
              "G02 contains all three deliveries. Revision 42 is older despite later receipt; both deliveries of 43 use EVT-43.",
            ],
            next: "notification",
          },
          {
            label: [
              "Ghi đè lịch theo giờ dữ liệu tới máy chủ.",
              "Replace the itinerary according to server receipt order.",
            ],
            consequence: [
              "Có lúc lịch quay lại giờ cũ và tự xóa dấu cần xử lý.",
              "The itinerary rolls back and can erase the disruption flag.",
            ],
          },
        ],
      },
      notification: {
        role: ["Vy · Chăm sóc khách", "Vy · Customer support"],
        message: [
          "Khách đã được báo nối chuyến có vấn đề, nhưng tôi không biết có cần gửi nhắc lần nữa khi EVT-43 được gửi lại không.",
          "The guest was alerted to a connection issue. Should I send another alert when EVT-43 is retried?",
        ],
        choices: [
          {
            label: [
              "Dùng lại hồ sơ xử lý và kết quả gửi cũ; nếu lần gửi chưa rõ, tra trạng thái trước khi thử lại.",
              "Reuse the incident and prior notification outcome; look up uncertain delivery before retrying.",
            ],
            consequence: [
              "Một thay đổi chỉ mở một hồ sơ và một thông báo nghiệp vụ. Kênh gửi lại vẫn giữ mã theo dõi và không coi gửi là khách đã đồng ý.",
              "One revision creates one incident and one business notice. Transport retries preserve the reference and sending does not imply guest consent.",
            ],
          },
          {
            label: [
              "Cứ tạo một thông báo mới cho mỗi bản nhận.",
              "Create a new guest notice for every delivery.",
            ],
            consequence: [
              "Khách thấy nhiều lời báo giống nhau, nhân viên không biết quyết định nào đang chờ.",
              "Guests receive duplicates and staff cannot tell which decision is still pending.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "gio-khoi-disruption",
    title: [
      "Gió Khơi · Giữ xe dự phòng nhưng khách chưa trả lời",
      "Gió Khơi · Backup shuttle held, guest has not replied",
    ],
    exit: {
      route: "/cases?project=gio-khoi&assignment=delivery",
      label: [
        "Về kế hoạch xử lý gián đoạn",
        "Return to the disruption handover",
      ],
    },
    nodes: {
      request: {
        role: ["Nhi · Đại diện nhà xe", "Nhi · Shuttle operator"],
        message: [
          "S77 được giữ đến 15:00 UTC+8. Lúc 14:58 chúng tôi đã gửi khách lựa chọn rồi, chưa có phản hồi. Khách sạn cần báo giờ tới trước 18:00.",
          "S77 is held through just before 15:00 UTC+8. We sent the option at 14:58 but have no reply. Hotel needs an arrival update before 18:00.",
        ],
        choices: [
          {
            label: [
              "Giữ trạng thái chờ khách, đặt người theo dõi và kiểm lại lúc hết hạn.",
              "Mark guest consent pending, assign ownership and check at expiry.",
            ],
            consequence: [
              "Lâm nhận theo dõi. Hồ sơ tách thời điểm gửi, phản hồi và hạn giữ.",
              "Lâm takes responsibility. The record distinguishes notice sent, guest reply and hold expiry.",
            ],
            next: "expiry",
          },
          {
            label: [
              "Thấy đã gửi thì tự xác nhận S77.",
              "Confirm S77 because a notice was sent.",
            ],
            consequence: [
              "Khách chưa đồng ý với thay đổi và chỗ có thể hết nếu thao tác xác nhận chậm.",
              "The guest has not consented and the hold may expire before confirmation.",
            ],
          },
        ],
      },
      expiry: {
        role: ["Lâm · Điều phối hành trình", "Lâm · Trip coordinator"],
        message: [
          "Khách nhắn đồng ý đúng lúc 15:00, nhà xe báo giữ đã hết. Khách vẫn cần đến trong ngày.",
          "The guest accepts at exactly 15:00, but the supplier says the hold expired. The guest still needs same-day arrival.",
        ],
        choices: [
          {
            label: [
              "Kiểm chỗ lại trước khi hứa, nếu chưa có phương án thì ghi chờ, hẹn cập nhật và báo khách sạn.",
              "Recheck availability before committing; if unresolved, keep it pending, schedule an update and inform the hotel.",
            ],
            consequence: [
              "Khách nhận trạng thái trung thực, bên khách sạn nhận cập nhật. Không có xác nhận thay thế cho tới khi đủ chỗ và có đồng ý còn áp dụng.",
              "Guest and hotel receive accurate status. Replacement remains unconfirmed until available and covered by valid consent.",
            ],
          },
          {
            label: [
              "Xác nhận theo mã giữ đã hết hạn rồi sửa sau.",
              "Confirm using the expired hold and correct it later.",
            ],
            consequence: [
              "Một xe chưa có chỗ sẽ hiện là đã đặt, làm sai thông báo ở cả hai đầu.",
              "Unavailable transport appears booked and the hotel also receives a false confirmation.",
            ],
          },
        ],
      },
    },
  },
];

export const travelCase: ProjectCase = {
  id: "gio-khoi",
  draftPrefix: "travel-gio-khoi-",
  title: ["Lập lịch chuyến đi Gió Khơi", "Gió Khơi Travel Planner"],
  scenarioIds: ["gio-khoi", "gio-khoi-events", "gio-khoi-disruption"],
  references: [
    "rfc3339",
    "github-webhooks",
    "ba-rules",
    "ba-assess-change",
    "istqb-acceptance-testing",
  ],
  sections: [
    {
      name: ["G00 · Đề bài và phạm vi", "G00 · Brief and scope"],
      text: [
        "Gió Khơi là đơn vị hư cấu ghép tàu, xe và khách sạn. Lâm duyệt phương án, Nhi xác nhận xe, Phúc giữ dấu sự kiện, Vy trao đổi khách, An nhận cập nhật ở khách sạn và Hà kiểm thử. Thử 40 hành trình có tàu và xe nối trong ngày, một khách sạn; không tự đặt phương án thay thế và không xử lý thanh toán. Mục tiêu: 0 lịch xác nhận nối chuyến dưới 60 phút trên 40 hành trình hợp lệ; ít nhất 38/40 bản tin hợp lệ xuất hiện trên sổ thử trong 3 phút sau khi hệ thống nhận, tính cả lỗi và hết thời gian chờ.",
        "Fictional operator Gió Khơi links vessels, shuttles and hotels. Lâm owns alternatives, Nhi confirms transport, Phúc owns event records, Vy supports guests, An receives hotel updates and Hà tests. Pilot 40 same-day vessel–shuttle itineraries with one hotel. Exclude automatic replacement purchases and payments. Target zero confirmed sub-60-minute connections in 40 eligible itineraries and at least 38 of 40 valid messages reflected within three minutes of receipt, including failures and timeouts.",
      ],
    },
    {
      name: [
        "G01–G04 · Vé, sự kiện và lịch liên quan",
        "G01–G04 · Tickets, events and dependencies",
      ],
      text: [
        "Ngày trong bài là tháng 11 năm 2026. Nơi xuất phát dùng UTC+7; cảng đến và khách sạn dùng UTC+8. Các mốc và hãng chỉ phục vụ mô phỏng.",
        "The case uses November 2026. Departure uses UTC+7; arrival harbor and hotel use UTC+8. Dates and suppliers are fictional.",
      ],
      records: [
        {
          id: "G01 / BI-21, S42",
          detail: [
            "Ngày 08/11 BI-21 rời lúc 10:10 UTC+7, dự kiến đến lúc 13:10 UTC+8. Xe S42 của ngày 08/11 rời 06:30 UTC. Xe 07:30 UTC trên màn tìm kiếm là của ngày 09/11.",
            "BI-21 leaves at 10:10 UTC+7 on 8 November, originally arriving 13:10 UTC+8. S42 departs at 06:30 UTC on 8 November. The 07:30 UTC search result is dated 9 November.",
          ],
        },
        {
          id: "G02 / EVT-43 và EVT-42",
          detail: [
            "Cùng mã dịch vụ BI-21. Bản 43 báo đến 14:05 UTC+8 ngày 08, nhận lúc 12:02; bản 42 báo 13:10, nhận lúc 12:04; EVT-43 gửi lại lúc 12:06. Giờ nhận đều UTC+8.",
            "For BI-21, revision 43 changes arrival to 14:05 UTC+8 on the 8th and arrives at 12:02. Revision 42 (13:10 arrival) is received at 12:04. EVT-43 is replayed at 12:06. Receipt timestamps are UTC+8.",
          ],
        },
        {
          id: "G03 / S77, HT-21",
          detail: [
            "Xe dự phòng S77 ngày 08 rời 16:15 UTC+8, dự kiến đi 95 phút, giữ chỗ đến trước 15:00 cùng ngày. Khách sạn cần cập nhật dự kiến đến trước 18:00 UTC+8.",
            "S77 departs at 16:15 UTC+8 on the 8th, with a 95-minute estimated ride and a hold valid strictly before 15:00. Hotel needs an estimated arrival update before 18:00 UTC+8.",
          ],
        },
        {
          id: "G04 / N-21",
          detail: [
            "Hồ sơ xử lý D21 giữ mã thông báo N-21. Đã gửi lựa chọn lúc 14:58 UTC+8. Khách trả lời lúc 15:00:00 UTC+8, khi giữ S77 hết hạn. Chưa có xác nhận mới của nhà xe.",
            "Incident D21 links notice N-21. The option was sent at 14:58 UTC+8. The guest accepted at 15:00:00 UTC+8 as S77's hold expired. There is no new supplier confirmation.",
          ],
        },
      ],
    },
    {
      name: [
        "G05 · Luồng hiện tại và quy tắc thử",
        "G05 · Current and proposed flow",
      ],
      text: [
        "Hiện quầy chép giờ từ tin nhắn, lấy bản tin đến sau cùng và tự đoán khách đã đồng ý nếu thấy thông báo đã gửi. Luồng thử giữ nguyên ngày, giờ và độ lệch nguồn, so các mốc theo cùng trục. Tàu và xe nối cần cùng ngày địa phương tại cảng, ít nhất 60 phút giữa đến và rời. Kiểm nhà cung cấp theo mã dịch vụ và số bản; bản cũ không ghi đè, mã lặp không mở việc mới. Nếu bản mới có dữ liệu thiếu mốc hoặc xung đột cùng số bản, giao Phúc đối soát trước khi đổi lịch. Thay xe cần giữ còn hiệu lực, khách đồng ý và nhà xe xác nhận. Tình trạng gửi, nhận phản hồi khách và giữ xe có dấu riêng.",
        "Today staff copy message times, trust the last arrival and infer consent from a sent notice. The trial retains source date, time and offset and compares on one timeline. A vessel–shuttle pair needs the same local harbor date and at least 60 minutes between arrival and departure. Use service ID and supplier revision; older revisions cannot override, and repeated event IDs cannot create new work. Missing timestamps or conflicting equal revisions go to Phúc before an itinerary update. Replacement needs an active hold, guest consent and supplier confirmation. Notice, guest response and reservation have separate states.",
      ],
    },
    {
      name: [
        "G06 · Yêu cầu đổi và bàn giao",
        "G06 · Change and handover gates",
      ],
      text: [
        "CR-29 đề nghị tự xác nhận xe dự phòng để giảm thời gian gọi. Lâm đánh giá lựa chọn khách, hạn giữ, chỗ thực tế và bàn giao khách sạn trước khi duyệt. Dừng thử nếu xác nhận nối dưới 60 phút, sửa lùi phiên bản hoặc hứa xe hết giữ. Ghi mã hành trình, mã sự kiện, dấu giờ, ai tiếp nhận và lúc gửi cập nhật. Hà chạy lại ca lỗi và Lâm duyệt mở lại sau khi đối soát.",
        "CR-29 proposes auto-confirming the backup shuttle to save time. Lâm evaluates guest choice, expiry, actual availability and hotel handover before approval. Pause for sub-60-minute confirmations, revision regression or promises after hold expiry. Record itinerary and event IDs, times, owners and next updates. Hà retests and Lâm authorizes restart after reconciliation.",
      ],
    },
  ],
  assignments: [
    {
      id: "discovery",
      title: [
        "1. Đối chiếu vé, dữ liệu nhà cung cấp và lời báo",
        "1. Reconcile tickets, supplier events and messages",
      ],
      prompt: [
        "Lập dòng thời gian G01–G04, chỉ ra hai giả định và ghi ai xác minh. Viết cách đo 38/40.",
        "Build the G01–G04 timeline, identify two assumptions and assign verification. Define the 38/40 metric.",
      ],
      solution: [
        "S42 cần đối chiếu ngày và múi giờ với Nhi; lịch gốc không nói xe ngày 09 phù hợp. G02 theo dõi bản áp dụng thay vì thứ tự nhận, Phúc xác nhận bản 43. N-21 đã gửi không chứng minh khách đồng ý trước hạn, Vy kiểm dấu phản hồi. Đếm bản tin hợp lệ được phản ánh trong 3 phút trên tổng 40 bản tin hợp lệ, vẫn giữ lượt lỗi và hết giờ.",
        "Review S42's date and zone with Nhi; the 9 November shuttle is not established as valid. Phúc verifies that revision 43 is authoritative regardless of receipt order. N-21 being sent does not establish timely consent; Vy checks reply timestamps. Count valid updates reflected within three minutes out of 40, retaining failures and timeouts.",
      ],
      rubric: [
        "Dẫn mã vé, bản sự kiện, dấu nhận và hai người chịu trách nhiệm.",
        "Includes ticket and event IDs, receipt evidence and owners.",
      ],
      lessonIds: ["elicitation-05", "thinking-05"],
    },
    {
      id: "model",
      title: [
        "2. Mô hình hóa vé nối và phụ thuộc",
        "2. Model connected tickets and dependencies",
      ],
      prompt: [
        "Vẽ quan hệ hành trình–chặng–vé và các trạng thái Đã đặt, Có rủi ro, Chờ khách, Đã đổi. Tính khoảng nối trước/sau G02 và thời điểm S77 tới.",
        "Model itinerary, segment and ticket and states Booked, At risk, Awaiting guest and Rebooked. Compute buffers before and after G02 and S77's estimated arrival.",
      ],
      solution: [
        "S42 06:30 UTC là 14:30 UTC+8 ngày 08. Khoảng nối giảm từ 80 xuống 25 phút khi giờ đến đổi 13:10→14:05. S77 cho 130 phút và tới dự kiến 17:50. Trạng thái Có rủi ro khi xuống dưới 60, sang Chờ khách khi có lựa chọn còn giữ; chỉ Đã đổi khi khách đồng ý và nhà xe xác nhận. Đồng hồ hết giữ và hạn báo khách sạn là hai phụ thuộc khác nhau.",
        "S42 at 06:30 UTC is 14:30 UTC+8 on the 8th. The buffer falls from 80 to 25 minutes after arrival changes from 13:10 to 14:05. S77 gives 130 minutes and estimated arrival 17:50. Go At risk below 60, then Awaiting guest when a valid alternative is held, and Rebooked only once consent and supplier confirmation exist. Hold expiry and hotel update limit are separate dependencies.",
      ],
      rubric: [
        "Có quy đổi đúng, ngày, trạng thái và điều kiện chuyển.",
        "Includes correct conversion, date, states and transition guards.",
      ],
      lessonIds: ["system-08", "system-10", "requirements-09"],
    },
    {
      id: "rules",
      title: [
        "3. Lập bảng quyết định bản tin và mốc giữ",
        "3. Write event and hold decision rules",
      ],
      prompt: [
        "Viết ca minh họa cho bản mới, bản cũ, mã lặp, cùng bản khác nội dung và khách đồng ý đúng hạn hết giữ. Ghi đầu ra bên lịch và thông báo.",
        "Write cases for newer and older revisions, replay, conflicting same revision and consent at expiry. Specify itinerary and notice outputs.",
      ],
      solution: [
        "EVT-43 tạo một việc D21 và một thông báo có mã; bản 42 đến sau ghi nhận nhưng không sửa lịch; lặp EVT-43 trả kết quả cũ; cùng bản khác nội dung chuyển Phúc xem xét. Lúc 15:00:00 hết giữ S77, không chốt; kiểm lại chỗ và hẹn khách, gửi khách sạn trạng thái chưa xác nhận. So 59:59 và 60:00 để kiểm biên nối.",
        "EVT-43 opens one D21 and one identified notice; late revision 42 is recorded without changing the itinerary; replay returns the previous result; conflicting content for the same revision goes to Phúc. At exactly 15:00:00 S77 is expired: do not confirm; recheck capacity, schedule a guest update and tell the hotel the status is unresolved. Check a 59:59 versus 60:00 connection.",
      ],
      rubric: [
        "Có kết quả bên lịch, phía khách và dấu lưu, kể cả sự kiện không làm đổi lịch.",
        "Includes itinerary, guest-facing and retained evidence even for events that do not change the itinerary.",
      ],
      lessonIds: ["doc-04", "tech-15", "test-04"],
    },
    {
      id: "delivery",
      title: [
        "4. Nghiệm thu và bàn giao ca đổi lịch",
        "4. Test and hand over a disruption",
      ],
      prompt: [
        "Viết ca cho nhầm ngày, sát ngưỡng nối, bản cũ đến trễ, lặp, chỗ hết giữ và thông báo lỗi. Đợt thử giả định có 0/40 xác nhận sai, 37/40 bản tin vào sổ trong 3 phút và một hồ sơ hỗ trợ chưa xong. Nêu quyết định về CR-29 và điều kiện mở tiếp.",
        "Test wrong dates, connection boundary, late old revision, replay, expired hold and notification failure. A fictional pilot shows 0/40 false confirmations, 37/40 updates reflected within three minutes and one open support incident. Decide on CR-29 and restart conditions.",
      ],
      solution: [
        "Chỉ số tốc độ chưa đạt 38/40 dù mẫu không có xác nhận sai. Phúc rà ba bản tin trễ, Vy sở hữu hồ sơ chưa xong và báo mốc cập nhật, Hà chạy lại ca trễ và lặp. Chạy thêm phạm vi cũ sau khi đủ bằng chứng và Lâm duyệt. Hoãn CR-29 vì còn cần điều kiện chỗ còn, quyền quyết và xác nhận khách. Bàn giao gồm sơ đồ, bảng quyết định, ca kiểm, nhật ký và người nhận hồ sơ.",
        "The speed target fails at 37/40 even with zero sampled false confirmations. Phúc checks the three late updates, Vy owns the open incident and sets an update time, and Hà retests delays and replays. Repeat existing scope after review and Lâm approval. Defer CR-29 until availability, authority and guest consent are resolved. Handover includes models, rules, cases, logs and support ownership.",
      ],
      rubric: [
        "Có sáu ca quan sát được, mẫu số đúng, ngưỡng, quyết định và đầu mối bàn giao.",
        "Six observable cases, correct denominators, thresholds, decision and ownership.",
      ],
      lessonIds: ["requirements-08", "test-08", "project-09", "career-03"],
    },
  ],
};
