import type { Item } from "./level-zero-exam";

export const systemExamForms: Item[][] = [
  [
    {
      id: "exam-7-a01",
      lesson: "system-01",
      prompt: [
        "Khóa học dùng ví ngoài để thu phí. Khi vẽ phần mềm đăng ký lớp, thành phần nào thuộc biên của nó?",
        "A course platform uses an external wallet. What belongs inside the enrollment system boundary?",
      ],
      options: [
        ["Phát hành ví mới.", "Issuing new wallets."],
        [
          "Giữ chỗ và ghi kết quả thu phí cho mã đăng ký.",
          "Holding the place and recording payment status for enrollment.",
        ],
        ["Mọi thiết bị của người học.", "All learner devices."],
      ],
      answer: 1,
      explanations: [
        ["Thuộc dịch vụ bên ngoài.", "This belongs to the external service."],
        ["Trách nhiệm của hệ thống đăng ký.", "This is enrollment work."],
        [
          "Thiết bị không mặc định thuộc biên.",
          "Devices are not automatically part of the subject.",
        ],
      ],
    },
    {
      id: "exam-7-a02",
      lesson: "system-02",
      prompt: [
        "Mai đặt ghế cho mình, đồng thời đổi suất với quyền nhân viên. Biểu diễn thế nào?",
        "Mai buys a ticket and also edits screenings as an employee. How model this?",
      ],
      options: [
        [
          "Hai vai Khách và Nhân viên quản lý suất.",
          "Customer and Screening staff as separate roles.",
        ],
        ["Một actor Nút Đổi suất.", "One actor named Change button."],
        [
          "Một actor tên Mai cho mọi tương tác.",
          "One actor named Mai for every interaction.",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Vai phụ thuộc mục đích và quyền.",
          "Roles depend on responsibilities.",
        ],
        ["Nút là chi tiết giao diện.", "A button is an interface element."],
        [
          "Tên người che sự khác biệt vai.",
          "A person’s name obscures separate roles.",
        ],
      ],
    },
    {
      id: "exam-7-a03",
      lesson: "system-03",
      prompt: [
        "Use case “Hủy lịch đã đặt” chỉ mở khi có lịch hiệu lực. Sự kiện khởi động là gì?",
        "Cancel appointment is available for active bookings. What is its trigger?",
      ],
      options: [
        ["Lịch đã hủy.", "The appointment is canceled."],
        ["Có lịch hiệu lực.", "An active appointment exists."],
        ["Khách gửi yêu cầu hủy.", "The customer submits cancellation."],
      ],
      answer: 2,
      explanations: [
        ["Đây là kết quả.", "That is an outcome."],
        ["Đây là điều kiện đã có.", "That is a precondition."],
        ["Đây là sự kiện bắt đầu lượt.", "This starts the interaction."],
      ],
    },
    {
      id: "exam-7-a04",
      lesson: "system-04",
      prompt: [
        "Lượt mua vé đổi ghế, giá vừa tăng. Nhánh thay thế đúng quay lại đâu?",
        "A guest switches seats and the price rises. Where should the alternate flow rejoin?",
      ],
      options: [
        [
          "Xác nhận số tiền mới trước khi gửi thu.",
          "Review and confirm the new amount before payment.",
        ],
        ["Phát hành vé ngay.", "Issue the ticket immediately."],
        ["Mở cổng soát vé.", "Open the gate."],
      ],
      answer: 0,
      explanations: [
        [
          "Khách cần biết và xác nhận tổng mới.",
          "The new price needs consent.",
        ],
        ["Chưa có kết quả thu tiền.", "Payment has not been confirmed."],
        ["Chưa có vé hợp lệ.", "No ticket exists yet."],
      ],
    },
    {
      id: "exam-7-a05",
      lesson: "system-05",
      prompt: [
        "“Xuất hóa đơn điện tử” chỉ xảy ra khi khách yêu cầu. Use case “Thanh toán” vẫn hoàn chỉnh khi không có hóa đơn. Mũi tên extend đi đâu?",
        "An e-invoice is optional and Checkout is complete without it. Where does extend point?",
      ],
      options: [
        ["Từ Thanh toán đến Xuất hóa đơn.", "From Checkout to Issue invoice."],
        ["Từ Xuất hóa đơn đến Thanh toán.", "From Issue invoice to Checkout."],
        ["Từ khách đến hóa đơn.", "From customer to invoice."],
      ],
      answer: 1,
      explanations: [
        ["Đảo chiều phần bổ sung.", "This reverses extension direction."],
        ["Phần thêm trỏ về use case gốc.", "The extension points to its base."],
        ["Actor dùng đường liên hệ.", "Actors participate via associations."],
      ],
    },
    {
      id: "exam-7-a06",
      lesson: "system-06",
      prompt: [
        "Có hoặc không dùng điểm thưởng. Hai đường gặp nhau ở “Xác nhận giá”. Dùng nút nào?",
        "Apply or skip loyalty points. The alternative paths meet at Confirm price. Which node?",
      ],
      options: [
        ["Fork.", "Fork."],
        ["Join.", "Join."],
        ["Merge.", "Merge."],
      ],
      answer: 2,
      explanations: [
        ["Fork tách việc song song.", "Fork starts parallel paths."],
        ["Join chờ các đường vào.", "A join synchronizes incoming paths."],
        ["Một đường được chọn là đủ.", "Only one alternative needs to arrive."],
      ],
    },
    {
      id: "exam-7-a07",
      lesson: "system-07",
      prompt: [
        "Trợ lý gửi yêu cầu hoàn tiền rồi báo khách “đã hoàn” trước phản hồi bên tiền. Bản sequence sửa thứ tự nào?",
        "Support requests a refund, then confirms it before the provider replies. What order is correct?",
      ],
      options: [
        [
          "Gửi yêu cầu → nhận kết quả đúng mã → báo kết quả.",
          "Send request → receive matching result → notify the guest.",
        ],
        [
          "Gửi yêu cầu → báo hoàn tất luôn.",
          "Send request → immediately report completed.",
        ],
        [
          "Vẽ thông điệp phản hồi trước yêu cầu.",
          "Draw the reply before the request.",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Kết quả trả về có bằng chứng.",
          "A matching response provides evidence.",
        ],
        [
          "Thông điệp gửi không chứng minh hoàn tiền.",
          "Sending does not confirm a refund.",
        ],
        ["Phản hồi phụ thuộc yêu cầu.", "The response follows the request."],
      ],
    },
    {
      id: "exam-7-a08",
      lesson: "system-08",
      prompt: [
        "Đã tới hạn trả giữ, trạng thái chưa xác nhận. Nhãn nào đúng theo sự kiện, điều kiện, tác động?",
        "The hold cutoff arrives before confirmation. Which label expresses trigger, guard and effect?",
      ],
      options: [
        [
          "Hết hạn chỉ vì khách mở web.",
          "Expire when the visitor opens the site.",
        ],
        [
          "Đến 19h [chưa xác nhận] / thả ghế.",
          "19:00 [unconfirmed] / release seat.",
        ],
        ["Đã có vé / tăng số phòng.", "Ticket exists / add an auditorium."],
      ],
      answer: 1,
      explanations: [
        ["Không đúng mốc nghiệp vụ.", "Does not use the policy trigger."],
        [
          "Đủ mốc, điều kiện và việc thực hiện.",
          "Includes event, condition and effect.",
        ],
        [
          "Không liên quan vòng đời lượt giữ.",
          "Unrelated to the hold lifecycle.",
        ],
      ],
    },
  ],
  [
    {
      id: "exam-7-b01",
      lesson: "system-02",
      prompt: [
        "Ứng dụng mượn sách tra dữ liệu lưu bên trong nó và nhận kết quả từ cổng thành viên ngoài. Bên nào là actor?",
        "Library software reads internal records and receives verification from an external membership service. Which is an actor?",
      ],
      options: [
        ["Cổng thành viên ngoài.", "The external membership service."],
        ["Một dòng ISBN của sách.", "An ISBN value."],
        ["Nút Tra cứu.", "The Lookup button."],
      ],
      answer: 0,
      explanations: [
        [
          "Bên ngoài có tương tác với hệ thống.",
          "It is an external participant.",
        ],
        ["Mã là dữ liệu.", "A code is data."],
        [
          "Nút là cách hiện thực tương tác.",
          "A button implements an interaction.",
        ],
      ],
    },
    {
      id: "exam-7-b02",
      lesson: "system-03",
      prompt: [
        "Khách đổi giờ thuê sân nhưng chỗ mới vừa hết. Điều kiện sau nào bảo vệ lượt đặt cũ?",
        "A guest reschedules but the new slot was taken. Which outcome protects the old reservation?",
      ],
      options: [
        [
          "Xóa giờ cũ ngay khi mở trang.",
          "Delete the old booking on page load.",
        ],
        [
          "Giờ cũ còn hiệu lực, thông báo chỗ mới không còn.",
          "Old reservation remains active and the unavailable replacement is explained.",
        ],
        [
          "Sau khi đổi bị lỗi, ghi đã đổi.",
          "Mark changed despite the failure.",
        ],
      ],
      answer: 1,
      explanations: [
        ["Rủi ro mất cả hai chỗ.", "Risks losing both times."],
        [
          "Có kết quả dữ liệu và điều người dùng thấy.",
          "Defines state and visible output.",
        ],
        ["Ghi sai kết quả.", "Misstates outcome."],
      ],
    },
    {
      id: "exam-7-b03",
      lesson: "system-05",
      prompt: [
        "“Kiểm mã hợp đồng” là phần dùng chung của Nhận đồ và Trả đồ. Include chỉ hướng nào?",
        "Collect and Return equipment both use Verify contract. Which way do include arrows point?",
      ],
      options: [
        [
          "Từ Kiểm mã tới từng việc gọi.",
          "From Verify contract to each caller.",
        ],
        ["Từ actor tới Kiểm mã.", "From actor to Verify contract."],
        [
          "Từ Nhận đồ và Trả đồ tới Kiểm mã.",
          "From both Collect and Return to Verify contract.",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Đảo hướng bên dùng và phần được dùng.",
          "Reverses callers and reused behavior.",
        ],
        ["Actor không dùng include.", "Actors do not use include relations."],
        [
          "Mũi tên chỉ tới hành vi được chèn.",
          "Arrows point to the included behavior.",
        ],
      ],
    },
    {
      id: "exam-7-b04",
      lesson: "system-08",
      prompt: [
        "Đơn giữ H20 đã Hết hạn, kết quả thu thành công thuộc đúng H20 về sau đó. Theo chính sách của bài, sơ đồ trạng thái và xử lý tiền nói gì?",
        "H20 is Expired when its valid payment success arrives late. Under the lesson policy, what should the models show?",
      ],
      options: [
        [
          "H20 vẫn Hết hạn, khoản tiền có việc đối soát riêng.",
          "H20 remains Expired and funds are reconciled separately.",
        ],
        [
          "Tiền đến thì ghế luôn đổi chủ.",
          "Success always reallocates the seat.",
        ],
        [
          "H20 và lượt mới đều Đã xác nhận cùng ghế.",
          "H20 and the new hold both confirm the seat.",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Phân biệt vòng đời lượt giữ và tiền.",
          "Separates the hold and payment lifecycles.",
        ],
        [
          "Có thể ghế đã thuộc lượt khác.",
          "It may already belong to someone else.",
        ],
        ["Vi phạm tránh bán trùng.", "Violates seat exclusivity."],
      ],
    },
    {
      id: "exam-7-b05",
      lesson: "system-09",
      prompt: [
        "Sơ đồ Lớp học — Bài nộp ghi 1 gần Lớp học và 0..* gần Bài nộp. Đọc từ một lớp thế nào?",
        "Class—Submission shows 1 at Class and 0..* at Submission. What is true for one class?",
      ],
      options: [
        ["Lớp có đúng một bài nộp.", "It has exactly one submission."],
        [
          "Lớp có thể có chưa bài nào hoặc nhiều bài.",
          "It may have no submissions or many.",
        ],
        [
          "Lớp thuộc nhiều bài nộp như chủ sở hữu.",
          "It belongs to many submissions as owners.",
        ],
      ],
      answer: 1,
      explanations: [
        [
          "Số ở đầu Bài nộp cho biết số bài.",
          "Read multiplicity at Submission.",
        ],
        ["Đọc đúng đầu đối diện.", "Reads the opposite end correctly."],
        [
          "Một bài thuộc một lớp, không đảo sở hữu.",
          "Each submission belongs to one class.",
        ],
      ],
    },
    {
      id: "exam-7-b06",
      lesson: "system-10",
      prompt: [
        "Hai bàn đều nhãn B04 ở hai chi nhánh; mỗi bàn dùng ở nhiều khung. Mô hình nào giữ đúng đặt chỗ?",
        "Two stores have a table B04, and each table serves multiple time slots. Which model identifies bookings correctly?",
      ],
      options: [
        [
          "Dùng nhãn B04 làm khóa duy nhất toàn hệ thống.",
          "Use B04 as one global key.",
        ],
        ["Xóa chi nhánh khỏi dữ liệu.", "Delete store information."],
        [
          "Dùng mã bàn riêng và cặp bàn–khung giờ cho lượt đặt.",
          "Use distinct table IDs and table-time slot pairs.",
        ],
      ],
      answer: 2,
      explanations: [
        ["Nhãn trùng giữa các chi nhánh.", "Labels recur across stores."],
        ["Mất căn cứ phân biệt bàn.", "Loses identifying evidence."],
        [
          "Tách bàn vật lý khỏi lượt phục vụ.",
          "Separates the physical table from its slot.",
        ],
      ],
    },
    {
      id: "exam-7-b07",
      lesson: "system-11",
      prompt: [
        "Sơ đồ bối cảnh có luồng đối tác trả trạng thái. Bản chi tiết ghi tự đọc kho mà không có luồng này. Rà gì?",
        "The context view includes a provider response, but the detailed DFD reads storage without receiving it. What is missing?",
      ],
      options: [
        [
          "Luồng phản hồi qua biên vào tiến trình thích hợp.",
          "The boundary reply into the appropriate process.",
        ],
        ["Tên trình duyệt.", "Browser name."],
        [
          "Mũi tên đưa từ kho ra hệ thống ngoài.",
          "An arrow from the store directly to the partner.",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Hai mức cần cân bằng dữ liệu qua biên.",
          "Both levels must balance boundary data.",
        ],
        ["Không tạo được phản hồi.", "Does not restore the response."],
        [
          "Kho trong không tự giao tiếp với bên ngoài.",
          "An internal store does not exchange directly.",
        ],
      ],
    },
    {
      id: "exam-7-b08",
      lesson: "system-12",
      prompt: [
        "Quy tắc sửa giữ chỗ trước 19h. Bạn chỉnh hai sơ đồ rồi thêm kiểm thử nào?",
        "A change allows hold revisions before 19:00. What checks should follow updates to two views?",
      ],
      options: [
        ["Chỉ thấy sơ đồ to hơn.", "Check that the diagram is larger."],
        [
          "18h59 sửa được nếu còn giữ, 19h00 xử lý hết hạn, mã sửa gắn đúng lượt.",
          "At 18:59 allow an eligible revision; at 19:00 apply expiry; preserve the correct hold reference.",
        ],
        ["Chỉ tra tên chủ rạp.", "Check only the owner’s name."],
      ],
      answer: 1,
      explanations: [
        ["Không kiểm kết quả nghiệp vụ.", "Size does not verify behavior."],
        [
          "Diễn mốc biên và dữ liệu nhất quán.",
          "Verifies boundary and consistency.",
        ],
        ["Không chạm yêu cầu đổi.", "Does not exercise the change."],
      ],
    },
  ],
];
