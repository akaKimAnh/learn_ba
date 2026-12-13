import type { Copy, InterviewScenario } from "./company";

interface WorkItem {
  id: string;
  sender: Copy;
  subject: Copy;
  message: Copy;
  task: Copy;
  deliverable: Copy;
  link: { to: string; text: Copy };
}

export const companyWork: WorkItem[] = [
  {
    id: "den-giay-pilot-brief",
    sender: ["Mai · Quản lý dự án", "Mai · Project Manager"],
    subject: [
      "Chào bạn, đây là ca đầu ở rạp Đèn Giấy",
      "Welcome to the Đèn Giấy pilot",
    ],
    message: [
      "Tuần này bạn vào vai BA thực tập. Rạp muốn thử bán vé qua web và quầy cho một phòng. Sổ ghế có hai nơi cập nhật. Đọc hồ sơ E01–E03 và báo lại phạm vi, mục tiêu đo và điều bạn cần xác nhận trước khi nhóm bắt đầu.",
      "You are the BA intern this week. The cinema wants a one-room pilot for web and counter sales. Two channels update seat availability separately. Read E01–E03 and confirm scope, measures and your open questions before the team begins.",
    ],
    task: ["Đọc và tóm tắt đề bài", "Frame the pilot brief"],
    deliverable: [
      "Ghi mục tiêu, phần ngoài phạm vi và một câu hỏi có người trả lời.",
      "Record the objective, an exclusion and an open question with an owner.",
    ],
    link: {
      to: "/cases?project=den-giay&assignment=discovery",
      text: ["Mở hồ sơ khảo sát", "Open the discovery brief"],
    },
  },
  {
    id: "den-giay-pilot-interview",
    sender: ["An · Khách hàng, quản lý rạp", "An · Client, cinema manager"],
    subject: [
      "Quầy nói giữ được ghế, web lại báo hết",
      "Counter promises a seat the website says is gone",
    ],
    message: [
      "Bạn hỏi Thư ở quầy và Huy bên đối soát giúp tôi. Muốn hiểu lúc nào bảng ghế thay đổi và điều gì xảy ra nếu tiền tới sau hạn. Sau khi nói chuyện, ghi điều nào là dữ kiện và điều nào còn cần tôi duyệt.",
      "Please speak to Thư at the counter and Huy in reconciliation. Find out when availability changes and what happens if payment arrives after expiry. Record which findings are evidence and which decisions still need my approval.",
    ],
    task: [
      "Phỏng vấn và ghi bằng chứng",
      "Interview stakeholders and record evidence",
    ],
    deliverable: [
      "Ghi một mốc từ mỗi người và một điểm chưa có quyết định.",
      "Record one fact from each role and one unresolved decision.",
    ],
    link: {
      to: "/company?scenario=den-giay",
      text: ["Phỏng vấn đội rạp", "Interview the cinema team"],
    },
  },
  {
    id: "den-giay-pilot-flow",
    sender: ["Như · Thiết kế trải nghiệm", "Như · Experience Designer"],
    subject: [
      "Nhờ bạn vẽ đường đi khi tiền tới sau hạn",
      "Sketch the late-payment flow",
    ],
    message: [
      "Tôi cần tách Đang giữ, Đã xuất vé và Đang đối soát trên màn hình. Vẽ luồng web, quầy và đối soát. Đánh dấu chỗ khách được đổi giờ và chỗ khách chỉ nhận mã để theo dõi.",
      "I need to distinguish Held, Ticketed and Under review in the interface. Map the website, counter and reconciliation lanes. Mark where customers pick a new time and where they only receive a case reference.",
    ],
    task: [
      "Vẽ sơ đồ và nội dung trạng thái",
      "Model the workflow and customer states",
    ],
    deliverable: [
      "Nêu đường đi bình thường và hai đường ngoại lệ. Lưu tên tệp sơ đồ nếu đã xuất.",
      "Describe the standard path and two exceptions. Reference the diagram export if saved.",
    ],
    link: { to: "/bpmn", text: ["Mở phòng vẽ BPMN", "Open the BPMN lab"] },
  },
  {
    id: "den-giay-pilot-requirements",
    sender: ["Vy · Kỹ sư phát triển", "Vy · Developer"],
    subject: [
      "Hai kênh xin ghế cùng lúc thì ai được giữ?",
      "What happens when two channels request one seat?",
    ],
    message: [
      "Web và quầy có thể nhìn cùng một ảnh cũ. Hãy viết quy tắc theo cặp suất–ghế và nêu điều kiện chỉ một lượt giữ thành công. Cho nhóm một ví dụ để viết kiểm thử.",
      "The web and counter may see the same stale snapshot. Specify the screening-seat rule and what it means for only one hold to succeed. Include an example we can turn into a test.",
    ],
    task: [
      "Viết yêu cầu và tiêu chí chấp nhận",
      "Draft requirements and acceptance criteria",
    ],
    deliverable: [
      "Ghi mã yêu cầu, kết quả của hai kênh, và bằng chứng nào cho thấy chỉ có một lượt giữ.",
      "Record the requirement ID, both outcomes and evidence of a single hold.",
    ],
    link: {
      to: "/cases?project=den-giay&assignment=model",
      text: ["Viết yêu cầu trong hồ sơ", "Draft requirements in the case file"],
    },
  },
  {
    id: "den-giay-pilot-change",
    sender: ["Khôi · Người phụ trách sản phẩm", "Khôi · Product Owner"],
    subject: [
      "Đề nghị hoàn tiền tự động ngay lúc trễ hạn",
      "Request to refund automatically on late payment",
    ],
    message: [
      "Quầy đề nghị tự hoàn tiền để đỡ gọi hỗ trợ. Giúp tôi đánh giá việc này với giao dịch lặp, quyền duyệt và lời nhắn cho khách. Phạm vi hiện tại chỉ chuyển Huy đối soát. Ghi phương án cho đợt thử lần này và bằng chứng còn thiếu.",
      "The counter proposes automatic refunds to reduce support calls. Assess duplicates, approval authority and customer messaging. The current pilot routes refunds to Huy for review. Record your recommendation and the evidence still needed.",
    ],
    task: ["Đánh giá thay đổi", "Assess the change request"],
    deliverable: [
      "Ghi tác động, người quyết và điều kiện xem lại đề nghị hoàn tự động.",
      "Record the impacts, decision owner and conditions for reconsidering automatic refunds.",
    ],
    link: {
      to: "/cases?project=den-giay&assignment=delivery",
      text: [
        "Mở hồ sơ nghiệm thu và thay đổi",
        "Open the acceptance and change records",
      ],
    },
  },
  {
    id: "den-giay-pilot-uat",
    sender: ["Lam · Kiểm thử", "Lam · QA Engineer"],
    subject: [
      "Chốt ca nghiệm thu đúng hạn, báo lặp và mất mạng",
      "Review UAT for exact expiry, retries and outages",
    ],
    message: [
      "Tôi đã chuẩn bị dữ liệu giả. Hãy ghi kỳ vọng khi tiền tới đúng hạn, báo thanh toán lặp và quầy tạm không đọc được tồn ghế. Trong từng ca, cho biết ai quan sát màn hình và dấu nào lấy từ sổ.",
      "Synthetic data is ready. Write expected outcomes for payment exactly at expiry, a repeated payment confirmation and a counter inventory outage. For each, identify who observes the screen and what evidence to capture from the ledger.",
    ],
    task: ["Chuẩn bị bộ ca nghiệm thu", "Prepare the acceptance tests"],
    deliverable: [
      "Ghi ba mã ca, kết quả dự kiến cho từng ca và người giữ dấu vết.",
      "Record three case IDs, each expected outcome and the evidence owner.",
    ],
    link: {
      to: "/documents?template=uat",
      text: ["Mở mẫu kế hoạch nghiệm thu", "Open the UAT plan template"],
    },
  },
  {
    id: "den-giay-pilot-handover",
    sender: ["Hà · Chuyên viên BA hướng dẫn", "Hà · Senior BA mentor"],
    subject: [
      "Bàn giao ca có khoản thu chưa truy được",
      "Hand over a shift with an unmatched payment",
    ],
    message: [
      "Gần cuối ca, một khoản thu chưa có người phụ trách. Diễn tập trao đổi với quản lý để chọn dừng hay tiếp tục. Khi quay lại, ghi điều kiện mở lại và người nhận việc. Dùng kết quả này để hoàn thiện hồ sơ trình bày.",
      "Near shift end, a payment exception has no assigned owner. Rehearse the decision to continue or pause with management. Then record restart criteria and who receives the issue. Use the outcome to complete the presentation portfolio.",
    ],
    task: [
      "Bàn giao và bảo vệ quyết định",
      "Hand over and defend the decision",
    ],
    deliverable: [
      "Ghi quyết định, bằng chứng, giờ cập nhật và người duyệt mở lại.",
      "Record the decision, evidence, next update and restart approver.",
    ],
    link: {
      to: "/company?scenario=den-giay-handover",
      text: ["Diễn tập quyết định bàn giao", "Rehearse the handover decision"],
    },
  },
];

