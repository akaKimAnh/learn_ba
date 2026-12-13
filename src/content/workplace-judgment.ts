import type { InterviewScenario } from "./company";

export const workplaceJudgment: InterviewScenario[] = [
  {
    id: "work-keyboard-blocker",
    group: "quality",
    title: [
      "Hiên Gió · Không đến được nút gửi bằng bàn phím",
      "Hiên Gió · Keyboard users cannot reach Submit",
    ],
    references: ["wcag-keyboard", "wcag-overview"],
    exit: {
      route: "/classroom/ux-08?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Thảo · Kiểm thử", "Thảo · QA"],
        message: [
          "Dùng chuột thì gửi được, nhưng khi nhấn Tab không tới nút Gửi. Nhóm định mở trước cho 30 người.",
          "Mouse submission works, but Tab never reaches Submit. The team plans a 30-person pilot.",
        ],
        choices: [
          {
            label: [
              "Ghi ca chỉ dùng bàn phím, mức ảnh hưởng và bằng chứng bước bị chặn.",
              "Record the keyboard-only path, impact and blocking step.",
            ],
            consequence: [
              "Chủ sản phẩm thấy người dùng không thể hoàn tất tác vụ chính. Kỹ sư xin lại các bước.",
              "The product owner sees a blocked primary task. Engineering asks for the reproduction steps.",
            ],
            next: "follow",
          },
          {
            label: [
              "Đếm lượt gửi bằng chuột để chứng minh màn hình đạt.",
              "Count mouse submissions to prove the screen passes.",
            ],
            consequence: [
              "Số lượt bằng chuột không kiểm được đường dùng bàn phím.",
              "Mouse volume does not exercise the keyboard path.",
            ],
          },
        ],
      },
      follow: {
        role: ["Quý · Kỹ sư", "Quý · Developer"],
        message: [
          "Tôi đã đưa nút vào thứ tự Tab. Cần kiểm gì trước khi nói đã sửa?",
          "I added the button to the Tab order. What should be checked before calling it fixed?",
        ],
        choices: [
          {
            label: [
              "Dùng bàn phím từ đầu, kiểm tiêu điểm, thực hiện gửi và kiểm kết quả.",
              "Start from page entry, check focus, activate Submit and verify the outcome.",
            ],
            consequence: [
              "Nút được kiểm trong cả luồng. Nếu còn chặn thao tác chính, đưa lại cho người quyết mở thử.",
              "The whole flow is tested. Any remaining blocker goes back to the pilot decision owner.",
            ],
          },
          {
            label: [
              "Kiểm một lần xem có viền quanh nút rồi đóng lỗi.",
              "Check for a focus outline once, then close the defect.",
            ],
            consequence: [
              "Có viền chưa chứng minh nút kích hoạt được hoặc gửi xong.",
              "An outline does not establish activation or a successful submission.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "work-log-clock",
    group: "handoff",
    title: [
      "Làng Gốm · Hai nhật ký khác giờ, cùng một phiếu",
      "Làng Gốm · One ticket, two log clocks",
    ],
    references: ["rfc3339", "owasp-log"],
    exit: {
      route: "/classroom/tech-16?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Lâm · Vận hành", "Lâm · Operations"],
        message: [
          "Phiếu G72 ghi 01:15Z trong nhật ký cổng, nhưng máy kho ghi 08:15 ngày đó theo UTC+7. Có phải có hai lần duyệt?",
          "G72 shows 01:15Z at the gateway and 08:15 on the same date in UTC+7 at the warehouse. Were there two approvals?",
        ],
        choices: [
          {
            label: [
              "Quy về cùng trục giờ rồi đối chiếu mã sự kiện, tác nhân và kết quả.",
              "Normalize timestamps, then compare event reference, actor and outcome.",
            ],
            consequence: [
              "Hai giờ có thể là cùng một mốc. Sổ chưa ghi rõ mã ở máy kho, nên cần tra trước khi kết luận.",
              "The timestamps may represent one instant. Warehouse lacks a clear event ID, so confirm before concluding.",
            ],
            next: "follow",
          },
          {
            label: [
              "Coi thời gian khác chữ là hai lần duyệt.",
              "Count two approvals because the displayed times differ.",
            ],
            consequence: [
              "Định dạng thời gian có thể khác mà nghiệp vụ vẫn chỉ có một lần.",
              "Different timestamp formats can describe the same action.",
            ],
          },
        ],
      },
      follow: {
        role: ["Loan · Đối soát", "Loan · Reconciliation"],
        message: [
          "Tôi cần gửi mẫu cho ca sau. Họ chưa có quyền xem toàn bộ sổ bên kho.",
          "I need to send an example to the next shift, which cannot view the full warehouse log.",
        ],
        choices: [
          {
            label: [
              "Giữ mã giả, mốc giờ kèm độ lệch và kết quả; giao việc tra nguồn cho người đủ quyền.",
              "Share synthetic identifiers, explicit offsets and outcomes; assign source verification to authorized staff.",
            ],
            consequence: [
              "Ca sau tiếp tục điều tra được mà không chia sẻ dữ liệu dư.",
              "The next shift can continue without unnecessary data exposure.",
            ],
          },
          {
            label: [
              "Xuất tất cả trường của sổ để người khác tự tìm.",
              "Export every log field so someone else can search.",
            ],
            consequence: [
              "Tệp có thể chứa thông tin không cần thiết và phân công vẫn chưa rõ.",
              "The export can expose unnecessary data and leaves verification ownership unclear.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "work-pilot-baseline",
    group: "discovery",
    title: [
      "Đồi Mít · Chỉ số đẹp vì hai mẫu khác nhau",
      "Đồi Mít · A better metric from incomparable samples",
    ],
    references: ["ba-observation", "govuk-service-success"],
    exit: {
      route: "/classroom/thinking-09?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Nhi · Sản phẩm", "Nhi · Product lead"],
        message: [
          "Trước thử, 18/60 đơn cuối tuần gọi hỗ trợ. Trong thử, 3/30 đơn sáng thứ Ba gọi. Có thể báo giảm 20 điểm phần trăm không?",
          "Before the trial, 18 of 60 weekend orders called support. During the trial, 3 of 30 Tuesday morning orders did. Can we claim a 20-point improvement?",
        ],
        choices: [
          {
            label: [
              "Tính hai tỷ lệ mô tả, ghi mẫu khác khung giờ và tìm dữ liệu so được.",
              "Calculate both descriptive rates, note the different windows and seek a comparable sample.",
            ],
            consequence: [
              "30% và 10% là số mô tả đúng. Chênh lệch chưa đủ để gán cho bản thử.",
              "Thirty and ten percent are valid descriptions. Their difference cannot yet be attributed to the trial.",
            ],
            next: "follow",
          },
          {
            label: [
              "Công bố giảm 20 điểm phần trăm do bản thử.",
              "Publish a 20-point improvement caused by the trial.",
            ],
            consequence: [
              "Đổi khung giờ có thể giải thích kết quả. Kết luận về tác động chưa đủ căn cứ.",
              "Time-window differences may explain the result. The causal claim lacks evidence.",
            ],
          },
        ],
      },
      follow: {
        role: ["Nhung · Phụ trách dữ liệu", "Nhung · Analytics"],
        message: [
          "Cuối tuần tới có lễ hội, không giống tuần gốc. Làm sao theo dõi mà vẫn kịp họp?",
          "The next weekend has a festival unlike the baseline. How can we report in time for the review?",
        ],
        choices: [
          {
            label: [
              "Báo kết quả sơ bộ cùng giới hạn, lập phép đo các ca tương đương sau lễ.",
              "Report preliminary results with limitations and schedule matched shifts after the festival.",
            ],
            consequence: [
              "Cuộc họp có số thật, chưa được dùng như số chứng minh tác động.",
              "The review has factual numbers without treating them as impact proof.",
            ],
          },
          {
            label: [
              "Loại toàn bộ đơn gọi hỗ trợ trong ngày lễ.",
              "Exclude only festival orders that called support.",
            ],
            consequence: [
              "Loại có chọn theo kết quả sẽ làm lệch tỷ lệ.",
              "Outcome-based exclusion biases the rate.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "work-missing-metric",
    group: "quality",
    title: [
      "Bếp Lá · Sau phát hành, hồ sơ lỗi biến mất khỏi báo cáo",
      "Bếp Lá · Failed cases disappear from the release report",
    ],
    references: ["govuk-service-success", "istqb-test-traceability"],
    exit: {
      route: "/classroom/test-10?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Trúc · Phân tích vận hành", "Trúc · Operations analyst"],
        message: [
          "Báo cáo ghi 98/100 ca xong. Sổ đầu vào lại có 110 yêu cầu, trong đó mười ca thiếu dòng kết quả.",
          "The report shows 98/100 completed cases. Intake recorded 110 requests, including ten with no outcome row.",
        ],
        choices: [
          {
            label: [
              "Giữ 110 yêu cầu trong đối soát và ghi rõ mười ca chưa biết kết quả.",
              "Reconcile all 110 requests and tag the ten unknown results.",
            ],
            consequence: [
              "Không thể nói 98% cho toàn bộ đầu vào. Bạn cần người tìm mười dấu còn thiếu.",
              "The 98% figure does not describe all intake. The missing outcomes need an owner.",
            ],
            next: "follow",
          },
          {
            label: [
              "Bỏ mười ca vì truy vấn không có kết quả.",
              "Exclude the ten because the query found no result.",
            ],
            consequence: [
              "Báo cáo mất dấu nhóm có khả năng gặp lỗi.",
              "The report drops the population most likely to expose a problem.",
            ],
          },
        ],
      },
      follow: {
        role: ["Quý · Quản lý trực", "Quý · Duty manager"],
        message: [
          "Báo cáo họp còn một giờ; trong mười ca chưa rõ thì đội mới tra được ba.",
          "The meeting is in one hour, and we have investigated only three of the ten.",
        ],
        choices: [
          {
            label: [
              "Nêu mẫu số, số kết quả đã biết và phần còn chờ. Thêm người và hạn đối soát.",
              "Report the denominator, known outcomes and unresolved cases, with ownership and deadline.",
            ],
            consequence: [
              "Người nhận có thể quyết định có mở rộng hay chưa dựa đúng mức chắc chắn.",
              "Decision makers can judge expansion with an honest confidence level.",
            ],
          },
          {
            label: [
              "Ghi cả mười ca là thành công cho đủ số.",
              "Mark all ten unknown cases successful.",
            ],
            consequence: [
              "Tạo dữ liệu giả và có thể dẫn đến mở rộng khi chưa sẵn sàng.",
              "This invents evidence and could lead to premature expansion.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "work-rollout-gate",
    group: "change",
    title: [
      "Nắng Sớm · Bản mới ghi nhầm đơn đã hủy",
      "Nắng Sớm · Pilot changes a canceled order",
    ],
    references: ["azure-safe-deployments", "ba-assess-change"],
    exit: {
      route: "/classroom/project-09?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Mai · Điều phối phát hành", "Mai · Release coordinator"],
        message: [
          "Ca thứ hai có một đơn đã hủy bị chuyển lại đang xử lý. Tiêu chí dừng ghi chỉ cần một ca như vậy.",
          "Shift two changed a canceled order back to Processing. One such case meets the stop gate.",
        ],
        choices: [
          {
            label: [
              "Dừng phạm vi thử, giữ mã đơn và phiên bản, chuyển người trực xử lý.",
              "Pause the pilot and retain the order, version and duty owner.",
            ],
            consequence: [
              "Nhóm ngừng ảnh hưởng mới, có dữ liệu để xác định các đơn liên quan.",
              "Further exposure is stopped and the team can locate affected orders.",
            ],
            next: "follow",
          },
          {
            label: [
              "Đợi đủ mười ca rồi mới báo để rõ tỷ lệ.",
              "Wait for ten cases to estimate a rate before reporting.",
            ],
            consequence: [
              "Vi phạm điều kiện dừng đã chốt và kéo dài ảnh hưởng.",
              "This violates the agreed gate and prolongs exposure.",
            ],
          },
        ],
      },
      follow: {
        role: ["Vi · Kỹ sư", "Vi · Engineer"],
        message: [
          "Mã sửa đã đi vào môi trường thử. Quầy hỏi bật lại được chưa.",
          "The fix is in the test environment. The desk asks whether we can resume.",
        ],
        choices: [
          {
            label: [
              "Kiểm lại ca lỗi, đối soát đơn bị ảnh hưởng, xin đúng người duyệt trước khi mở lại.",
              "Rerun the failure, reconcile affected orders and obtain restart approval.",
            ],
            consequence: [
              "Mốc sửa, kết quả kiểm và quyết định mở đều tra được.",
              "Fix, retest and restart are traceable.",
            ],
          },
          {
            label: [
              "Bật lại vì đã có bản sửa, để phát hiện lỗi trong ca tiếp theo.",
              "Resume because a fix exists and detect failures on the next shift.",
            ],
            consequence: [
              "Có mã sửa chưa xác nhận hành vi hay xử lý được đơn cũ.",
              "A fix identifier does not establish behavior or resolve existing records.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "work-restore-owner",
    group: "handoff",
    title: [
      "Hạt Nắng · Hai đội cùng nhận một sự cố",
      "Hạt Nắng · Two teams own the same incident",
    ],
    references: ["govuk-orange-book", "azure-safe-deployments"],
    exit: {
      route: "/classroom/advanced-04?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Trâm · Hỗ trợ", "Trâm · Support"],
        message: [
          "Nhóm quầy và kho đều trả lời khách về lỗi mã đặt. Mỗi bên hẹn thời gian khác nhau.",
          "Counter and warehouse both contact guests about a booking-code incident, with different deadlines.",
        ],
        choices: [
          {
            label: [
              "Chốt một đầu mối báo khách, đặt giờ cập nhật và ghi việc của từng đội.",
              "Name one customer-contact owner, next update time and each team's work.",
            ],
            consequence: [
              "Thông báo thống nhất; nhóm kỹ thuật vẫn giữ phần điều tra riêng.",
              "Customer messaging aligns and engineering retains investigation ownership.",
            ],
            next: "follow",
          },
          {
            label: [
              "Yêu cầu cả hai gửi thêm bản tin để khách thấy hai bên đang xử lý.",
              "Ask both teams to send another update so the guest sees progress.",
            ],
            consequence: [
              "Khách nhận thêm thông tin mâu thuẫn và trách nhiệm chưa rõ.",
              "More messages can conflict while responsibility is unresolved.",
            ],
          },
        ],
      },
      follow: {
        role: ["Thư · Trực kỹ thuật", "Thư · Technical on-call"],
        message: [
          "Chưa có giờ sửa xong. Tôi có nên hứa 15 phút để đỡ lo?",
          "We have no repair estimate. Should I promise fifteen minutes to reassure people?",
        ],
        choices: [
          {
            label: [
              "Hẹn giờ cập nhật, nói trạng thái đã biết và nêu điều vẫn đang kiểm.",
              "Commit to an update time, state verified status and describe open checks.",
            ],
            consequence: [
              "Khách biết khi nào nghe tiếp, nhóm giữ lời hứa mà họ kiểm soát được.",
              "Guests know when to hear next, and the team keeps a controllable commitment.",
            ],
          },
          {
            label: [
              "Nói đã xác định nguyên nhân dù mới có giả thuyết.",
              "Say the cause is confirmed even though it is a hypothesis.",
            ],
            consequence: [
              "Ca sau có thể chốt nhầm hoặc phải rút lời báo.",
              "The next shift may close incorrectly or retract the update.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "work-accommodation-tradeoff",
    group: "stakeholders",
    title: [
      "Vườn Cam · Giãn giờ nhận mà giữ được ca phục vụ",
      "Vườn Cam · Longer pickup without losing service coverage",
    ],
    references: ["ba-stakeholder-map", "ba-workshops"],
    exit: {
      route: "/classroom/advanced-02?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Quang · Đại diện người dùng", "Quang · User representative"],
        message: [
          "Khách đi xe buýt cần nhận sau 18:00. Nhóm phục vụ chỉ đủ người đến 18:00.",
          "Bus riders need pickup after 18:00, but the service team is staffed only until 18:00.",
        ],
        choices: [
          {
            label: [
              "Tách nhu cầu đến muộn khỏi cách tổ chức. Hỏi hai bên về lượng khách và giờ có thể thử.",
              "Separate the late-pickup need from staffing design and ask both sides about demand and feasible hours.",
            ],
            consequence: [
              "Có thể thử một tối hoặc nhận theo điểm hẹn đã có người trực.",
              "A one-evening trial or an already staffed location may work.",
            ],
            next: "follow",
          },
          {
            label: [
              "Chọn thêm một giờ mỗi ngày vì phía khách đông hơn.",
              "Add an hour every day because the guest group is larger.",
            ],
            consequence: [
              "Chưa đánh giá sức chứa và tạo lời hứa không có người phục vụ.",
              "Capacity is unverified and the service promise may be unsupported.",
            ],
          },
        ],
      },
      follow: {
        role: ["Sơn · Vận hành", "Sơn · Operations"],
        message: [
          "Tôi có thể trực tối thứ Tư, nhưng thứ Sáu là lúc đông nhất.",
          "Wednesday has staffing, but Friday has the highest demand.",
        ],
        choices: [
          {
            label: [
              "Thử thứ Tư, báo giới hạn khi suy rộng và thu thêm nhu cầu thứ Sáu trước khi cam kết.",
              "Pilot Wednesday, state limits on generalization and gather Friday demand before committing.",
            ],
            consequence: [
              "Có lựa chọn khả thi và giữ câu hỏi về ngày đông.",
              "The trial is feasible and peak-day uncertainty stays visible.",
            ],
          },
          {
            label: [
              "Công bố thứ Sáu cũng đáp ứng nếu thứ Tư thuận lợi.",
              "Report that Friday will work if Wednesday succeeds.",
            ],
            consequence: [
              "Hai ngày khác tải và cách bố trí người trực.",
              "Demand and staffing differ across days.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "work-legacy-report",
    group: "change",
    title: [
      "Nâu Sáp · Tắt báo cáo cũ còn người dùng",
      "Nâu Sáp · Retiring a report that still has users",
    ],
    references: ["ba-assess-change", "ba-trace-requirements"],
    exit: {
      route: "/classroom/advanced-06?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Hân · Phụ trách dữ liệu", "Hân · Data lead"],
        message: [
          "Báo cáo cũ ít được mở, nhưng có một tệp tự tải mỗi thứ Hai. Tôi muốn tắt để giảm phí.",
          "The legacy report is rarely viewed, but a file downloads every Monday. I want to retire it to save costs.",
        ],
        choices: [
          {
            label: [
              "Tìm hệ nhận tệp, lịch tải và mục đích trước khi hẹn ngày tắt.",
              "Identify the receiving system, schedule and business use before setting retirement.",
            ],
            consequence: [
              "Tệp dùng để đối chiếu giá cuối tuần và không hiện trong số người xem.",
              "The download reconciles weekend prices and is absent from viewer counts.",
            ],
            next: "follow",
          },
          {
            label: [
              "Tắt theo thống kê người mở trang.",
              "Retire based on interactive view counts.",
            ],
            consequence: [
              "Một phụ thuộc tự động sẽ mất đầu vào mà không báo trước.",
              "An automated consumer loses its source without notice.",
            ],
          },
        ],
      },
      follow: {
        role: ["Bảo · Tài chính", "Bảo · Finance"],
        message: [
          "Bản thay có giá chưa làm tròn, tệp cũ làm tròn ra đồng.",
          "The replacement carries unrounded prices; the old feed rounded to whole VND.",
        ],
        choices: [
          {
            label: [
              "So hai lịch đối chiếu, chốt quy tắc làm tròn và chạy song song có hạn.",
              "Compare the reconciliation schedules, agree rounding behavior and run both for a limited period.",
            ],
            consequence: [
              "Có ca kiểm, chủ quyết định và ngày tắt nếu kết quả khớp.",
              "Test evidence, authority and a conditional retirement date are documented.",
            ],
          },
          {
            label: [
              "Đổi sang tệp mới vì các cột có cùng tên.",
              "Switch because column names are identical.",
            ],
            consequence: [
              "Cùng tên chưa đảm bảo cùng đơn vị và quy tắc.",
              "Matching names do not establish matching units or rules.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "work-read-aloud",
    group: "quality",
    title: [
      "Thềm Sen · Dòng báo lỗi không đến với người đọc màn hình",
      "Thềm Sen · Screen-reader users miss the error",
    ],
    references: ["wcag-status-messages", "wcag-overview"],
    exit: {
      route: "/classroom/ux-08?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Nhã · Thiết kế", "Nhã · Designer"],
        message: [
          "Sau khi gửi form lỗi, chữ đỏ xuất hiện ở cuối. Người dùng trình đọc màn hình vẫn nghĩ đang gửi.",
          "After submission fails, red text appears at the bottom. A screen-reader user still thinks the request is sending.",
        ],
        choices: [
          {
            label: [
              "Ghi kỳ vọng về thông báo có thể được nhận khi xuất hiện, rồi thử từ bước gửi bằng trình đọc màn hình.",
              "Specify an announcement when the status appears and test from submission with a screen reader.",
            ],
            consequence: [
              "Bản sửa cần phản hồi rõ trạng thái và cách xử lý. Màu có thể giữ làm dấu phụ.",
              "The fix needs clear status and recovery. Color can remain a secondary cue.",
            ],
            next: "follow",
          },
          {
            label: [
              "Tăng sắc đỏ và phông to hơn.",
              "Make the message larger and redder.",
            ],
            consequence: [
              "Thay đổi thị giác không tạo thông báo cho người đang nghe.",
              "Visual changes do not make a status audible.",
            ],
          },
        ],
      },
      follow: {
        role: ["Dũng · Tester", "Dũng · QA"],
        message: [
          "Bản sửa đọc được dòng lỗi, nhưng đọc hai lần khi dữ liệu mất mạng.",
          "The fix announces the error twice in the network-loss case.",
        ],
        choices: [
          {
            label: [
              "Kiểm chuỗi gửi, lỗi và gửi lại; ghi trình đọc, môi trường và hành vi quan sát.",
              "Check send, error and retry, naming the screen reader, environment and observed behavior.",
            ],
            consequence: [
              "Lỗi đọc lặp được tách khỏi lỗi ban đầu và có ca cụ thể để sửa.",
              "The duplicate announcement has a reproducible case separate from missing feedback.",
            ],
          },
          {
            label: [
              "Bỏ ca mất mạng vì yêu cầu chỉ nói chữ phải đọc được.",
              "Discard the outage case because the message is audible.",
            ],
            consequence: [
              "Nhóm bỏ qua trải nghiệm thực tế của luồng lỗi và thử lại.",
              "The failure-and-retry experience remains unexamined.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "work-authority-label",
    group: "handoff",
    title: [
      "Gỗ Nhẹ · Cột có trạng thái cùng tên nhưng khác nghĩa",
      "Gỗ Nhẹ · Two states share a name but mean different things",
    ],
    references: ["govuk-data-ownership", "ba-document-analysis"],
    exit: {
      route: "/classroom/advanced-07?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Thảo · Vận hành", "Thảo · Operations"],
        message: [
          "Cả kho và giao nhận có Đã đóng. Kho dùng khi đóng hộp, giao nhận dùng khi giao xong. Báo cáo chung nên lấy cái nào?",
          "Warehouse and delivery use Closed. Warehouse closes on packing, delivery after drop-off. Which should the shared report use?",
        ],
        choices: [
          {
            label: [
              "Chốt chỉ số đang đo gì, đặt tên hai mốc đầy đủ và ghi nguồn cho từng mốc.",
              "Define the measure, name both milestones explicitly and record their authorities.",
            ],
            consequence: [
              "Báo cáo giao xong lấy nguồn giao nhận; báo cáo đóng gói giữ mốc kho.",
              "Delivery completion comes from delivery, while packing metrics use warehouse evidence.",
            ],
            next: "follow",
          },
          {
            label: [
              "Nối hai cột và dùng Đã đóng đến trước.",
              "Merge both fields and use the first Closed.",
            ],
            consequence: [
              "Báo cáo có thể coi đóng hộp là giao xong.",
              "The report may treat packing as delivered.",
            ],
          },
        ],
      },
      follow: {
        role: ["Hưng · Tích hợp", "Hưng · Integration"],
        message: [
          "Nếu báo cáo không nhận mốc giao vì mất mạng nhưng đã nhận mốc đóng hộp thì xuất gì?",
          "If connectivity drops the delivery event but packing is present, what should the report show?",
        ],
        choices: [
          {
            label: [
              "Ghi đã đóng gói, chưa có dấu giao và chỉ định người đối soát.",
              "Show packed, delivery unverified and an accountable reconciliation step.",
            ],
            consequence: [
              "Người xem biết điều đã biết, không suy từ trạng thái khác.",
              "Readers see verified state without inference from different evidence.",
            ],
          },
          {
            label: [
              "Xuất Đã giao vì có một nguồn nói Đã đóng.",
              "Show Delivered because one source said Closed.",
            ],
            consequence: [
              "Một nhãn không thay thế được chứng từ giao.",
              "A label does not substitute for delivery evidence.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "work-sponsor-acceptance",
    group: "stakeholders",
    title: [
      "Cửa Mây · Yêu cầu ký nghiệm thu khi còn lỗi chính",
      "Cửa Mây · Pressure to sign with a blocker",
    ],
    references: ["istqb-acceptance-testing", "ba-stakeholders"],
    exit: {
      route: "/classroom/test-09?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Linh · Người bảo trợ", "Linh · Sponsor"],
        message: [
          "Ngày ra mắt đã đăng. Lỗi vừa phát hiện chặn khách sửa địa chỉ trước khi giao. QA đề nghị dừng. Tôi ký đạt với điều kiện được không?",
          "Launch is announced. A new defect blocks address correction before dispatch. QA requests a pause. Can I sign a conditional pass?",
        ],
        choices: [
          {
            label: [
              "Trình mức ảnh hưởng, tiêu chí dừng và phương án có thể kiểm trước khi người có quyền quyết.",
              "Present impact, agreed gates and testable options to the authorized decision maker.",
            ],
            consequence: [
              "Hồ sơ tách ký nghiệm thu khỏi quyết định thử phạm vi nhỏ khác.",
              "The record separates acceptance from a different limited rollout decision.",
            ],
            next: "follow",
          },
          {
            label: [
              "Ghi đạt trước, đưa lỗi vào danh sách làm sau.",
              "Sign off now and defer the blocker.",
            ],
            consequence: [
              "Trạng thái đạt che mất việc tiêu chí trọng yếu chưa đạt.",
              "A pass obscures a failed critical criterion.",
            ],
          },
        ],
      },
      follow: {
        role: ["Phúc · Hỗ trợ", "Phúc · Support"],
        message: [
          "Có thể thử nhóm nhận tại quầy, không cần đổi địa chỉ, nhưng chưa ai xác nhận nhóm này.",
          "A pickup-only pilot could avoid address edits, but nobody has confirmed that segment.",
        ],
        choices: [
          {
            label: [
              "Xác minh giới hạn, chọn ca kiểm theo phạm vi và xin duyệt phương án riêng.",
              "Verify segment boundaries, test the narrowed scope and request separate approval.",
            ],
            consequence: [
              "Thử giới hạn có điều kiện, trong khi tiêu chí giao tận nơi vẫn chưa đạt.",
              "A bounded trial can proceed under conditions while home-delivery criteria remain open.",
            ],
          },
          {
            label: [
              "Nghĩ khách nhận quầy tự lọc nên mở chung.",
              "Assume pickup users self-select and launch broadly.",
            ],
            consequence: [
              "Không có cơ chế bảo đảm nhóm có lỗi được loại khỏi đợt thử.",
              "Nothing ensures the failing population is excluded.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "work-evaluation-baseline",
    group: "discovery",
    title: [
      "Bến Sách · Mục tiêu giảm việc bị đẩy sang kênh khác",
      "Bến Sách · Work simply moves to another channel",
    ],
    references: ["govuk-service-success", "ba-observation"],
    exit: {
      route: "/classroom/advanced-08?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Hà · Quản lý cửa hàng", "Hà · Store manager"],
        message: [
          "Cuộc gọi giảm 40% sau khi mở chat. Tôi muốn đóng kênh điện thoại sớm.",
          "Calls fell by forty percent after chat opened. I want to shut down phone support early.",
        ],
        choices: [
          {
            label: [
              "Kiểm tổng lượt, ca lặp, thời gian giải quyết và nhóm chỉ gọi được điện thoại.",
              "Compare total contacts, repeats, resolution time and phone-dependent users.",
            ],
            consequence: [
              "Nhóm thấy chat tăng, nhiều ca vẫn phải gọi lại để xác nhận.",
              "Chat grew and many contacts still require a phone confirmation.",
            ],
            next: "follow",
          },
          {
            label: [
              "Coi số cuộc gọi giảm là số công việc giảm.",
              "Treat fewer calls as less total work.",
            ],
            consequence: [
              "Nhu cầu hỗ trợ có thể chuyển kênh mà chưa giảm thời gian hoặc nhu cầu.",
              "Demand may shift channels without reducing work.",
            ],
          },
        ],
      },
      follow: {
        role: ["Bình · Chăm sóc khách", "Bình · Support"],
        message: [
          "Một số khách không có mạng ổn định. Có số lượt chat thì đủ để quyết định chưa?",
          "Some customers lack reliable internet. Is chat volume enough for a decision?",
        ],
        choices: [
          {
            label: [
              "Thêm ca khách khó vào chat, đo theo nhóm và giữ phương án hỗ trợ trong thử.",
              "Include customers unable to use chat, measure by segment and retain support during the trial.",
            ],
            consequence: [
              "Kết quả phản ánh cả hiệu quả và khả năng tiếp cận của các nhóm.",
              "Results cover both effectiveness and access across groups.",
            ],
          },
          {
            label: [
              "Bỏ nhóm đó vì không thuộc mẫu chat.",
              "Ignore them because they are outside the chat sample.",
            ],
            consequence: [
              "Báo cáo không phản ánh khách mất kênh nếu điện thoại đóng.",
              "The report misses users who lose access if phone support closes.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "work-minimal-audit",
    group: "handoff",
    title: [
      "Hiên Trà · Nhà cung cấp xin cả sổ làm việc",
      "Hiên Trà · Supplier asks for a full activity export",
    ],
    references: ["owasp-log", "ba-trace-requirements"],
    exit: {
      route: "/classroom/tech-16?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Minh · Tích hợp", "Minh · Integration"],
        message: [
          "Đối tác cần phân tích một lỗi xếp hàng. Họ xin cả sổ hoạt động tuần này, gồm ghi chú của nhân viên.",
          "A partner investigating one queue defect asks for the full weekly activity log, including staff notes.",
        ],
        choices: [
          {
            label: [
              "Hỏi họ cần kiểm điều gì, trích dòng theo mã và dùng dữ liệu đã làm sạch.",
              "Ask what must be verified, filter by reference and sanitize the extract.",
            ],
            consequence: [
              "Đối tác cần bốn mốc và một mã lần gửi để kiểm, còn ghi chú không cần.",
              "The partner needs four timestamps and one request reference, not staff notes.",
            ],
            next: "follow",
          },
          {
            label: [
              "Gửi đủ sổ vì đã ký hợp đồng hỗ trợ.",
              "Send the full export because a support contract exists.",
            ],
            consequence: [
              "Phạm vi chia sẻ và quyền truy cập cho bộ dữ liệu đó chưa được xác nhận.",
              "Sharing scope and authorization for that dataset remain unverified.",
            ],
          },
        ],
      },
      follow: {
        role: ["Nhi · Kiểm soát dữ liệu", "Nhi · Data steward"],
        message: [
          "Tệp giả đã tái hiện được lỗi. Vậy hồ sơ sửa ghi gì để lần sau tra lại?",
          "The synthetic extract reproduces the issue. What should the resolution record contain?",
        ],
        choices: [
          {
            label: [
              "Ghi mã gốc nội bộ, mã mẫu giả, quyết định chia sẻ và ai có thể mở sổ nguồn.",
              "Link internal and synthetic references, record the sharing decision and name source access owners.",
            ],
            consequence: [
              "Ca sửa có dấu vết đủ mà sổ gốc được giữ theo quyền.",
              "The fix is traceable while the original log stays access-controlled.",
            ],
          },
          {
            label: [
              "Xóa liên kết với sổ gốc sau khi gửi mẫu giả.",
              "Delete internal correlation after providing the synthetic sample.",
            ],
            consequence: [
              "Nhóm có thể sửa mẫu mà không xác minh được lỗi thật đã hết.",
              "The team may fix the sample without verifying the original incident.",
            ],
          },
        ],
      },
    },
  },
];
