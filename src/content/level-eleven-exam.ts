import type { Item } from "./level-zero-exam";

export const testingExamForms: Item[][] = [
  [
    {
      id: "exam-11-a01",
      lesson: "test-01",
      prompt: [
        "Người bán vé nói “có thể giữ chỗ 10 phút”, nhưng quy định bán ghi 5 phút. QA cần chuẩn bị ca hết hạn. BA làm gì?",
        "A cinema clerk says seats are held for ten minutes, but the sales rules say five. QA needs an expiry test. What should the BA do?",
      ],
      options: [
        [
          "Xin người có quyền xác nhận quy tắc và ghi bản căn cứ để QA dùng",
          "Get the rule owner to resolve the conflict and record the test basis",
        ],
        ["Chọn 10 vì dễ thử hơn", "Choose ten because it is easier to test"],
        [
          "Chạy đúng giờ nào tiện rồi ghi đạt",
          "Run at a convenient time and mark it passed",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Cần kỳ vọng được chốt và lần lại được.",
          "The expected outcome needs an authorized, traceable basis.",
        ],
        [
          "Tiện thử không phải bằng chứng nghiệp vụ.",
          "Convenience does not establish the rule.",
        ],
        [
          "Kỳ vọng phải có trước khi kết luận.",
          "A pass requires an agreed expectation.",
        ],
      ],
    },
    {
      id: "exam-11-a02",
      lesson: "test-02",
      prompt: [
        "Thư viện thử từ chối người mượn đã hết hạn. Cách viết ca nào cho người khác làm lại được?",
        "A library tests rejection of an expired membership. Which case can another tester reproduce?",
      ],
      options: [
        [
          "Thử chức năng mượn và xem lỗi",
          "Try borrowing and look for an error",
        ],
        [
          "Dùng tài khoản thử hết hạn hôm qua, mở sách A còn sẵn, bấm mượn và kiểm cảnh báo cùng trạng thái sách còn sẵn",
          "Use a fixture that expired yesterday, open available book A, submit a loan and verify the warning and unchanged book status",
        ],
        [
          "Nhờ người viết ca trình diễn miệng",
          "Ask the author to demonstrate it verbally",
        ],
      ],
      answer: 1,
      explanations: [
        [
          "Chưa nêu điều kiện và kết quả cụ thể.",
          "Missing setup and expected results.",
        ],
        [
          "Có dữ liệu, thao tác và hai điều quan sát được.",
          "Identifies fixture, operation and both observables.",
        ],
        [
          "Không tự làm lại được từ ghi chép.",
          "The written case remains unreproducible.",
        ],
      ],
    },
    {
      id: "exam-11-a03",
      lesson: "test-04",
      prompt: [
        "Túi quà cho chọn 2–6 món, tính cả 2 và 6. Bộ nào kiểm hai giá trị liền kề quanh cả hai biên?",
        "A gift bag accepts 2–6 items inclusive. Which set checks adjacent values around both boundaries?",
      ],
      options: [
        ["2, 4, 6", "2, 4, 6"],
        ["0, 2, 6, 9", "0, 2, 6, 9"],
        ["1, 2, 6, 7", "1, 2, 6, 7"],
      ],
      answer: 2,
      explanations: [
        [
          "Thiếu giá trị liền sát từ chối.",
          "Missing adjacent rejected values.",
        ],
        ["0 và 9 không sát biên.", "0 and 9 are not adjacent to the limits."],
        [
          "Có sát trong và sát ngoài ở mỗi biên.",
          "Includes accepted and rejected neighbors at both boundaries.",
        ],
      ],
    },
    {
      id: "exam-11-a04",
      lesson: "test-05",
      prompt: [
        "Một rạp bán lại vé chỉ khi ghế còn và giờ chiếu chưa bắt đầu. Ca “hết ghế, đã chiếu” chưa chạy. Báo độ phủ gì nếu ba tổ hợp khác đều chạy và đạt?",
        "A cinema resells tickets only when seats remain and the show has not started. “Sold out and started” remains unexecuted. What is the coverage if all other combinations ran and passed?",
      ],
      options: [
        [
          "3/4 tổ hợp đã chạy và 3/3 ca đã chạy đạt",
          "3/4 combinations exercised and 3/3 executed cases passed",
        ],
        ["4/4 vì biết quy tắc", "4/4 because the rule is understood"],
        ["0/4 vì chưa xong", "0/4 because work remains"],
      ],
      answer: 0,
      explanations: [
        [
          "Hai mẫu số trả lời hai câu hỏi khác nhau.",
          "The two denominators answer different questions.",
        ],
        [
          "Hiểu quy tắc chưa phải bằng chứng chạy.",
          "Knowing a rule is not executing it.",
        ],
        [
          "Ba tổ hợp đã có kết quả.",
          "Three combinations have execution evidence.",
        ],
      ],
    },
    {
      id: "exam-11-a05",
      lesson: "test-06",
      prompt: [
        "Một khách sạn có ba yêu cầu. Ca của A đạt, ca của B bị chặn, C thiếu ca. Tỷ lệ có thiết kế và thực thi đủ theo yêu cầu là gì?",
        "A hotel tracks three requirements. A passed, B was blocked and C has no case. What are design and execution coverage?",
      ],
      options: [
        ["1/3 thiết kế và 2/3 thực thi", "1/3 design and 2/3 execution"],
        ["2/3 thiết kế và 1/3 thực thi", "2/3 design and 1/3 execution"],
        ["2/3 cả hai", "2/3 for both"],
      ],
      answer: 1,
      explanations: [
        ["B có ca nhưng không thực thi.", "B has a case but did not execute."],
        [
          "Hai yêu cầu có ca, chỉ A đã chạy.",
          "Two have cases and only A executed.",
        ],
        ["Ca bị chặn chưa thực thi.", "A blocked case did not run."],
      ],
    },
    {
      id: "exam-11-a06",
      lesson: "test-07",
      prompt: [
        "In phiếu giá cuối tháng dùng mẫu bị sai tiền, nhưng việc in mẫu này đang tắt và tới tháng sau mới cần. Xử lý nào có căn cứ?",
        "A month-end price printout shows a wrong total. That template is disabled and not needed until next month. What is a defensible response?",
      ],
      options: [
        [
          "Xếp nhẹ vì chưa ai dùng",
          "Rate minor because it is not currently used",
        ],
        [
          "Xóa phiếu khi đã tắt",
          "Delete the defect after disabling the template",
        ],
        [
          "Ghi tác động của sai tiền, kiểm cách tắt và gắn điều kiện sửa trước khi dùng mẫu lại",
          "Record the impact of the bad total, verify containment and require a fix before re-enabling",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Việc chưa dùng ảnh hưởng ưu tiên.",
          "Current exposure affects priority.",
        ],
        [
          "Vẫn cần lưu vết và điều kiện xử lý.",
          "The risk and reopening conditions remain.",
        ],
        [
          "Tách hậu quả với khi nào cần sửa.",
          "This separates consequences from timing.",
        ],
      ],
    },
    {
      id: "exam-11-a07",
      lesson: "test-09",
      prompt: [
        "Kho mở máy quét mới ở cửa A. Hai kiện đã được quét bằng bản mới trước khi phải quay lại. Việc nào cần trước khi làm ở bản cũ?",
        "A warehouse pilots new scanning at door A. Two parcels were scanned on the new build before reverting. What must happen before the old workflow resumes?",
      ],
      options: [
        [
          "Đối soát hai kiện với nhật ký và trạng thái hiện tại trước khi đưa lại vào hàng",
          "Reconcile both parcels with the log and current state before returning work to the queue",
        ],
        ["Quét lại vô điều kiện", "Rescan both unconditionally"],
        ["Xóa nhật ký phiên mới", "Delete the new session log"],
      ],
      answer: 0,
      explanations: [
        [
          "Ngăn xử lý lại kiện đã hoàn tất.",
          "This prevents repeating completed work.",
        ],
        [
          "Có thể phát sinh bản ghi trùng.",
          "Unconditional rescanning could duplicate records.",
        ],
        ["Mất bằng chứng đối soát.", "That destroys reconciliation evidence."],
      ],
    },
    {
      id: "exam-11-a08",
      lesson: "test-10",
      prompt: [
        "Ca mới có 76/100 đạt, nhưng thiếu thời gian của 4 lượt và mục tiêu là 80/100. Nói gì?",
        "A new shift has 76/100 verified successes, with four timestamps unknown and a target of 80/100. What can you say?",
      ],
      options: [
        [
          "Đạt vì 76/96 gần 80%",
          "The target was met because 76/96 is near 80%",
        ],
        [
          "Xác minh được 76%; chỉ có thể chạm 80% nếu cả bốn lượt chưa rõ đều đạt",
          "Verified at 76%; it can reach 80% only if all four unknowns succeeded",
        ],
        ["Chắc chắn không thể đạt", "It is impossible to reach the target"],
      ],
      answer: 1,
      explanations: [
        [
          "Không được tự đổi mẫu số đã định.",
          "Do not silently change the denominator.",
        ],
        [
          "Giữ điều kiện của kết luận và chỉ rõ thiếu gì.",
          "Keeps the calculation and states what evidence is missing.",
        ],
        [
          "Nếu cả bốn đạt, tổng đúng bằng 80.",
          "Four more successes would reach 80.",
        ],
      ],
    },
  ],
  [
    {
      id: "exam-11-b01",
      lesson: "test-03",
      prompt: [
        "Tủ nhận đồ mất kết nối sau lệnh mở. Khách chưa thấy báo thành công. Ca ngoại lệ nên kiểm điều gì khi có mạng lại?",
        "A pickup locker loses its connection after an open command and shows no success. What should the exception test check when connectivity resumes?",
      ],
      options: [
        [
          "Bấm lại và bỏ qua lần đầu",
          "Submit again and ignore the first attempt",
        ],
        [
          "Tra lệnh đầu và trạng thái tủ trước khi gửi lại",
          "Check the original command and locker state before deciding whether to retry",
        ],
        ["Tự coi món đã được nhận", "Assume the item was collected"],
      ],
      answer: 1,
      explanations: [
        [
          "Gửi lại ngay có thể gây thao tác trùng.",
          "Immediate retry can repeat the action.",
        ],
        [
          "Mất phản hồi không cho biết hệ thống đã làm gì.",
          "A missing response does not establish the outcome.",
        ],
        [
          "Chưa có bằng chứng khách nhận.",
          "There is no evidence of collection.",
        ],
      ],
    },
    {
      id: "exam-11-b02",
      lesson: "test-04",
      prompt: [
        "Hệ thống đăng ký lớp cho học viên tuổi nguyên từ 16 đến 18. Với phạm vi chỉ xét quy tắc tuổi, 16 và 18 thuộc về đâu?",
        "A class admits integer ages 16–18. For the age rule alone, how do 16 and 18 partition?",
      ],
      options: [
        ["Hai nhóm bị từ chối khác nhau", "Two rejected partitions"],
        [
          "Một giá trị bị từ chối, một được nhận",
          "One rejected and one accepted",
        ],
        [
          "Cùng nhóm chấp nhận, ở hai đầu vùng hợp lệ",
          "The accepted partition, on its two boundaries",
        ],
      ],
      answer: 2,
      explanations: [
        ["Cả hai thỏa quy tắc.", "Both satisfy the rule."],
        [
          "16 và 18 đều nằm trong khoảng tính cả biên.",
          "Both limits are inclusive.",
        ],
        [
          "Biên khác nhau nhưng cùng cách xử lý theo quy tắc này.",
          "The boundaries differ but expected treatment is the same.",
        ],
      ],
    },
    {
      id: "exam-11-b03",
      lesson: "test-05",
      prompt: [
        "Khi quá hạn và chưa thanh toán cùng lúc, một hệ thống hiện lời nhắc gia hạn, hệ khác hiện thanh toán. Chưa có quy tắc ưu tiên. BA làm gì?",
        "When a renewal is overdue and unpaid, one workflow prompts renewal, another prompts payment. No precedence rule exists. What should the BA do?",
      ],
      options: [
        [
          "Thêm tổ hợp vào bảng và nhờ người có quyền chốt hành động mong đợi",
          "Add that combination to the table and ask the rule owner to choose the expected action",
        ],
        ["Chọn lời nào ngắn hơn", "Choose the shorter text"],
        ["Đánh dấu cả hai hệ cùng đạt", "Mark both implementations passing"],
      ],
      answer: 0,
      explanations: [
        [
          "Tổ hợp giúp hỏi đúng chỗ đang mâu thuẫn.",
          "The combination makes the discrepancy concrete for decision.",
        ],
        [
          "Độ dài không quyết quy tắc.",
          "Text length does not determine policy.",
        ],
        ["Kỳ vọng còn bỏ ngỏ.", "The expected result is unresolved."],
      ],
    },
    {
      id: "exam-11-b04",
      lesson: "test-06",
      prompt: [
        "Bản 3 cho lỗi xuất hóa đơn. Bản 4 đã tạo mã nhưng ca lỗi cũ chưa chạy lại. Trong bảng nối nên ghi gì?",
        "Invoice export fails on v3. A v4 build exists but the failing test has not rerun. What belongs in the trace matrix?",
      ],
      options: [
        [
          "Ghi đạt bản 4 vì có mã mới",
          "Mark v4 passing because a build exists",
        ],
        [
          "Giữ bằng chứng lỗi bản 3, thêm bản 4 chờ kiểm lại",
          "Retain the v3 failure and record v4 as awaiting confirmation",
        ],
        [
          "Xóa mã ca cũ sau khi ghép mã mới",
          "Delete old case identifiers after the new build",
        ],
      ],
      answer: 1,
      explanations: [
        [
          "Bản mới chưa phải kết quả kiểm.",
          "A build is not a passing test result.",
        ],
        [
          "Tách bằng chứng theo phiên bản và lần chạy.",
          "Keeps evidence versioned and traceable.",
        ],
        ["Làm mất thông tin truy vết.", "This destroys traceable evidence."],
      ],
    },
    {
      id: "exam-11-b05",
      lesson: "test-07",
      prompt: [
        "Cửa hàng đổi từ một quầy sang ba quầy, cùng dùng bước tìm hóa đơn có lỗi chậm nhưng vẫn hoàn tất. Tác động mỗi lần vẫn như cũ. Điều gì cần xem lại trước?",
        "A shop moves from one to three counters using the same slow but functioning invoice lookup. Per-use impact is unchanged. What should be revisited first?",
      ],
      options: [
        [
          "Đổi mô tả thành nghiêm trọng nhất ngay",
          "Immediately label it most severe",
        ],
        ["Đóng lỗi vì vẫn hoàn tất", "Close it because work completes"],
        [
          "Xem lại ưu tiên dựa trên số quầy và lưu lượng sẽ gặp lỗi",
          "Revisit priority using the increased exposure and expected volume",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Chưa có căn cứ thay mức tác động theo thang đã dùng.",
          "No evidence supports changing the impact rating on the agreed scale.",
        ],
        [
          "Chậm vẫn gây ảnh hưởng và có thể lan rộng.",
          "Delay still affects work and exposure can grow.",
        ],
        [
          "Mức cần xử lý có thể thay khi nhiều lượt bị ảnh hưởng.",
          "Increased exposure may change how urgently to address it.",
        ],
      ],
    },
    {
      id: "exam-11-b06",
      lesson: "test-08",
      prompt: [
        "UAT ở kho bắt buộc nhân viên ca đêm bàn giao kiện chưa rõ vị trí. Bản thử có đủ dữ liệu nhưng chưa cấp vai trò cho ca đêm. Ghi gì?",
        "Warehouse UAT requires night staff to hand over parcels with uncertain location. Fixtures are ready but night access is missing. What should be recorded?",
      ],
      options: [
        [
          "Bị chặn, giao việc cấp quyền và đặt lịch có người ca đêm thử",
          "Blocked; assign access provisioning and reschedule with night staff",
        ],
        ["Đạt vì dữ liệu đủ", "Passed because fixtures are ready"],
        [
          "Dev chạy tài khoản quản trị rồi đánh dấu đạt tự bàn giao",
          "Have a developer use admin and mark acceptance passed",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Phần thiếu là quyền và bằng chứng từ vai trò đúng.",
          "The missing elements are access and role-appropriate evidence.",
        ],
        [
          "Dữ liệu không thay người thao tác.",
          "Fixtures do not replace the role.",
        ],
        [
          "Tài khoản quản trị không đại diện nghiệp vụ.",
          "Admin privileges are not representative.",
        ],
      ],
    },
    {
      id: "exam-11-b07",
      lesson: "test-09",
      prompt: [
        "Nhà sách ký nghiệm thu quầy lấy sách nhưng chưa tập cách xử lý khi hóa đơn in chậm. Quản lý muốn mở toàn bộ. BA trình gì?",
        "A bookstore signs off pickup, but delayed-print recovery is unrehearsed. The manager wants to open every desk. What should the BA present?",
      ],
      options: [
        [
          "Mở vì kết quả UAT thay cho diễn tập",
          "Open because sign-off replaces operational rehearsal",
        ],
        [
          "Ghi khoảng trống sẵn sàng, chỉ định chủ phương án và kiểm lại trước quyết định mở phạm vi liên quan",
          "Document the readiness gap, assign fallback ownership and verify before opening affected scope",
        ],
        [
          "Xóa kế hoạch xử lý in chậm",
          "Remove the delayed-print response from the plan",
        ],
      ],
      answer: 1,
      explanations: [
        [
          "Nghiệm thu và sẵn sàng là hai việc có bằng chứng khác nhau.",
          "Acceptance and operational readiness require different evidence.",
        ],
        [
          "Cho người quyết định thấy còn thiếu gì và bước kiểm phù hợp.",
          "Gives the decision owner the gap and verification action.",
        ],
        ["Khoảng trống vẫn còn.", "The readiness gap remains."],
      ],
    },
    {
      id: "exam-11-b08",
      lesson: "test-10",
      prompt: [
        "Tỷ lệ xử lý đúng giờ tăng từ 72% lên 81%. Đồng thời có một đơn giao nhầm, vượt giới hạn bằng 0. Quyết định nào sát kế hoạch?",
        "On-time handling rises from 72% to 81%, but one wrong handover breaches the zero threshold. Which decision fits the plan?",
      ],
      options: [
        [
          "Mở rộng vì đã thêm 9 điểm phần trăm",
          "Expand because the rate increased nine percentage points",
        ],
        [
          "Loại đơn giao nhầm rồi tính lại",
          "Drop the wrong order and recalculate",
        ],
        [
          "Tạm hoãn mở rộng, rà sự cố và kiểm tra biện pháp xử lý trước khi quyết lại",
          "Hold expansion, review the incident and verify mitigation before deciding again",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Lợi ích thời gian chưa đáp ứng điều kiện an toàn.",
          "The speed gain does not meet the safety constraint.",
        ],
        ["Bỏ dữ liệu sẽ làm sai báo cáo.", "Exclusion distorts the result."],
        [
          "Phải giữ cả mục tiêu và giới hạn trong quyết định.",
          "Both the outcome and guardrail inform the decision.",
        ],
      ],
    },
  ],
];