export const companyHandover: InterviewScenario = {
  id: "den-giay-handover",
  title: [
    "Đèn Giấy · Dừng bán hay bàn giao?",
    "Đèn Giấy · Pause sales or hand over?",
  ],
  nodes: {
    request: {
      role: ["Hà · Người hướng dẫn BA", "Hà · Senior BA mentor"],
      message: [
        "Ca thử vừa phát hiện khoản thu P77 chưa có đầu mối. Quầy thấy không có ghế trùng, nên muốn chạy tiếp. Bạn đề xuất gì?",
        "The pilot has an unowned payment P77. There are no duplicate seats, so the counter wants to continue. What do you propose?",
      ],
      choices: [
        {
          label: [
            "Đối chiếu điều kiện dừng và giao ca cho người có quyền.",
            "Check the pause criteria and route the issue to the authorized owners.",
          ],
          consequence: [
            "Khoản thu vô chủ là điều kiện dừng của Đèn Giấy. An cần chứng cứ và phương án đối soát.",
            "An unowned payment triggers the Đèn Giấy stop rule. An needs evidence and a reconciliation plan.",
          ],
          next: "manager",
        },
        {
          label: [
            "Mở bán tiếp vì số ghế trùng bằng không.",
            "Continue selling because no duplicate seats were found.",
          ],
          consequence: [
            "Một chỉ số đạt không gỡ điều kiện dừng. Ca sau có thể không tra được P77. Quay lại để làm rõ chủ xử lý.",
            "One target does not cancel the stop rule. The next shift could lose P77. Rehearse again and assign ownership.",
          ],
        },
      ],
    },
    manager: {
      role: ["An · Quản lý rạp", "An · Cinema manager"],
      message: [
        "Huy nhận tra P77 và báo lại 19:30. Lam có thể chạy lại ca tiền đến trễ. Khi nào tôi mới mở lại?",
        "Huy accepts P77 and plans an update at 19:30. Lam can rerun the late-payment case. When can I reopen?",
      ],
      choices: [
        {
          label: [
            "Đợi đối soát và kết quả chạy lại, ghi dấu trước khi An duyệt.",
            "Require reconciliation and a retest, documenting both before An approves.",
          ],
          consequence: [
            "Ca trưởng giữ lệnh dừng đến khi có dấu kiểm. Huy nhận khoản thu, Lam nộp lại kết quả và An duyệt sau khi đủ điều kiện.",
            "The pause remains until evidence exists. Huy owns the payment, Lam supplies the retest and An approves after the gates are met.",
          ],
        },
        {
          label: [
            "Mở ngay khi Huy nhận việc, chưa cần biết kết quả.",
            "Reopen once Huy accepts, before the result is known.",
          ],
          consequence: [
            "Đã giao việc nhưng chưa đủ căn cứ để mở. Hồ sơ cần kết quả đối soát và dấu chạy lại.",
            "Assignment alone does not clear the restart gate. Capture the reconciliation and retest evidence.",
          ],
        },
      ],
    },
  },
  exit: {
    route: "/company?task=den-giay-pilot-handover",
    label: ["Ghi chú bàn giao", "Record the handover notes"],
  },
};
