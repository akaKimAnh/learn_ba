import type { InterviewScenario, ProjectCase } from "./company";

export const employeeInterviews: InterviewScenario[] = [
  {
    id: "xuong-son-tra",
    title: [
      "Sơn Trà · Chuyển bộ phận đúng giờ",
      "Sơn Trà · Department transfer at the effective time",
    ],
    exit: {
      route: "/cases?project=xuong-son-tra&assignment=model",
      label: [
        "Về bài mô hình quyền theo thời gian",
        "Return to time-based access modeling",
      ],
    },
    nodes: {
      request: {
        role: ["Hạnh · Nhân sự", "Hạnh · HR"],
        message: [
          "E17 chuyển từ Mua hàng sang Kho lúc 08:00 ngày 16/10. Trưởng kho muốn cấp quyền Kho từ hôm trước để chuẩn bị, còn đơn P-71 đang chờ người duyệt của Mua hàng.",
          "E17 transfers from Purchasing to Warehouse at 08:00 on 16 October. Warehouse wants early access to prepare, while purchasing request P-71 still needs an approver.",
        ],
        choices: [
          {
            label: [
              "Tách thời điểm phê duyệt, thời điểm hiệu lực và chủ của hồ sơ đang chờ.",
              "Separate approval time, effective time and ownership of pending work.",
            ],
            consequence: [
              "Hạnh mở E01 và giới thiệu Liêm. Hai vai không nên cùng có hiệu lực chỉ để xử lý một đơn cũ.",
              "Hạnh opens E01 and refers you to Liêm. One old request does not warrant overlapping access.",
            ],
            next: "effective",
          },
          {
            label: [
              "Cấp cả hai vai đến khi đơn cũ được duyệt.",
              "Keep both roles until the old request is approved.",
            ],
            consequence: [
              "Thời điểm thu quyền không còn rõ, và nhiệm vụ ở bộ phận cũ có thể kéo dài vô hạn.",
              "The old role has no clear sunset and may remain as long as the stale request.",
            ],
          },
        ],
      },
      effective: {
        role: ["Liêm · Quản trị quyền", "Liêm · Access administrator"],
        message: [
          "Quyết định đã được ký trước giờ hiệu lực. Nếu đồng bộ không xong đúng 08:00, hệ thống có thể cấp vai mới nhưng bỏ sót bước thu vai cũ.",
          "The decision is already approved. If synchronization fails at 08:00, new access could arrive while old access remains.",
        ],
        choices: [
          {
            label: [
              "Chốt một thay đổi nhất quán; khi chưa xác nhận thu quyền cũ thì khóa các quyền tác động và giao đối soát.",
              "Require a consistent change; block affected access while revocation is uncertain and assign reconciliation.",
            ],
            consequence: [
              "E17 thấy trạng thái chờ và biết ai hỗ trợ. Đơn P-71 sang người duyệt đúng vai, vẫn giữ lịch sử.",
              "E17 sees a pending state and support owner. P-71 goes to an authorized approver while preserving history.",
            ],
          },
          {
            label: [
              "Báo đã chuyển và chờ hệ thống tự sửa vào cuối ngày.",
              "Report completion and let the system catch up at the end of the day.",
            ],
            consequence: [
              "Lời báo sai với bản ghi quyền. Người phụ trách không có ca mở để xử lý trong thời gian chuyển.",
              "The message misstates access and no one owns the unresolved transfer.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "xuong-son-tra-delegate",
    title: [
      "Sơn Trà · Duyệt thay đúng phạm vi",
      "Sơn Trà · Approve within delegated scope",
    ],
    exit: {
      route: "/cases?project=xuong-son-tra&assignment=rules",
      label: [
        "Về bài bảng quyết định duyệt thay",
        "Return to delegated approval rules",
      ],
    },
    nodes: {
      request: {
        role: ["Thư · Điều phối mua hàng", "Thư · Purchasing coordinator"],
        message: [
          "Quản lý Mua hàng nghỉ một buổi. Tôi được duyệt thay đơn vật tư thường nhưng P-72 do chính tôi tạo. Quản lý nhờ tôi bấm duyệt cho kịp.",
          "The Purchasing manager is away for a shift. I can approve routine supply requests as a delegate, but I created P-72. The manager asks me to approve it to save time.",
        ],
        choices: [
          {
            label: [
              "Tra thời hạn, loại đơn, bộ phận và điều kiện cấm tự duyệt.",
              "Check the time window, request class, department and self-approval policy.",
            ],
            consequence: [
              "E02 ghi ủy quyền [13:00,17:00) ngày 16/10, chỉ đơn vật tư thường của Mua hàng. Quy tắc cấm tự duyệt vẫn áp dụng.",
              "E02 delegates [13:00,17:00) on 16 October for routine Purchasing requests only. Self-approval remains disallowed.",
            ],
            next: "alternative",
          },
          {
            label: [
              "Chấp nhận vì có tên quản lý trong bản ghi ủy quyền.",
              "Approve because the delegation records a manager's name.",
            ],
            consequence: [
              "Có người cấp quyền chưa chứng minh thao tác này hợp lệ. P-72 mất người duyệt độc lập.",
              "An authorized grantor does not make this action permitted. P-72 loses independent approval.",
            ],
          },
        ],
      },
      alternative: {
        role: ["Mai · Người duyệt dự phòng", "Mai · Backup approver"],
        message: [
          "Tôi đủ quyền duyệt đơn P-72. Với đơn P-73 của người khác, Thư có thể duyệt đúng 17:00 nếu thao tác đã mở từ 16:59 không?",
          "I can approve P-72. For P-73 from another requester, can Thư approve at exactly 17:00 if the screen opened at 16:59?",
        ],
        choices: [
          {
            label: [
              "Chuyển P-72 cho Mai, xét P-73 tại dấu xử lý lệnh; đúng 17:00 thì chuyển tiếp thay vì duyệt.",
              "Assign P-72 to Mai and evaluate P-73 at action time; route onward at exactly 17:00.",
            ],
            consequence: [
              "Cả hai đơn có lịch sử rõ. Nhật ký ghi tác nhân thực tế, người ủy quyền nếu có, lý do và kết quả.",
              "Both requests retain their history. The log records the actual actor, delegator when applicable, reason and result.",
            ],
          },
          {
            label: [
              "Lấy thời điểm mở màn hình làm mốc cho mọi lượt duyệt.",
              "Use screen-open time for all approvals.",
            ],
            consequence: [
              "Một trang cũ không kéo dài hiệu lực ủy quyền. Tác vụ đã thực hiện sau mốc sẽ không đúng chính sách.",
              "A stale screen cannot extend delegation. An action after expiry would violate policy.",
            ],
          },
        ],
      },
    },
  },
  {
    id: "xuong-son-tra-exit",
    title: [
      "Sơn Trà · Nghỉ việc trong ngày chuyển hệ thống",
      "Sơn Trà · Offboarding during system cutover",
    ],
    exit: {
      route: "/cases?project=xuong-son-tra&assignment=delivery",
      label: [
        "Về kế hoạch nghiệm thu và bàn giao",
        "Return to acceptance and handover",
      ],
    },
    nodes: {
      request: {
        role: [
          "Bình · Điều phối chuyển hệ thống",
          "Bình · Cutover coordinator",
        ],
        message: [
          "Tệp đầu kỳ chụp 17:45 vẫn có E29 đang làm. Nhân sự đã duyệt nghỉ hiệu lực đúng 18:00. Hệ thống mới mở lúc 18:15. Ta lấy tệp đầu kỳ luôn được không?",
          "The 17:45 baseline still shows E29 active. HR approved an exit effective exactly 18:00. The new system opens at 18:15. Can we just import the baseline?",
        ],
        choices: [
          {
            label: [
              "Đối chiếu thay đổi sau ảnh chụp và giữ trạng thái hạn chế cho hồ sơ chưa khớp.",
              "Reconcile changes after the snapshot and restrict unmatched accounts.",
            ],
            consequence: [
              "E03 và E04 cho thấy E29 đã nghỉ và mục quyền duyệt chưa khớp. Chuyển Liêm đối soát trước khi mở quyền.",
              "E03 and E04 show E29 has left and an approval grant is unresolved. Send it to Liêm before enabling access.",
            ],
            next: "gate",
          },
          {
            label: [
              "Mở quyền theo ảnh chụp rồi hỏi nhân sự vào ngày hôm sau.",
              "Enable access from the snapshot and ask HR tomorrow.",
            ],
            consequence: [
              "Ảnh chụp cũ sẽ cấp lại quyền mà quyết định nghỉ đã thu. Bàn giao thiếu người xử lý.",
              "The stale snapshot would restore withdrawn privileges without a responsible handover.",
            ],
          },
        ],
      },
      gate: {
        role: ["Liêm · Quản trị quyền", "Liêm · Access administrator"],
        message: [
          "Quyền E29 đã khóa trên hệ thống mới, nhưng báo cáo quyền ở hệ cũ vẫn chưa được kiểm. Quản lý muốn mở ngay để kịp ca.",
          "E29 is restricted in the new app, but the legacy access report has not been checked. Management wants to open on schedule.",
        ],
        choices: [
          {
            label: [
              "Giữ điều kiện dừng, kiểm cả hai hệ và chuyển hồ sơ chờ cho người được duyệt.",
              "Keep the stop gate, verify both systems and reassign pending work to an authorized owner.",
            ],
            consequence: [
              "Hạnh xem bằng chứng đối soát, xác nhận E29 không còn quyền và các hồ sơ vẫn truy được trước khi cho mở.",
              "Hạnh reviews reconciliation, verifies E29 lacks access and checks evidence remains traceable before approving launch.",
            ],
          },
          {
            label: [
              "Xóa hồ sơ lịch sử của E29 để tránh thấy tên trên báo cáo.",
              "Delete E29's history to remove the name from reports.",
            ],
            consequence: [
              "Dữ liệu lịch sử không cấp quyền. Xóa nó làm mất bằng chứng mà vẫn chưa xác minh được quyền thực tế.",
              "Historical data does not grant access. Deleting it destroys evidence without establishing the current access state.",
            ],
          },
        ],
      },
    },
  },
];

export const employeeCase: ProjectCase = {
  id: "xuong-son-tra",
  draftPrefix: "employee-son-tra-",
  title: ["Quản lý nhân viên Xưởng Sơn Trà", "Sơn Trà Employee Management"],
  scenarioIds: [
    "xuong-son-tra",
    "xuong-son-tra-delegate",
    "xuong-son-tra-exit",
  ],
  references: [
    "ba-life-cycle",
    "ba-rules",
    "owasp-authorization",
    "owasp-log",
    "ba-assess-change",
    "istqb-acceptance-testing",
  ],
  sections: [
    {
      name: [
        "E00 · Bối cảnh, phạm vi và thước đo",
        "E00 · Brief, scope and measures",
      ],
      text: [
        "Xưởng Sơn Trà là doanh nghiệp hư cấu đang gộp sổ nhân sự và danh sách quyền ứng dụng quản lý vật tư. Hạnh duyệt quyết định nhân sự và cho mở hệ mới, Liêm thi hành quyền, Mai duyệt dự phòng, Bình bàn giao chuyển đổi và Yến kiểm thử. Đợt thử chỉ bao gồm chuyển nhóm, duyệt thay đơn vật tư thường và thu quyền khi nghỉ. Lương, phúc lợi, hồ sơ y tế ngoài phạm vi. Mục tiêu: không có quyền ngoài phạm vi trong 30 lần kiểm tại mốc chuyển và ít nhất 29/30 thay đổi quyền có kết quả xác nhận trong 15 phút kể từ giờ hiệu lực. Lượt hết giờ hoặc thiếu dấu xác nhận vẫn nằm trong mẫu. Quy tắc tại đây là giả định nội bộ của bài tập.",
        "Fictional Sơn Trà Workshop is reconciling its HR register with access assignments in a materials app. Hạnh approves personnel decisions and go-live, Liêm manages access, Mai handles backup approvals, Bình owns cutover and Yến tests. The pilot covers transfer, delegated approval for routine supplies and offboarding. Payroll, benefits and health records are excluded. Targets are zero out-of-scope permissions across 30 cutover checks and at least 29 of 30 access changes confirmed within 15 minutes of effect. Include timeouts and missing acknowledgments in the denominator. This is a fictional internal policy.",
      ],
    },
    {
      name: ["E01–E04 · Hộp hồ sơ mẫu", "E01–E04 · Synthetic evidence packet"],
      text: [
        "Các ca dùng mã giả, giờ Việt Nam (UTC+7) và có thể kiểm riêng. Thời điểm ghi quyết định và lúc quyền có hiệu lực là hai trường khác nhau.",
        "Fixtures use synthetic IDs and Vietnam time (UTC+7), and can be tested independently. Decision timestamp and effective timestamp are separate fields.",
      ],
      records: [
        {
          id: "E01 / E17, P-71",
          detail: [
            "Quyết định M-17 ký lúc 15:40 ngày 15/10. Hiệu lực 08:00 ngày 16/10. E17 rời Mua hàng sang Kho; P-71 đang chờ duyệt trong Mua hàng. Nhật ký thử lúc 08:00 báo cấp Kho thành công, thu Mua hàng chưa có xác nhận.",
            "M-17 was approved at 15:40 on 15 October, effective 08:00 on 16 October. E17 moves from Purchasing to Warehouse. P-71 is pending in Purchasing. The 08:00 test records a Warehouse grant and no acknowledgment of Purchasing revocation.",
          ],
        },
        {
          id: "E02 / D-08, P-72, P-73",
          detail: [
            "Ủy quyền D-08 cho Thư, chỉ duyệt đơn vật tư thường của Mua hàng từ 13:00 đến trước 17:00 ngày 16/10. Thư tạo P-72. P-73 do E20 tạo và thuộc phạm vi. Kiểm riêng hai lệnh P-73 lúc 16:59:59 và 17:00:00.",
            "D-08 delegates routine Purchasing supply approvals to Thư from 13:00 through just before 17:00 on 16 October. Thư created P-72. E20 created in-scope P-73. Independently test P-73 actions at 16:59:59 and 17:00:00.",
          ],
        },
        {
          id: "E03 / E29, X-29",
          detail: [
            "Nhân sự duyệt nghỉ lúc 17:30, hiệu lực 18:00 ngày 16/10. 17:58 E29 đang có phiên đăng nhập. 18:01 hệ mới chặn nghiệp vụ cần quyền, hệ cũ chưa có kết quả kiểm. Phiếu P-81 do E29 duyệt tuần trước vẫn phải tra được.",
            "HR approved exit at 17:30, effective 18:00 on 16 October. E29 had an active session at 17:58. At 18:01 the new app denies protected work; the legacy app is unverified. P-81, approved last week by E29, must remain traceable.",
          ],
        },
        {
          id: "E04 / B-01",
          detail: [
            "Ảnh chụp chuyển hệ lúc 17:45 có 70 mã nhân viên. Đối soát trước mở lúc 18:15 cho thấy 69 mã có thông tin quyền đã khớp; E29 chưa khớp trạng thái nghỉ với sổ quyền hệ cũ. CR-21 đề nghị miễn bước kiểm hệ cũ cho kịp giờ.",
            "The 17:45 cutover snapshot contains 70 employee IDs. Before the 18:15 launch, 69 have reconciled access; E29's exit is unmatched against the legacy access register. CR-21 requests skipping the legacy check to meet the deadline.",
          ],
        },
      ],
    },
    {
      name: [
        "E05 · Quy trình và quy tắc đề xuất",
        "E05 · Proposed processes and rules",
      ],
      text: [
        "Hiện tại nhân sự gửi bảng, quản lý dặn qua tin nhắn và Liêm cập nhật hai hệ lần lượt. Luồng thử nhận quyết định có mã và mốc hiệu lực. Trước giờ chỉ lưu chờ; đúng giờ chuyển vai mà không tạo khoảng hai vai cùng xử lý. Nếu chưa xác nhận được thu/cấp, chặn quyền chịu tác động, ghi chờ và chuyển Liêm đối soát. Duyệt thay cần đúng vai, nhóm, loại đơn, thời hạn và khác người tạo. Thu quyền đúng giờ nghỉ; các quyền gắn với phiên đã mở cũng phải được đánh giá lại khi thao tác. Giữ bản ghi quá khứ để người có quyền tra; chỉ ghi mã, vai, thời điểm, lý do và kết quả cần cho kiểm tra, không ghi mật khẩu hay thông tin riêng không liên quan.",
        "Today HR sends a sheet, managers use messages and Liêm updates two apps separately. The pilot accepts an approved decision ID and effective time. Store it as pending beforehand; change roles at effect without concurrent usable roles. If grant or revocation cannot be confirmed, deny affected access, record pending and assign Liêm to reconcile. Delegation checks role, department, request type, time and separation from the requester. Remove privileges at exit time, including reevaluating protected actions from open sessions. Retain prior records for authorized review; log necessary IDs, roles, times, reasons and outcomes, and exclude passwords and unrelated personal data.",
      ],
    },
    {
      name: [
        "E06 · Chuyển hệ, thay đổi và điều kiện dừng",
        "E06 · Cutover, change and stop conditions",
      ],
      text: [
        "Bình nhập ảnh chụp 17:45, phát lại thay đổi tới 18:15, so theo mã nhân viên và quyết định mới nhất, giao trường hợp không khớp cho Liêm. Dừng mở quyền nếu còn sai khác trọng yếu hoặc phiên cũ vẫn thực hiện được nghiệp vụ sau giờ nghỉ. Hạnh duyệt sau khi Yến chạy lại và Liêm xác nhận bản ghi cả hai hệ. CR-21 cần đánh giá mục tiêu thời gian, trường hợp sai quyền chưa phát hiện và phương án chỉ mở nhóm đã xác minh khi được duyệt. Bàn giao phải chứa mốc cắt, kết quả đối chiếu, chủ từng ngoại lệ, ảnh chụp đã hạn chế dữ liệu và điều kiện mở lại.",
        "Bình imports the 17:45 baseline, replays events through 18:15, matches employee IDs to latest decisions and routes discrepancies to Liêm. Pause activation for a material mismatch or a legacy session retaining protected access beyond the exit time. Hạnh authorizes after Yến retests and Liêm verifies both systems. CR-21 must assess time benefits, undetected access errors and a verified-only group release if approved. Handover covers the cutoff, reconciliation results, exception owners, privacy-limited evidence and restart conditions.",
      ],
    },
  ],
  assignments: [
    {
      id: "discovery",
      title: [
        "1. Đối chiếu thay đổi nhân sự và quyền",
        "1. Reconcile personnel and access evidence",
      ],
      prompt: [
        "Lập hai dòng thời gian E17 và E29. Tách điều đã duyệt, dấu thực thi, điều chưa có bằng chứng và người xác minh. Nêu cách đo chỉ số 29/30.",
        "Build E17 and E29 timelines. Separate approvals, execution evidence, gaps and verification owners. Define the 29/30 measure.",
      ],
      solution: [
        "M-17 ký chiều 15, hiệu lực 08:00 ngày 16. Có xác nhận cấp Kho nhưng chưa chứng minh thu Mua hàng; Liêm kiểm cả hai nơi và giao lại P-71 dù quyền cũ đang chờ. X-29 ký 17:30, hiệu lực 18:00; dấu từ chối 18:01 chứng minh hệ mới trong ca kiểm, chưa nói gì về hệ cũ. Dùng 30 thay đổi hợp lệ, đếm thay đổi có đủ xác nhận đúng phạm vi trong 15 phút tính từ hiệu lực. Thiếu xác nhận và hết thời gian tính là chưa đạt.",
        "M-17 was approved on the 15th and became effective at 08:00 on the 16th. Warehouse grant is recorded but Purchasing revocation is unconfirmed; Liêm verifies both apps while P-71 is reassigned. X-29 was approved at 17:30 and effective at 18:00. The 18:01 denial validates that check in the new app only. Across 30 eligible changes, count those with complete scope confirmation within 15 minutes of effect; missing evidence and timeouts fail.",
      ],
      rubric: [
        "Có hai cặp mốc khác nhau, dẫn mã bằng chứng, phân công bước kiểm và mẫu số có cả ca lỗi.",
        "Distinguishes both timeline pairs, cites evidence and owners, and retains failures in the denominator.",
      ],
      lessonIds: ["elicitation-05", "thinking-05"],
    },
    {
      id: "model",
      title: [
        "2. Mô hình hóa quyền theo thời gian",
        "2. Model time-based role assignments",
      ],
      prompt: [
        "Vẽ trạng thái của quyết định chuyển nhóm và bảng quan hệ Nhân viên, Vai, Quyền có thời hạn, Đơn đang chờ. Nêu kết quả trước 08:00, đúng 08:00 và khi thu quyền chưa xác nhận.",
        "Model the transfer decision and relationships among Employee, Role, Effective Assignment and Pending Request. Specify outcomes before 08:00, at 08:00 and with unconfirmed revocation.",
      ],
      solution: [
        "M-17: Đã duyệt chờ hiệu lực → Đang đối soát nếu thiếu dấu thu/cấp → Đã áp dụng khi có kết quả cả hai; có nhánh sửa lỗi do Liêm nhận. Trước 08:00 quyền cũ đúng chính sách; từ 08:00, chỉ vai Kho sau khi đã xác nhận, nếu chưa thì chặn thao tác chịu tác động và báo đang đối soát. Nhân viên liên kết vai qua bản ghi có hiệu lực và hết hiệu lực. P-71 giữ mã đơn và lịch sử, người được phép mới nhận duyệt.",
        "M-17 goes from Approved/Pending to Reconciling when either acknowledgment is missing, then Applied when both are verified. Liêm owns any correction. Before 08:00 old access remains within policy. From 08:00 only confirmed Warehouse access is allowed; affected actions are restricted while unresolved. Employees relate to roles through effective-dated assignments. P-71 retains its ID and history and goes to an authorized approver.",
      ],
      rubric: [
        "Có biên theo giờ, điều kiện chặn khi chưa xác nhận, và tách vai truy cập khỏi lịch sử đơn.",
        "Includes effective cutoff, restricted pending state and separation of access from historical request records.",
      ],
      lessonIds: ["system-08", "system-10", "tech-13"],
    },
    {
      id: "rules",
      title: [
        "3. Lập quy tắc duyệt thay và nhật ký",
        "3. Specify delegation and audit rules",
      ],
      prompt: [
        "Viết bảng quyết định cho Thư với P-72, P-73 lúc hai phía mốc hết hạn, và một đơn sai nhóm. Ghi kết quả, người tiếp nhận và trường nhật ký cần có.",
        "Write a decision table for Thư and P-72, P-73 on both sides of expiry, and an out-of-department request. Record result, next owner and required audit fields.",
      ],
      solution: [
        "P-72 không được Thư tự duyệt; chuyển Mai. P-73 xét độc lập: 16:59:59 đúng phạm vi thì được duyệt, 17:00:00 thì từ chối do hết hiệu lực; chuyển người hiện đủ quyền. Đơn sai nhóm bị từ chối trong cả hai thời điểm. Ghi mã quyết định, nhân viên thực hiện, mã ủy quyền nếu dùng, mốc theo hệ thống, đối tượng, kết quả và lý do. Khôi phục lịch sử trên màn hình chỉ cho người có quyền, không gắn lại quyền đã hết hạn.",
        "Deny Thư's self-approval of P-72 and route to Mai. For independent P-73 runs, permit at 16:59:59 if in scope and deny at 17:00:00, routing to an authorized owner. Deny out-of-department approval at either time. Record decision ID, actual actor, delegation ID if used, system timestamp, target, outcome and reason. Make history available only to authorized viewers without restoring expired privileges.",
      ],
      rubric: [
        "Có đủ biên thời gian, phạm vi, tách người tạo và người duyệt, cùng nhật ký có thể kiểm.",
        "Includes time boundaries, scope, separation of requester and approver, and observable audit evidence.",
      ],
      lessonIds: ["doc-04", "test-04", "tech-16"],
    },
    {
      id: "delivery",
      title: [
        "4. Chuẩn bị nghiệm thu và chuyển hệ",
        "4. Prepare acceptance and cutover",
      ],
      prompt: [
        "Viết năm ca nghiệm thu: chuyển vai, đồng bộ thiếu dấu, duyệt thay sát biên, nghỉ khi còn phiên và nhập lại dữ liệu đầu kỳ. Đưa ra quyết định cho CR-21 khi còn 1/70 chưa khớp. Xuất hồ sơ sau khi tự rà.",
        "Write five UAT cases for transfer, partial synchronization, delegation expiry, offboarding with an open session and baseline replay. Decide on CR-21 with one unmatched case out of 70. Export the portfolio after review.",
      ],
      solution: [
        "Kiểm thu/cấp đúng giờ, chặn thao tác nếu thiếu xác nhận, từ chối đúng 17:00, không cho thao tác của E29 sau 18:00 trong cả hai hệ và ảnh cũ không cấp lại quyền. P-81 vẫn tra được với vai được phép. 69/70 không đủ để coi ca nghỉ đã an toàn. Hoãn CR-21; Bình giữ cửa sổ, Liêm làm rõ E29, Yến kiểm lại, Hạnh duyệt mở khi đủ bằng chứng. Hồ sơ có mốc chốt, danh sách vấn đề đang mở, người tiếp nhận và cách xác nhận sau bàn giao.",
        "Verify grant and revocation at effect, deny protected actions where acknowledgments are incomplete, deny at 17:00, block E29's post-18:00 actions in both apps and prevent stale import from restoring privileges. P-81 remains visible to authorized reviewers. 69/70 does not clear the exit exception. Defer CR-21. Bình manages the window, Liêm resolves E29, Yến retests and Hạnh authorizes reopening on evidence. Document cutoff, open items, receiving owner and post-handover verification.",
      ],
      rubric: [
        "Năm ca có dấu quan sát được; có điều kiện dừng và mở lại, người duyệt, và giới hạn của 69/70.",
        "Includes five evidence-bearing tests, stop and restart conditions, authority and the limit of the 69/70 result.",
      ],
      lessonIds: ["requirements-10", "test-08", "project-09", "career-03"],
    },
  ],
};
