import type { InterviewScenario } from "./company";

export const workplaceDrills: InterviewScenario[] = [
  {
    id: "work-sorting",
    group: "discovery",
    title: [
      "Kho Sen · Đề nghị mua thêm máy quét",
      "Kho Sen · A request for more scanners",
    ],
    references: ["ba-observation", "ba-interview"],
    exit: {
      route: "/classroom/thinking-02?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Dịu · Quản lý kho", "Dịu · Warehouse manager"],
        message: [
          "Trong 50 đơn buổi sáng có 12 đơn giao trễ. Tôi muốn mua ba máy quét mới trước khi vào mùa hàng.",
          "Twelve of 50 morning orders shipped late. I want three scanners before peak season.",
        ],
        choices: [
          {
            label: [
              "Xin xem thời điểm nhận, nhặt và đóng gói của các ca trễ.",
              "Compare receipt, picking and packing timestamps for delayed orders.",
            ],
            consequence: [
              "Tám đơn đã nhặt xong đúng giờ nhưng đứng ở bàn chờ nhãn. Bạn được gặp người in nhãn.",
              "Eight orders were picked on time but waited at the label desk. Meet the printing clerk.",
            ],
            next: "follow",
          },
          {
            label: [
              "Viết ngay yêu cầu mua ba máy và đo số lượt quét.",
              "Specify three scanners and count scans.",
            ],
            consequence: [
              "Số lượt quét tăng nhưng chưa đo được giao trễ hay chỗ bị nghẽn.",
              "More scans do not locate or resolve the shipping bottleneck.",
            ],
          },
        ],
      },
      follow: {
        role: ["Lan · Nhân viên in nhãn", "Lan · Label clerk"],
        message: [
          "Tôi in theo lô mỗi 30 phút. Ca tối dùng lịch khác và ít phản ánh.",
          "I print in thirty-minute batches. The evening shift uses a different schedule and receives fewer complaints.",
        ],
        choices: [
          {
            label: [
              "Quan sát thêm ca sáng tương đương và đo thời gian từ nhặt xong đến có nhãn.",
              "Observe comparable mornings and time the gap from picking to label readiness.",
            ],
            consequence: [
              "Có phép kiểm cho giả thuyết chờ nhãn và cách so trước/sau.",
              "You can test label waiting and compare before and after.",
            ],
          },
          {
            label: [
              "Khẳng định lịch in là nguyên nhân duy nhất dựa vào một ca.",
              "Declare batching the sole cause after one observation.",
            ],
            consequence: [
              "Những ca chưa đo có thể trễ vì lý do khác. Kết luận vượt bằng chứng.",
              "Unobserved orders may be late for other reasons. The conclusion exceeds the evidence.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "work-two-queues",
    group: "discovery",
    title: [
      "Phố Tranh · Hai cách đếm hàng chờ",
      "Phố Tranh · Two definitions of waiting",
    ],
    references: ["ba-observation", "ba-document-analysis"],
    exit: {
      route: "/classroom/thinking-05?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Kiên · Quản lý phòng tranh", "Kiên · Gallery manager"],
        message: [
          "Tôi thấy hàng chờ chỉ 4 phút, nhưng khách nói hơn 15 phút. Hai nhóm đều có báo cáo.",
          "My report says four minutes of waiting, but visitors say over fifteen. Both groups have data.",
        ],
        choices: [
          {
            label: [
              "Hỏi mỗi báo cáo bắt đầu, kết thúc lúc nào và đếm khách nào.",
              "Ask for each report's start, end and population.",
            ],
            consequence: [
              "Quầy đo từ lúc quét mã, khách tính từ lúc xếp hàng. Bạn gặp nhóm khảo sát.",
              "The desk starts timing at scan, but visitors start at queue entry. Meet the research team.",
            ],
            next: "follow",
          },
          {
            label: [
              "Lấy trung bình hai con số làm mức ban đầu.",
              "Average the two numbers as a baseline.",
            ],
            consequence: [
              "Hai số đo khác đoạn trải nghiệm. Giá trị gộp không có nghĩa rõ.",
              "They measure different spans, so the average has no clear meaning.",
            ],
          },
        ],
      },
      follow: {
        role: ["Hà · Nghiên cứu người dùng", "Hà · User researcher"],
        message: [
          "Một số khách bỏ hàng trước khi tới quầy, vì vậy không có giờ quét.",
          "Some visitors leave before scanning, so their scan timestamp is missing.",
        ],
        choices: [
          {
            label: [
              "Đo hàng chờ với mẫu có đủ mốc, báo tỷ lệ bỏ hàng và phần thiếu riêng.",
              "Measure complete waits and report walkaways and missing records separately.",
            ],
            consequence: [
              "Kết quả không bị nhầm với toàn bộ khách và vẫn giữ được tín hiệu bỏ hàng.",
              "The result preserves the walkaway signal and does not overstate its population.",
            ],
          },
          {
            label: [
              "Điền giờ quét bằng giờ đóng cửa cho mọi khách bỏ hàng.",
              "Use closing time as their scan timestamp.",
            ],
            consequence: [
              "Tự gán dữ liệu làm sai thời gian chờ.",
              "Invented timestamps bias the wait measure.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "work-decision-owner",
    group: "discovery",
    title: [
      "Cỏ Đồi · Đổi người duyệt khi trưởng nhóm vắng",
      "Cỏ Đồi · Approval while the team lead is away",
    ],
    references: ["ba-stakeholder-map", "ba-workshops"],
    exit: {
      route: "/classroom/elicitation-02?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Tú · Điều phối công việc", "Tú · Work coordinator"],
        message: [
          "Trưởng nhóm đi công tác. Nhân viên trực biết cách xử lý nhưng hồ sơ không ghi ai được đổi quy tắc.",
          "The lead is away. The on-duty clerk knows the work, but nobody is documented as policy approver.",
        ],
        choices: [
          {
            label: [
              "Tách người có kinh nghiệm khỏi người có thẩm quyền, hỏi người bảo trợ ai được duyệt thay.",
              "Separate operational expertise from authority and ask the sponsor about delegation.",
            ],
            consequence: [
              "Bạn có quy trình thực tế từ người trực và đầu mối để tra quyền duyệt.",
              "You obtain operational evidence and an owner for checking authority.",
            ],
            next: "follow",
          },
          {
            label: [
              "Ghi nhân viên trực là người duyệt vì họ đang làm ca.",
              "Record the clerk as approver because they are on duty.",
            ],
            consequence: [
              "Người biết việc không mặc nhiên có quyền duyệt chính sách.",
              "Operational knowledge alone does not authorize a policy change.",
            ],
          },
        ],
      },
      follow: {
        role: ["Ngọc · Người bảo trợ", "Ngọc · Sponsor"],
        message: [
          "Tổ trưởng ca được duyệt một trường hợp cụ thể, nhưng đổi quy tắc chung cần tôi.",
          "The shift lead may approve individual exceptions; I approve policy changes.",
        ],
        choices: [
          {
            label: [
              "Ghi hai thẩm quyền theo điều kiện và hẹn thời điểm xác nhận quy tắc.",
              "Record both authorities with conditions and set a confirmation time.",
            ],
            consequence: [
              "Ca cụ thể có người xử lý, còn chính sách chung giữ trạng thái chờ.",
              "The case has an owner and policy remains pending.",
            ],
          },
          {
            label: [
              "Cho ca trưởng duyệt cả quy tắc để kịp bản phát hành.",
              "Have the shift lead approve the policy to meet release date.",
            ],
            consequence: [
              "Quyết định sẽ vượt phạm vi được ủy quyền.",
              "Approval exceeds delegated authority.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "work-retry-handoff",
    group: "handoff",
    title: [
      "Nâu Gỗ · Mất phản hồi khi trả dụng cụ",
      "Nâu Gỗ · Lost response on a tool return",
    ],
    references: ["ba-specify-model", "istqb-test-traceability"],
    exit: {
      route: "/classroom/project-06?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Tâm · Kỹ sư", "Tâm · Developer"],
        message: [
          "Đã cập nhật trả thành công, nhưng app báo hết thời gian. Nếu bấm lại, cần trả thông báo gì?",
          "The return was saved, but the app timed out. What should a retry show?",
        ],
        choices: [
          {
            label: [
              "Viết ví dụ có mã lượt gốc, tra kết quả thực và xác nhận không nhả tồn lần hai.",
              "Provide an original action ID, outcome lookup and no second stock release.",
            ],
            consequence: [
              "Kỹ sư có kỳ vọng cho ca phản hồi mất sau ghi. Nhóm kiểm thử cần kiểm cả sổ và app.",
              "Engineering has the expected behavior after a lost response. QA needs to check ledger and app.",
            ],
            next: "follow",
          },
          {
            label: [
              "Nói cứ thấy hết thời gian là trả lại dụng cụ lần nữa.",
              "Treat timeout as a reason to return the tool again.",
            ],
            consequence: [
              "Thao tác có thể đã thành công; gửi lặp có thể thay đổi tồn hai lần.",
              "The first action may have succeeded, and repetition could release stock twice.",
            ],
          },
        ],
      },
      follow: {
        role: ["Loan · Kiểm thử", "Loan · QA"],
        message: [
          "Trên app đã báo trả xong rồi. Có cần đối chiếu sổ không?",
          "The app says Returned. Do I need to inspect the ledger?",
        ],
        choices: [
          {
            label: [
              "Kiểm đúng một lần thay đổi tồn và cùng mã ở phản hồi lần bấm lại.",
              "Verify exactly one stock change and the same result reference on retry.",
            ],
            consequence: [
              "Ca kiểm quan sát được cả lời báo và tác động thật.",
              "The test covers visible and persisted outcomes.",
            ],
          },
          {
            label: [
              "Chụp màn hình đã trả rồi đóng ca.",
              "Screenshot Returned and close the test.",
            ],
            consequence: [
              "Màn hình không đủ chứng minh tồn chỉ đổi một lần.",
              "The UI alone does not establish a single inventory effect.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "work-cutoff-definition",
    group: "handoff",
    title: [
      "Bến Rừng · Trước giờ nhận hay đến hết giờ nhận?",
      "Bến Rừng · Before cutoff or inclusive?",
    ],
    references: ["ba-rules", "istqb-test-traceability"],
    exit: {
      route: "/classroom/doc-06?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Nhi · Phát triển", "Nhi · Developer"],
        message: [
          "Yêu cầu nói sửa trước 17:00, nhưng mẫu kiểm cho phép sửa đúng 17:00. Chọn cái nào?",
          "The requirement says before 17:00, but the sample test permits exactly 17:00. Which should I implement?",
        ],
        choices: [
          {
            label: [
              "Tạm ghi điểm chưa chốt, xin chủ quy tắc xác nhận mốc rồi sửa cả hai nơi.",
              "Record an open decision, ask the policy owner, and update both artifacts.",
            ],
            consequence: [
              "Chủ quy tắc xác nhận đến 16:59:59 được sửa; đúng 17:00 phải xin duyệt.",
              "The owner permits edits through 16:59:59 and requires approval at 17:00.",
            ],
            next: "follow",
          },
          {
            label: [
              "Giữ cả hai để đội tự chọn khi lập trình.",
              "Keep both and let engineering choose during coding.",
            ],
            consequence: [
              "Mỗi nhóm có thể kiểm một kết quả khác và khách nhận lời báo mâu thuẫn.",
              "Teams may verify different outcomes and customers receive conflicting promises.",
            ],
          },
        ],
      },
      follow: {
        role: ["Huy · Chủ quy tắc", "Huy · Policy owner"],
        message: [
          "Các ca ở hai tỉnh thì dùng dấu nào để quyết định?",
          "Which timestamp applies to staff in two provinces?",
        ],
        choices: [
          {
            label: [
              "Ghi dấu lúc hệ thống nhận theo giờ đã chốt, thử ngay trước, đúng và ngay sau mốc.",
              "Use system receipt time in the agreed zone and test before, at and after cutoff.",
            ],
            consequence: [
              "Quy tắc và tiêu chí có thể áp dụng thống nhất.",
              "Rule and criteria are consistent and repeatable.",
            ],
          },
          {
            label: [
              "Lấy giờ thiết bị của người gửi.",
              "Use the sender device's clock.",
            ],
            consequence: [
              "Một đồng hồ sai có thể làm hai ca cùng lúc ra kết quả khác nhau.",
              "Device drift can make equivalent actions produce different outcomes.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "work-retry-source",
    group: "handoff",
    title: [
      "Vườn Nắng · Bảng ánh xạ bị đổi tên",
      "Vườn Nắng · A renamed field in the handoff",
    ],
    references: ["ba-document-analysis", "ba-trace-requirements"],
    exit: {
      route: "/classroom/tech-12?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Diễm · Tích hợp", "Diễm · Integration"],
        message: [
          "Bản mới tách siteCode thành collectionSite và serviceSite. Báo cáo cũ dùng siteCode để tính hẹn đến.",
          "The new source splits siteCode into collectionSite and serviceSite. The old report used siteCode for pickup appointments.",
        ],
        choices: [
          {
            label: [
              "Xác định ý nghĩa cũ, truy báo cáo dùng dữ liệu và thử ca hai mã khác nhau.",
              "Recover old semantics, trace affected reports and test a record with different values.",
            ],
            consequence: [
              "Nhân viên nghiệp vụ nói hẹn đến dùng điểm lấy, còn thống kê thực hiện dùng điểm phục vụ.",
              "Operations confirms pickup appointments use collection site while delivery statistics use service site.",
            ],
            next: "follow",
          },
          {
            label: [
              "Đổi tên tất cả siteCode thành serviceSite.",
              "Rename all siteCode fields to serviceSite.",
            ],
            consequence: [
              "Báo cáo hẹn đến chuyển sang địa chỉ sai.",
              "The pickup report now uses the wrong location.",
            ],
          },
        ],
      },
      follow: {
        role: ["Long · Vận hành", "Long · Operations"],
        message: [
          "Bản cũ còn dữ liệu thiếu mã lấy. Có thể lấp từ mã phục vụ không?",
          "Legacy records may lack a pickup site. Can we fill it from service site?",
        ],
        choices: [
          {
            label: [
              "Đặt quy tắc nguồn tin cậy; nếu không xác minh được thì gắn chưa rõ và giao người đối soát.",
              "Set an authoritative rule; where unresolved, mark unknown and assign reconciliation.",
            ],
            consequence: [
              "Dữ liệu không bị điền suy đoán và ca ngoại lệ có đầu mối.",
              "No fabricated values and a clear exception owner.",
            ],
          },
          {
            label: [
              "Điền mặc định mã phục vụ và coi là đối chiếu xong.",
              "Default to service site and mark reconciled.",
            ],
            consequence: [
              "Trường khớp kiểu dữ liệu nhưng không khớp ý nghĩa.",
              "Type compatibility does not preserve business meaning.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "work-scope-promise",
    group: "change",
    title: [
      "Góc Mưa · Thêm lưu trả offline trước ngày mở",
      "Góc Mưa · Offline returns before launch",
    ],
    references: ["ba-assess-change", "istqb-test-traceability"],
    exit: {
      route: "/classroom/requirements-08?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Phương · Sản phẩm", "Phương · Product owner"],
        message: [
          "Mai mở bản thử. Cho cửa hàng xác nhận trả đồ khi mất mạng luôn, chỉ thêm một nút thôi.",
          "The pilot launches tomorrow. Let stores confirm returns when offline; it is one button.",
        ],
        choices: [
          {
            label: [
              "Tách đề xuất khỏi phạm vi duyệt, kiểm ảnh hưởng số tồn khi hai quầy cùng trả.",
              "Separate the request from approved scope and examine inventory effects across both counters.",
            ],
            consequence: [
              "Nhóm phát hiện cần phân biệt đã lưu trên máy và đã đối soát ở kho.",
              "The team finds it must distinguish local capture from central reconciliation.",
            ],
            next: "follow",
          },
          {
            label: [
              "Đồng ý vì nhìn qua ít thay đổi giao diện.",
              "Approve because the interface change looks small.",
            ],
            consequence: [
              "Nút mới không giải quyết va chạm tồn và lời báo khi mất mạng.",
              "A new button does not resolve stock conflicts or offline messaging.",
            ],
          },
        ],
      },
      follow: {
        role: ["An · Vận hành", "An · Operations"],
        message: [
          "Nếu không xác nhận được khi mất mạng thì chúng tôi vẫn cần biết đã ghi yêu cầu.",
          "If we cannot confirm offline, staff still need evidence that the request was captured.",
        ],
        choices: [
          {
            label: [
              "So phương án lưu chờ và thay đổi đầy đủ. Ghi hạn xử lý, thử đồng bộ lặp trước khi xin duyệt.",
              "Compare queued capture with full offline support; set ownership and test replay before approval.",
            ],
            consequence: [
              "Người duyệt có thể cân thời gian và rủi ro, nhân viên biết trạng thái chưa đối soát.",
              "The approver can trade time against risk and staff see pending status.",
            ],
          },
          {
            label: [
              "Đặt chữ Đã trả cho cả hai trạng thái.",
              "Label both states Returned.",
            ],
            consequence: [
              "Khách và kho có thể nghĩ tồn đã cập nhật trước khi có căn cứ.",
              "Customers and warehouse may assume stock moved before reconciliation.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "work-budget-withdraw",
    group: "change",
    title: [
      "Vườn Gió · Rút một yêu cầu đã có người dùng",
      "Vườn Gió · Retiring a requirement people use",
    ],
    references: ["ba-assess-change", "ba-trace-requirements"],
    exit: {
      route: "/classroom/requirements-07?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Vy · Quản lý dự án", "Vy · PM"],
        message: [
          "Chi phí tăng, tôi muốn bỏ thông báo đổi lịch khỏi phạm vi. Có thể xóa yêu cầu cũ không?",
          "Costs are up and I want to cut reschedule notices. Can we delete the old requirement?",
        ],
        choices: [
          {
            label: [
              "Xem mục tiêu, nhóm đang dùng, tài liệu và ca kiểm trước khi ghi đề nghị loại bỏ.",
              "Trace objectives, users, documents and tests before proposing removal.",
            ],
            consequence: [
              "Bạn thấy ca hủy cần thông báo khác với đổi lịch và có đến hai đội hỗ trợ.",
              "Cancellation notices differ from reschedule notices and two support teams are affected.",
            ],
            next: "follow",
          },
          {
            label: [
              "Xóa dòng trong bảng để tài liệu gọn.",
              "Delete the row to tidy the specification.",
            ],
            consequence: [
              "Nhóm không thấy lý do bỏ hoặc biết những ca nào phải đổi.",
              "The team loses decision rationale and test impact.",
            ],
          },
        ],
      },
      follow: {
        role: ["Yến · Hỗ trợ vận hành", "Yến · Support"],
        message: [
          "Đội tôi vẫn dùng thông báo để trả lời yêu cầu cũ.",
          "We still need notices for existing requests.",
        ],
        choices: [
          {
            label: [
              "Ghi chuyển tiếp cho yêu cầu cũ và mới, thời điểm hiệu lực, người duyệt và cập nhật ca kiểm.",
              "Specify transitions for old and new requests, effective date, approver and test updates.",
            ],
            consequence: [
              "Thay đổi có điều kiện rõ và vẫn tra được yêu cầu nguồn.",
              "Conditions and original traceability remain clear.",
            ],
          },
          {
            label: [
              "Bỏ ngay tất cả từ thời điểm nghe đề nghị.",
              "Remove everything at request time.",
            ],
            consequence: [
              "Đề nghị chưa phải quyết định và khách cũ có thể bị ảnh hưởng.",
              "A request is not approval and existing customers may lose support.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "work-evidence-redact",
    group: "quality",
    title: [
      "Sậy Non · Chứng cứ lỗi có thông tin khách",
      "Sậy Non · Defect evidence includes customer data",
    ],
    references: ["istqb-defect-management", "owasp-log"],
    exit: {
      route: "/classroom/test-07?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Linh · Kiểm thử", "Linh · QA"],
        message: [
          "Tôi có ảnh lỗi in biên nhận, thấy số điện thoại khách. Nhà thầu cần bằng chứng để sửa.",
          "My receipt screenshot includes a customer's phone number. A contractor needs evidence to fix the defect.",
        ],
        choices: [
          {
            label: [
              "Tạo lại bằng dữ liệu giả hoặc che thông tin dư, giữ phiên bản, bước và mã liên kết.",
              "Reproduce with synthetic data or redact excess fields, retaining version, steps and correlation ID.",
            ],
            consequence: [
              "Nhà thầu xác định được ca lỗi mà không cần dữ liệu thật của khách.",
              "The contractor can reproduce the defect without real customer data.",
            ],
            next: "follow",
          },
          {
            label: [
              "Đính nguyên ảnh vào thẻ chung để nhanh.",
              "Attach the image unchanged to the shared ticket.",
            ],
            consequence: [
              "Thẻ lộ thông tin không cần cho việc sửa.",
              "The ticket exposes data unnecessary for fixing the issue.",
            ],
          },
        ],
      },
      follow: {
        role: ["Duy · Kỹ sư", "Duy · Developer"],
        message: [
          "Bản sửa thay địa chỉ bằng mã tra. Có thể đóng ngay khi ảnh trông đúng?",
          "The fix replaces the address with a reference. Can I close after the image looks correct?",
        ],
        choices: [
          {
            label: [
              "Chạy lại ca, kiểm mẫu in và nhật ký với quyền phù hợp. Ghi đúng phạm vi đã kiểm.",
              "Rerun the case, inspect the receipt and authorized logs, and record test scope.",
            ],
            consequence: [
              "Đóng dựa trên bằng chứng của ca sửa và giới hạn kiểm.",
              "Closure follows evidence and leaves test limits visible.",
            ],
          },
          {
            label: [
              "Đóng lỗi theo lời nhắn báo đã sửa.",
              "Close based on a message saying fixed.",
            ],
            consequence: [
              "Chưa chứng minh bản sửa đã tác động với dữ liệu và vai đó.",
              "The fix is unverified for that input and role.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "work-uat-proxy",
    group: "quality",
    title: [
      "Cánh Buồm · Ai nghiệm thu màn đo hàng?",
      "Cánh Buồm · Who can accept the measuring screen?",
    ],
    references: ["istqb-acceptance-testing", "istqb-test-traceability"],
    exit: {
      route: "/classroom/test-08?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Nam · Quản lý sản phẩm", "Nam · Product lead"],
        message: [
          "Tester đã bấm hết nút đo hàng. Tôi có thể ký thay tổ kho trong buổi nghiệm thu không?",
          "QA clicked every measurement control. Can I sign acceptance for warehouse operations?",
        ],
        choices: [
          {
            label: [
              "Tra quyền nghiệm thu và mời người vận hành làm ca cân, sửa và ghi lý do.",
              "Check acceptance authority and have operators run weigh, correct and reason cases.",
            ],
            consequence: [
              "Tổ kho cử người có quyền xác nhận quy trình thực tế; QA giữ kết quả hệ thống.",
              "The warehouse appoints an authorized user, and QA retains system results.",
            ],
            next: "follow",
          },
          {
            label: [
              "Dùng danh sách nút đã bấm làm bằng chứng duyệt.",
              "Use the clicked buttons as approval evidence.",
            ],
            consequence: [
              "Bao phủ thao tác không chứng minh mục tiêu nghiệp vụ đạt.",
              "Control coverage does not prove business acceptance.",
            ],
          },
        ],
      },
      follow: {
        role: ["Thu · Tổ kho", "Thu · Warehouse"],
        message: [
          "Ca đổi cân sau khi đã giao chưa chạy được vì thiếu mẫu.",
          "The post-handover correction case could not run because the fixture is missing.",
        ],
        choices: [
          {
            label: [
              "Ghi chưa chạy, nêu rủi ro, người bổ sung dữ liệu và điều kiện dừng nếu ca trọng yếu.",
              "Record not run, risk, data owner and stop condition if critical.",
            ],
            consequence: [
              "Người duyệt biết chính xác phần đã thử và phần đang chờ.",
              "Approval owners can see what was exercised and what remains.",
            ],
          },
          {
            label: [
              "Ghi đạt vì các ca còn lại đạt.",
              "Mark passed because the other cases passed.",
            ],
            consequence: [
              "Tình huống khác chưa chứng minh được hành vi sửa sau giao.",
              "Other cases do not establish post-handover corrections.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "work-conflict-metric",
    group: "stakeholders",
    title: [
      "Quầy Tre · Nhanh hơn nhưng nhiều sai sót",
      "Quầy Tre · Faster service with more errors",
    ],
    references: ["ba-workshops", "ba-stakeholders"],
    exit: {
      route: "/classroom/advanced-03?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Khuê · Quản lý quầy", "Khuê · Desk manager"],
        message: [
          "Tôi muốn bỏ kiểm vì chờ lâu. Bảo đảm chất lượng nói sai hàng sẽ tăng. Hai bên đều phản đối phương án của bên kia.",
          "I want to skip verification due to waiting. Quality says errors will rise. Both reject the other's option.",
        ],
        choices: [
          {
            label: [
              "Tách nhu cầu, đưa hai thước đo và đặt điều kiện dừng để so phương án thử.",
              "Separate needs, define both measures and agree stop conditions for a trial.",
            ],
            consequence: [
              "Hai bên chốt đo chờ và tỷ lệ giao sai, cần một phạm vi nhỏ để thử.",
              "Both agree to measure wait and wrong handovers in a small trial.",
            ],
            next: "follow",
          },
          {
            label: [
              "Chọn bên có nhiều nhân viên hơn.",
              "Side with the larger team.",
            ],
            consequence: [
              "Số người không xác nhận phương án đáp ứng mục tiêu chung.",
              "Headcount does not establish fitness for the shared objective.",
            ],
          },
        ],
      },
      follow: {
        role: ["Châu · Vận hành", "Châu · Operations"],
        message: [
          "Thời gian giảm nhưng trong 20 lượt có hai giao sai, vượt mức thử đã chốt là một.",
          "Wait improved, but two wrong handovers in 20 exceeded the agreed limit of one.",
        ],
        choices: [
          {
            label: [
              "Dừng theo điều kiện, xem nguyên nhân và đưa bằng chứng cho người có quyền chọn bước sau.",
              "Pause as agreed, examine causes and give the decision owner the evidence.",
            ],
            consequence: [
              "Giữ an toàn trong thử và tránh chọn riêng số đẹp.",
              "Protects the trial and avoids reporting only favorable metrics.",
            ],
          },
          {
            label: [
              "Tăng ngưỡng ngay khi thấy kết quả không đạt.",
              "Raise the threshold after seeing the result.",
            ],
            consequence: [
              "Đổi tiêu chí giữa chừng làm người xem hiểu sai điều đã thống nhất.",
              "Moving the goal after observation misstates the agreement.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "work-moderate-workshop",
    group: "stakeholders",
    title: [
      "Bờ Gạch · Người ở quầy chưa được lên tiếng",
      "Bờ Gạch · Front-desk staff have not been heard",
    ],
    references: ["ba-workshops", "ba-stakeholder-map"],
    exit: {
      route: "/classroom/elicitation-07?preview=1",
      label: ["Mở bài học và luyện lại", "Open the lesson and practice"],
    },
    nodes: {
      request: {
        role: ["Hương · Điều phối", "Hương · Facilitator"],
        message: [
          "Quản lý đã chốt trong 10 phút đầu. Nhân viên quầy im lặng, dù họ trực tiếp xử lý đổi lịch.",
          "Management settled the issue in ten minutes. Desk staff stayed quiet despite handling reschedules.",
        ],
        choices: [
          {
            label: [
              "Tạo vòng nêu từng ca, bắt đầu từ người làm việc, phân biệt ý kiến và quyết định.",
              "Give each role a turn to describe a case, starting with staff, and separate input from decisions.",
            ],
            consequence: [
              "Nhân viên nêu ca khách đến muộn mà mẫu ban đầu không có.",
              "Staff reveal a late-arrival exception missing from the first model.",
            ],
            next: "follow",
          },
          {
            label: [
              "Ghi im lặng là đồng ý và kết thúc.",
              "Treat silence as agreement and end the workshop.",
            ],
            consequence: [
              "Không có bằng chứng nhóm quầy hiểu hay chấp nhận quy tắc.",
              "Silence provides no evidence of understanding or agreement.",
            ],
          },
        ],
      },
      follow: {
        role: ["Giang · Nhân viên quầy", "Giang · Desk clerk"],
        message: [
          "Tôi không muốn tranh luận công khai nhưng có thể gửi hai phiếu đã làm sạch sau buổi.",
          "I would rather not debate in public, but I can send two sanitized examples afterward.",
        ],
        choices: [
          {
            label: [
              "Thống nhất hạn, người xác nhận và mốc mở lại quyết định sau khi xem phiếu.",
              "Agree a deadline, evidence reviewer and time to revisit the decision.",
            ],
            consequence: [
              "Thông tin từ quầy đi được vào hồ sơ và vẫn biết ai chốt.",
              "Desk evidence enters the record and decision ownership remains clear.",
            ],
          },
          {
            label: [
              "Bỏ ví dụ vì buổi họp đã hết.",
              "Ignore the examples because the meeting ended.",
            ],
            consequence: [
              "Một ca nghiệp vụ quan trọng không có cơ hội được đánh giá.",
              "An operational exception is left unassessed.",
            ],
          },
        ],
      },
    },
  },
];
