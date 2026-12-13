import type { Copy } from "./company";
import type { Question } from "../core/domain";

export interface Item {
  id: string;
  lesson: string;
  prompt: Copy;
  options: Copy[];
  answer: number;
  explanations: Copy[];
}

export const examForms: Item[][] = [
  [
    {
      id: "exam-0-a01",
      lesson: "it-01",
      prompt: [
        "Máy quầy trà quét mã món và hiện giá 39.000 đồng. Phần nào là dữ liệu trong lượt này?",
        "A counter device scans a drink code and shows a price of 39,000 VND. Which part is data in this operation?",
      ],
      options: [
        ["Giá 39.000 đồng", "The price of 39,000 VND"],
        ["Thiết bị quét", "The scanner"],
        ["Quy tắc tra theo mã", "The lookup rule"],
      ],
      answer: 0,
      explanations: [
        [
          "Giá là giá trị được đọc và hiển thị.",
          "The price is a value the software reads and displays.",
        ],
        ["Thiết bị quét là phần cứng.", "The scanner is hardware."],
        [
          "Quy tắc tra là cách phần mềm dùng thông tin.",
          "The lookup rule describes software behavior.",
        ],
      ],
    },
    {
      id: "exam-0-a02",
      lesson: "it-02",
      prompt: [
        "Khách du lịch muốn xem thực đơn trước khi tới. Thử cách nào giúp kiểm tra nhanh khả năng tiếp cận?",
        "Tourists want to see a menu before arriving. What best tests easy access?",
      ],
      options: [
        ["Đếm số nhân viên tải app", "Count employees who install the app"],
        [
          "Cho khách thử mở liên kết menu trực tiếp trên điện thoại và đo thời gian tìm giá",
          "Have guests open a menu link on their phones and time how long it takes to find a price",
        ],
        [
          "Chỉ hỏi nhóm phát triển thích web hay app",
          "Ask only the developers whether they prefer web or app",
        ],
      ],
      answer: 1,
      explanations: [
        [
          "Nhân viên không đại diện khách lần đầu.",
          "Employees are not first-time guests.",
        ],
        [
          "Phép thử dùng đúng đối tượng, thiết bị và mục tiêu.",
          "The test uses the target people, device, and goal.",
        ],
        [
          "Sở thích kỹ thuật không đo khả năng dùng của khách.",
          "Developer preferences do not measure guest access.",
        ],
      ],
    },
    {
      id: "exam-0-a03",
      lesson: "it-03",
      prompt: [
        "Lễ tân và trang web cùng đặt căn phòng cuối. Nơi nào cần thực thi chắc chắn quy tắc chỉ xác nhận một đơn?",
        "Reception and the website try to sell the last room. Where must the one-confirmed-booking rule be enforced?",
      ],
      options: [
        ["Chỉ đổi màu trên website", "Only change a color on the website"],
        ["Từng khách tự kiểm tra bằng email", "Each guest checks their email"],
        [
          "Dịch vụ đặt phòng dùng chung, ở thời điểm xác nhận",
          "In the shared reservation service at confirmation",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Màu hiển thị có thể cũ và không điều phối hai kênh.",
          "Display state can become stale and cannot coordinate both channels.",
        ],
        [
          "Email đến sau khi có quyết định đặt phòng.",
          "Email comes after the booking decision.",
        ],
        [
          "Dịch vụ chung xử lý cả hai kênh khi kết quả được quyết định.",
          "The shared service can enforce the rule across channels when it makes the decision.",
        ],
      ],
    },
    {
      id: "exam-0-a04",
      lesson: "it-04",
      prompt: [
        "App khách sạn gửi đặt phòng lúc 10:00. Sau 8 giây không có phản hồi. Điều gì cần kiểm tra trước khi nhờ khách đặt lại?",
        "A hotel app submits a request at 10:00. Eight seconds later there is no response. What should you check before asking the guest to try again?",
      ],
      options: [
        [
          "Tìm trạng thái theo mã gửi trong dịch vụ đặt phòng",
          "Look up the submission reference in the reservation service",
        ],
        [
          "Chỉ kiểm tra biểu tượng mạng trên điện thoại",
          "Check only the phone’s network symbol",
        ],
        [
          "Xóa mọi yêu cầu tạo trong ngày",
          "Delete every request created today",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Trạng thái chính giúp phát hiện nếu đơn đã lưu lúc phản hồi bị mất.",
          "The official state can show whether the order was saved even if the response was missing.",
        ],
        [
          "Biểu tượng mạng không xác nhận trạng thái đặt phòng.",
          "The network indicator does not prove the reservation status.",
        ],
        [
          "Xóa hàng loạt có thể ảnh hưởng đơn khác mà không cho biết kết quả.",
          "Deleting records can affect unrelated bookings and does not establish the outcome.",
        ],
      ],
    },
    {
      id: "exam-0-a05",
      lesson: "it-05",
      prompt: [
        "Chỉ một đường dẫn menu cũ báo 404. Đường dẫn menu mới mở được. Kết quả nào được bằng chứng ủng hộ?",
        "Only an old menu link gives 404. The new menu link opens. What does the evidence support?",
      ],
      options: [
        ["Điện thoại mất mạng hoàn toàn", "The phone has no working network"],
        [
          "Đường dẫn cũ không tìm được tài nguyên; cần kiểm tra liên kết đã phát cho khách",
          "The old path does not find the resource; inspect links shared with guests",
        ],
        [
          "Món hết hàng nên phải thay router",
          "The shop ran out of drinks and needs a new router",
        ],
      ],
      answer: 1,
      explanations: [
        [
          "Điện thoại đã nhận phản hồi và mở đường dẫn mới.",
          "The phone received a response and opened the new link.",
        ],
        [
          "Kết quả cho biết phạm vi lỗi liên quan đường dẫn cũ.",
          "The observations narrow the issue to the old path.",
        ],
        [
          "Không có bằng chứng về tồn món hay thiết bị mạng cần thay.",
          "There is no evidence about stock or replacement equipment.",
        ],
      ],
    },
    {
      id: "exam-0-a06",
      lesson: "it-06",
      prompt: [
        "Quán cho nhận đơn bằng mã. Trường dữ liệu nào bị thừa nếu không có mục đích riêng?",
        "The shop hands over orders using a printed reference. Which field is unnecessary without a separate purpose?",
      ],
      options: [
        ["Mã đơn", "Order reference"],
        ["Trạng thái pha", "Preparation status"],
        [
          "Số giấy tờ cá nhân của mỗi khách",
          "Every guest’s identity document number",
        ],
      ],
      answer: 2,
      explanations: [
        ["Mã đơn giúp tìm đúng đơn.", "The code identifies the order."],
        [
          "Trạng thái cho biết đơn đã sẵn sàng hay chưa.",
          "The state shows whether it is ready.",
        ],
        [
          "Nhận đúng đơn đã được đáp ứng bằng mã riêng.",
          "A dedicated reference already supports collecting the right order.",
        ],
      ],
    },
    {
      id: "exam-0-a07",
      lesson: "it-07",
      prompt: [
        "Một ca thử POST nhận 422 vì số lượng 11. Bạn kiểm tra thêm điều gì?",
        "A POST test returns 422 for quantity 11. What else should you verify?",
      ],
      options: [
        [
          "Danh sách đơn không tăng và phản hồi nêu trường số lượng",
          "The order list did not grow and the response points to quantity",
        ],
        ["Màn hình phải đổi nền", "The interface changes its background"],
        [
          "Gửi đến khi trả 201 với cùng dữ liệu sai",
          "Resend until the same invalid data returns 201",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Cần xác minh thông tin lỗi và kết quả nghiệp vụ.",
          "Verify both the error details and the business effect.",
        ],
        [
          "Màu nền không thuộc thỏa thuận API.",
          "The background is outside the API contract.",
        ],
        [
          "Dữ liệu sai nên bị xử lý nhất quán.",
          "Invalid data should be handled consistently.",
        ],
      ],
    },
    {
      id: "exam-0-a08",
      lesson: "it-09",
      prompt: [
        "Nhóm muốn kiểm tra việc quầy thu và quầy pha cùng đọc đúng phiên bản. Thử ở đâu trước khi mời ca trưởng nghiệm thu?",
        "The team wants to check that checkout and the bar read the same ticket revision. Where should it test before inviting the shift lead to accept?",
      ],
      options: [
        [
          "Môi trường đang bán với khách thật",
          "The live environment with real guests",
        ],
        ["SIT với dữ liệu giả", "SIT with synthetic data"],
        ["Chỉ thiết kế hình tĩnh", "Only a static mockup"],
      ],
      answer: 1,
      explanations: [
        [
          "Giao dịch thật tạo rủi ro không cần thiết.",
          "Live transactions create an unnecessary impact.",
        ],
        [
          "SIT kiểm tra trao đổi của các phần dùng chung trong điều kiện kiểm soát.",
          "SIT checks integration between the parts under controlled conditions.",
        ],
        [
          "Hình tĩnh không chạy được luồng trao đổi.",
          "A static picture cannot execute the exchange.",
        ],
      ],
    },
  ],
  [
    {
      id: "exam-0-b01",
      lesson: "it-01",
      prompt: [
        "Một khách nói mã phiếu không đọc được. Báo cáo nào giúp xác định vị trí vấn đề?",
        "A guest says a ticket code cannot be read. Which report helps locate the problem?",
      ],
      options: [
        ["Đổi máy tính bảng ngay", "Replace the tablet immediately"],
        [
          "So cùng mã trên đơn mở lại và trên bản in, kèm thời điểm và bước tạo",
          "Compare the same code on the reopened order and printout, with the time and steps",
        ],
        ["Mọi thứ đều hỏng", "Everything is broken"],
      ],
      answer: 1,
      explanations: [
        [
          "Thay thiết bị là quyết định trước khi xác minh nguyên nhân.",
          "Replacing equipment assumes a cause before checking it.",
        ],
        [
          "So sánh chỉ ra nơi mã xuất hiện sai lần đầu.",
          "The comparison helps find where the code first differs.",
        ],
        [
          "Mô tả không đủ cụ thể để tìm lại điều kiện.",
          "The report does not establish repeatable conditions.",
        ],
      ],
    },
    {
      id: "exam-0-b02",
      lesson: "it-02",
      prompt: [
        "Quầy cần ghi đơn ở điểm bán lưu động thường mất mạng. BA nên viết gì trước khi chọn web hay app?",
        "A roaming counter needs to take orders where connectivity often drops. What should the BA specify before choosing web or an installed app?",
      ],
      options: [
        [
          "Mọi app tự có lưu offline",
          "Every installed app automatically saves offline",
        ],
        ["Website luôn không thể dùng được", "A website can never work there"],
        [
          "Hành động nào cần tiếp tục, dữ liệu nào phải giữ và cách thử khi kết nối lại",
          "Actions that must continue, data to retain, and what to verify after reconnecting",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Cách cài đặt không quyết định hành vi khi mất mạng.",
          "Installation does not guarantee how it behaves offline.",
        ],
        [
          "Có cần thử điều kiện cụ thể và khả năng trình duyệt.",
          "The team needs to verify actual conditions and browser support.",
        ],
        [
          "Các điều kiện và kết quả này kiểm tra được trên thiết bị mục tiêu.",
          "These conditions and outcomes can be tested on target devices.",
        ],
      ],
    },
    {
      id: "exam-0-b03",
      lesson: "it-06",
      prompt: [
        "Một đơn chứa hai món, mỗi món có cách pha riêng. Nên tổ chức thế nào để đổi trạng thái đơn một lần?",
        "An order has two drinks with different preferences. How can you arrange the records so its order status changes only once?",
      ],
      options: [
        [
          "Một bản ghi Đơn và hai bản ghi Món trỏ về mã đơn",
          "One Order record with two line records referring to its code",
        ],
        [
          "Hai đơn khác nhau và sao chép trạng thái",
          "Two order records with duplicated status",
        ],
        [
          "Một trường chữ trộn mã, trạng thái và các món",
          "One text field combining the code, status, and items",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Trạng thái thuộc đơn; lựa chọn món thuộc từng dòng.",
          "Order status belongs to the order and preferences belong to line items.",
        ],
        [
          "Sao chép trạng thái chung dễ dẫn đến hai kết quả khác nhau.",
          "Duplicated shared status can become inconsistent.",
        ],
        [
          "Trộn dữ liệu khó tra hoặc cập nhật tách biệt.",
          "Combined free text is hard to retrieve and update separately.",
        ],
      ],
    },
    {
      id: "exam-0-b04",
      lesson: "it-07",
      prompt: [
        "Nhóm tích hợp hỏi chỗ đặt mã truy cập và số ly. Câu nào đủ cụ thể nhất?",
        "An integration team asks where to put the access credential and order quantity. Which instruction is most precise?",
      ],
      options: [
        ["Đặt cả hai ở bất kỳ chỗ nào", "Place both anywhere"],
        [
          "Với POST /orders, dùng header Authorization và trường quantity dạng số nguyên trong body",
          "For POST /orders, use the Authorization header and an integer quantity field in the body",
        ],
        ["Chỉ cần đảm bảo trang có HTTPS", "Make sure the page uses HTTPS"],
      ],
      answer: 1,
      explanations: [
        [
          "Dịch vụ cần cấu trúc thống nhất để đọc dữ liệu.",
          "The service needs a consistent structure to read.",
        ],
        [
          "Câu này nêu phần thông tin, hành động và kiểu dữ liệu.",
          "It specifies placement, method, and data type.",
        ],
        [
          "HTTPS bảo vệ đường truyền nhưng không thay cho đặc tả dữ liệu.",
          "HTTPS protects the connection but does not specify the message format.",
        ],
      ],
    },
    {
      id: "exam-0-b05",
      lesson: "it-08",
      prompt: [
        "Quầy pha thấy phiên bản 3, rồi nhận thông báo phiên bản 2 của cùng đơn. Kết quả nào đúng kỳ vọng?",
        "The bar reads revision 3 and later receives revision 2 for the same order. What is the expected behavior?",
      ],
      options: [
        [
          "Tạo thêm lượt pha riêng cho bản 2",
          "Start a separate preparation for revision 2",
        ],
        [
          "Đổi màn hình về bản 2 vì nó đến sau",
          "Replace revision 3 because revision 2 arrived later",
        ],
        [
          "Giữ bản 3, vẫn một đơn, và ghi nhận thông báo cũ nếu cần đối chiếu",
          "Keep revision 3 and one order, and record the stale notice if needed for reconciliation",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Tin đến trễ không đại diện đơn mới.",
          "A delayed notice does not represent a new order.",
        ],
        [
          "Thứ tự nhận có thể khác thứ tự cập nhật nghiệp vụ.",
          "Arrival order can differ from business revision order.",
        ],
        [
          "Giữ phiên bản mới nhất đã xác nhận giúp tránh pha theo thông tin cũ.",
          "Keeping the latest confirmed revision avoids acting on stale information.",
        ],
      ],
    },
    {
      id: "exam-0-b06",
      lesson: "it-09",
      prompt: [
        "SIT dùng máy in thử. Khi UAT báo không thấy lệnh in, thông tin nào cần đối chiếu trước?",
        "SIT used a test printer. When UAT reports no print request, what should be compared first?",
      ],
      options: [
        [
          "Phiên bản, kết nối máy in, quyền và mã đơn thử",
          "Version, printer configuration, permissions, and test order",
        ],
        ["Chỉ tên người báo", "Only the reporter’s name"],
        ["Số doanh thu thật ngày hôm qua", "Yesterday’s real sales total"],
      ],
      answer: 0,
      explanations: [
        [
          "Đây là các điều kiện có thể khác giữa hai môi trường.",
          "These conditions can legitimately differ between environments.",
        ],
        [
          "Tên không giúp lặp lại chính xác điều kiện.",
          "A name alone does not reproduce the conditions.",
        ],
        [
          "Doanh thu thật không liên quan tới môi trường thử đã nêu.",
          "Live turnover is unrelated to the stated test setup.",
        ],
      ],
    },
    {
      id: "exam-0-b07",
      lesson: "it-10",
      prompt: [
        "Giữ mức đá đúng là quy tắc. Một phiếu không có trường mức đá cho món có đá. Bước tiếp hợp lý?",
        "Preserving the ice preference is required. A ticket for an eligible drink omits it. What is the appropriate next step?",
      ],
      options: [
        ["Xem như ôn tập giao diện", "Treat it as interface training"],
        [
          "Ghi nghi lỗi, so quy tắc đang áp dụng và lấy ca tái hiện",
          "File a suspected defect, verify the current rule, and capture reproduction steps",
        ],
        ["Mở chức năng tích điểm thay thế", "Add a loyalty feature instead"],
      ],
      answer: 1,
      explanations: [
        [
          "Đào tạo không xử lý sự khác giữa phiếu và quy tắc.",
          "Training does not address the discrepancy.",
        ],
        [
          "Có dấu hiệu lệch kỳ vọng, cần xác nhận bằng chứng và điều kiện.",
          "The observation suggests a deviation that should be confirmed with repeatable evidence.",
        ],
        [
          "Tích điểm không liên quan dữ liệu phiếu sai.",
          "Loyalty does not address missing ticket information.",
        ],
      ],
    },
    {
      id: "exam-0-b08",
      lesson: "it-11",
      prompt: [
        "Sau hai tuần, ca trưởng ghi 4/30 đơn phải hỏi lại, trước thử là 8/30. Mục tiêu dưới 10%. Kết luận nào đúng?",
        "After two weeks, the shift lead finds 4/30 orders needed clarification, down from 8/30. The goal was under 10%. Which conclusion is justified?",
      ],
      options: [
        [
          "Đã đạt vì số tuyệt đối giảm",
          "The target was met because fewer cases occurred",
        ],
        [
          "Không cải thiện vì chưa đạt mục tiêu",
          "Nothing improved because the goal was missed",
        ],
        [
          "Có cải thiện trong mẫu, vẫn chưa dưới 10%; kiểm tra các ca còn lại",
          "The sample improved but is still above 10%; investigate the remaining cases",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "4/30 khoảng 13,3% và chưa dưới 10%.",
          "4/30 is about 13.3%, above the target.",
        ],
        ["Tỷ lệ đã giảm so với 8/30.", "The rate declined from 8/30."],
        [
          "Kết luận ghi cả mức cải thiện và khoảng cách so với mục tiêu.",
          "This reports the improvement and remaining gap.",
        ],
      ],
    },
  ],
];

export function examQuestions(form: Item[], english: boolean): Question[] {
  const locale = english ? 1 : 0;
  return form.map(({ id, prompt, options, answer, explanations }) => ({
    id,
    kind: "scenario",
    answer,
    prompt: prompt[locale],
    options: options.map((option) => option[locale]),
    explanations: explanations.map((option) => option[locale]),
  }));
}
