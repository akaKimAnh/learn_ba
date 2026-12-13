import type { Item } from "./level-zero-exam";

export const technicalExamForms: Item[][] = [
  [
    {
      id: "exam-9-a01",
      lesson: "tech-01",
      prompt: [
        "Khách mất mạng sau khi gửi đặt sân nhưng máy chủ có thể đã lưu. Bước phù hợp?",
        "Connectivity drops after a court booking, but the server may have saved it. What next?",
      ],
      options: [
        ["Gửi thêm ba lần.", "Submit three more times."],
        [
          "Tra theo mã theo dõi trước khi thử lại.",
          "Check the tracking reference before retrying.",
        ],
        ["Báo chắc chắn chưa đặt.", "Declare there is no booking."],
      ],
      answer: 1,
      explanations: [
        ["Có thể nhân đôi.", "This can duplicate a booking."],
        [
          "Xác định kết quả trước khi thay đổi.",
          "Reconcile before another write.",
        ],
        ["Không có phản hồi để kết luận.", "The outcome is unknown."],
      ],
    },
    {
      id: "exam-9-a02",
      lesson: "tech-03",
      prompt: [
        "API trả 202 cho yêu cầu xuất hóa đơn. Giao diện nên nói gì?",
        "An invoice export returns 202. What does the interface say?",
      ],
      options: [
        ["Đã có tệp để tải.", "The file is ready."],
        ["Địa chỉ bị hỏng.", "The address is broken."],
        [
          "Yêu cầu đã nhận, cho xem tiến độ.",
          "The request was accepted; offer a progress check.",
        ],
      ],
      answer: 2,
      explanations: [
        ["202 chưa nói xử lý xong.", "Processing is not yet proven."],
        [
          "Đây không phải kết quả không tìm thấy.",
          "This is not a not-found response.",
        ],
        [
          "Đúng trạng thái đang xử lý.",
          "This matches acceptance for processing.",
        ],
      ],
    },
    {
      id: "exam-9-a03",
      lesson: "tech-05",
      prompt: [
        "Chiều dài mã kho phải đúng ba ký tự nhưng schema cho hai. Việc nào hữu ích nhất?",
        "A warehouse code must have three characters but the schema permits two. What helps?",
      ],
      options: [
        [
          "Sửa quy tắc sau khi xác nhận và kiểm mẫu hai, ba ký tự.",
          "Confirm and correct the constraint, then check two- and three-character cases.",
        ],
        [
          "Giữ vì có một ví dụ ba ký tự.",
          "Keep it because an example has three characters.",
        ],
        ["Đổi tên tệp.", "Rename the file."],
      ],
      answer: 0,
      explanations: [
        [
          "Nối chính sách với ca ranh giới.",
          "Aligns policy and boundary checks.",
        ],
        ["Ví dụ không thay schema.", "An example does not override a schema."],
        ["Không đổi quy tắc.", "This does not change the constraint."],
      ],
    },
    {
      id: "exam-9-a04",
      lesson: "tech-07",
      prompt: [
        "Hai vị trí kho ở hai chi nhánh đều mang mã A01. Khi nào cặp chi nhánh và A01 phù hợp làm khóa?",
        "Two warehouses have A01. When does branch plus location code work as a key?",
      ],
      options: [
        [
          "Khi A01 được phép trùng trong cùng chi nhánh.",
          "When A01 can repeat within a branch.",
        ],
        [
          "Khi mã duy nhất trong mỗi chi nhánh và cả hai trường luôn có.",
          "When the code is unique per branch and both fields are present.",
        ],
        ["Khi bỏ mã chi nhánh.", "When the branch is omitted."],
      ],
      answer: 1,
      explanations: [
        ["Cặp vẫn có thể trùng.", "The pair could still repeat."],
        [
          "Đúng phạm vi duy nhất và không thiếu thành phần.",
          "The pair is unique and complete.",
        ],
        ["Hai vị trí vẫn nhập nhằng.", "The two records remain ambiguous."],
      ],
    },
    {
      id: "exam-9-a05",
      lesson: "tech-09",
      prompt: [
        "Quản lý chỉ cần mã hai lịch pending B017 và B019. Câu nào đáp ứng?",
        "A manager needs only pending booking IDs B017 and B019. Which query fits?",
      ],
      options: [
        ["SELECT * FROM bookings.", "SELECT * FROM bookings."],
        ["SELECT status FROM bookings.", "SELECT status FROM bookings."],
        [
          "SELECT booking_id FROM bookings WHERE status = 'pending'.",
          "SELECT booking_id FROM bookings WHERE status = 'pending'.",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Lấy cả dòng và cột ngoài phạm vi.",
          "It includes unrelated rows and columns.",
        ],
        ["Sai cột cần trả.", "It returns the wrong column."],
        ["Đúng cột và điều kiện.", "It selects the ID and filters by state."],
      ],
    },
    {
      id: "exam-9-a06",
      lesson: "tech-11",
      prompt: [
        "Muốn giữ mọi hội viên và chỉ ghép lần mượn quá hạn. Chọn cách nào?",
        "Keep every member and attach only overdue loans. Which join fits?",
      ],
      options: [
        [
          "LEFT JOIN từ hội viên, đặt điều kiện quá hạn trong ON.",
          "LEFT JOIN from members with the overdue restriction in ON.",
        ],
        ["INNER JOIN để bắt buộc có lần mượn.", "INNER JOIN requiring a loan."],
        [
          "LEFT JOIN rồi WHERE chỉ cho bảng mượn quá hạn.",
          "LEFT JOIN followed by WHERE on overdue loans.",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Giữ được người chưa có lần mượn khớp.",
          "Preserves unmatched members.",
        ],
        [
          "Làm mất người chưa có lần mượn.",
          "Drops members without a matching loan.",
        ],
        [
          "Điều kiện sau nối loại các dòng không khớp.",
          "The post-join filter drops unmatched rows.",
        ],
      ],
    },
    {
      id: "exam-9-a07",
      lesson: "tech-13",
      prompt: [
        "Nhân viên đăng nhập được nhưng bị cấm xem hồ sơ chi nhánh khác. Đây là kiểm gì?",
        "A signed-in clerk cannot view another branch’s records. What is being checked?",
      ],
      options: [
        ["Cú pháp JSON.", "JSON syntax."],
        [
          "Phân quyền theo đối tượng và chi nhánh.",
          "Authorization for the record and branch.",
        ],
        ["Thời gian phản hồi.", "Response time."],
      ],
      answer: 1,
      explanations: [
        [
          "Không liên quan phạm vi.",
          "This does not cover resource permissions.",
        ],
        [
          "Danh tính hợp lệ vẫn cần kiểm quyền.",
          "Identity does not establish access.",
        ],
        ["Tốc độ không quyết quyền.", "Timing does not decide permission."],
      ],
    },
    {
      id: "exam-9-a08",
      lesson: "tech-15",
      prompt: [
        "Tin hủy phiên bản 5 tới trước tin đặt phiên bản 4. Nguồn chốt trạng thái theo phiên bản. Kết quả?",
        "Cancellation version 5 arrives before creation version 4. The source orders by version. What is expected?",
      ],
      options: [
        [
          "Khôi phục lịch vì tin đặt tới sau.",
          "Reopen because creation arrived later.",
        ],
        ["Tạo hai lịch.", "Create two bookings."],
        [
          "Giữ trạng thái bản 5 và ghi tin cũ.",
          "Keep version 5 and record the older delivery.",
        ],
      ],
      answer: 2,
      explanations: [
        ["Ngày tới không quyết phiên bản.", "Arrival is not authoritative."],
        ["Cùng một đối tượng.", "It is the same object."],
        ["Tránh ghi đè bằng bản cũ.", "Avoids stale data overwrite."],
      ],
    },
  ],
  [
    {
      id: "exam-9-b01",
      lesson: "tech-02",
      prompt: [
        "Cần đọc vé V04 sau khi máy khách chưa rõ kết quả. Hành động hợp lý?",
        "A client needs to check ticket V04 after an uncertain result. Which action fits?",
      ],
      options: [
        [
          "GET /tickets/V04 theo hợp đồng.",
          "GET /tickets/V04 under the contract.",
        ],
        ["POST tạo vé mới.", "POST to create another ticket."],
        ["DELETE vé.", "DELETE the ticket."],
      ],
      answer: 0,
      explanations: [
        [
          "Đọc trạng thái mà không yêu cầu tạo thêm.",
          "Read the state without creating another record.",
        ],
        ["Có thể nhân đôi.", "It could create a duplicate."],
        ["Không có yêu cầu xóa.", "Deletion was not requested."],
      ],
    },
    {
      id: "exam-9-b02",
      lesson: "tech-04",
      prompt: [
        "Kho cần mã 0008 qua tệp nhận. Dữ liệu nào phù hợp?",
        "The warehouse needs code 0008 in the received file. Which representation fits?",
      ],
      options: [
        ["Số 8.", "Numeric 8."],
        [
          'Chuỗi "0008" và quy tắc đích giữ số 0.',
          'Text "0008" with a target rule preserving zeroes.',
        ],
        ["null.", "null."],
      ],
      answer: 1,
      explanations: [
        ["Không giữ được mã ban đầu.", "It loses identifier characters."],
        ["Bảo toàn định danh qua chuyển đổi.", "Preserves the identifier."],
        ["Không có mã.", "It carries no identifier."],
      ],
    },
    {
      id: "exam-9-b03",
      lesson: "tech-06",
      prompt: [
        "Bạn bỏ mã thử và nhập sai số lượng trong một lượt, nhận 401. Muốn kiểm 422 thì làm gì?",
        "You omit the demo credential and use an invalid quantity, getting 401. How do you verify 422?",
      ],
      options: [
        ["Thử lại nguyên vẹn.", "Repeat without changes."],
        [
          "Lấy ảnh 401 làm chứng cứ 422.",
          "Use the 401 screenshot as proof of 422.",
        ],
        [
          "Khôi phục mã thử và giữ số lượng sai.",
          "Restore the credential and keep the invalid quantity.",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Quy tắc số lượng vẫn chưa được kiểm.",
          "The quantity rule is still untested.",
        ],
        [
          "Hai mã có ý nghĩa khác nhau.",
          "The statuses have different meanings.",
        ],
        ["Cô lập lỗi dữ liệu.", "Isolates validation."],
      ],
    },
    {
      id: "exam-9-b04",
      lesson: "tech-08",
      prompt: [
        "Một khách có nhiều lịch. Cột customer_id trong Booking nên có quy tắc gì?",
        "One customer can book repeatedly. How should Booking.customer_id behave?",
      ],
      options: [
        [
          "Tham chiếu khách hợp lệ và được phép lặp.",
          "Reference a valid customer and allow repeats.",
        ],
        ["Duy nhất trên toàn bảng Booking.", "Be unique throughout Booking."],
        ["Lưu tên quản lý thay cho mã.", "Store the manager name instead."],
      ],
      answer: 0,
      explanations: [
        ["Giữ liên hệ một–nhiều.", "Preserves one-to-many linkage."],
        ["Chặn lịch thứ hai.", "Would block repeated bookings."],
        ["Không nhận biết khách.", "Does not identify the customer."],
      ],
    },
    {
      id: "exam-9-b05",
      lesson: "tech-10",
      prompt: [
        "Một truy vấn trả ba nhóm với số đếm 4, 2 và 1. Bao nhiêu dòng gốc được đếm?",
        "A query yields three groups of 4, 2 and 1. How many input rows were counted?",
      ],
      options: [
        ["3.", "Three."],
        ["7.", "Seven."],
        ["4.", "Four."],
      ],
      answer: 1,
      explanations: [
        ["Đây là số nhóm.", "That is the number of groups."],
        ["Cộng số dòng trong ba nhóm.", "Sum the group counts."],
        ["Đây chỉ là một nhóm.", "That is a single group’s count."],
      ],
    },
    {
      id: "exam-9-b06",
      lesson: "tech-12",
      prompt: [
        "Tổng dòng nguồn và đích bằng nhau nhưng đích có mã lặp. Kiểm gì?",
        "Source and destination counts match but the target repeats an ID. What should you verify?",
      ],
      options: [
        ["Chỉ tổng đã đủ.", "Totals suffice."],
        ["Thứ tự màu hàng.", "Row colors."],
        [
          "So từng mã, số lần và trạng thái chuyển đổi.",
          "Compare each ID, frequency and mapped state.",
        ],
      ],
      answer: 2,
      explanations: [
        ["Tổng có thể che dòng mất.", "Totals can hide omissions."],
        ["Không kiểm dữ liệu.", "This does not verify values."],
        [
          "Tìm được bản ghi sai kể cả khi tổng bằng nhau.",
          "Detects record-level mismatches.",
        ],
      ],
    },
    {
      id: "exam-9-b07",
      lesson: "tech-14",
      prompt: [
        "Ứng dụng chỉ đọc giờ trống mà xin quyền xóa lịch. BA làm gì?",
        "A read-only availability app requests deletion access. What should the BA do?",
      ],
      options: [
        [
          "Rà nhu cầu và giới hạn quyền ở thao tác đọc đã xác nhận.",
          "Confirm the need and limit access to approved reads.",
        ],
        [
          "Duyệt vì dùng chung đăng nhập.",
          "Approve because sign-in is shared.",
        ],
        ["Giao mật khẩu cho ứng dụng.", "Give the app user passwords."],
      ],
      answer: 0,
      explanations: [
        ["Khớp phạm vi với mục đích.", "Aligns permission with purpose."],
        [
          "SSO không thay quyết định quyền.",
          "Shared sign-in does not grant resource permissions.",
        ],
        [
          "Không phải cách trao quyền giới hạn.",
          "Does not provide narrowly delegated access.",
        ],
      ],
    },
    {
      id: "exam-9-b08",
      lesson: "tech-16",
      prompt: [
        "Quản lý cần biết ai duyệt đổi lịch. Nhật ký nên giữ gì?",
        "A manager needs to know who approved a reschedule. What belongs in the log?",
      ],
      options: [
        ["Mật khẩu và toàn bộ ghi chú xe.", "Passwords and full repair notes."],
        [
          "Mã người duyệt, lịch, giờ, hành động và kết quả.",
          "Approver ID, booking ID, timestamp, action and outcome.",
        ],
        ["Tất cả ảnh hồ sơ khách.", "Every customer file photo."],
      ],
      answer: 1,
      explanations: [
        ["Thừa và chứa bí mật.", "Unnecessary and sensitive."],
        [
          "Đủ để trả lời câu hỏi kiểm tra.",
          "This provides accountability evidence.",
        ],
        ["Không phục vụ mục đích đã nêu.", "It exceeds the audit purpose."],
      ],
    },
  ],
];
