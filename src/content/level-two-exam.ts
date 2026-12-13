import type { Item } from "./level-zero-exam";

export const deliveryExamForms: Item[][] = [
  [
    {
      id: "exam-2-a01",
      lesson: "delivery-01",
      prompt: [
        "Phiếu mới đã đưa vào chạy. Bằng chứng nào giúp biết công việc sau triển khai đang hiệu quả?",
        "New tickets are live. What evidence helps evaluate the work after rollout?",
      ],
      options: [
        ["Số dòng mã tăng", "Lines of code increased"],
        [
          "Số ly pha lại trước và sau tại các ca tương đương",
          "Remakes before and after in comparable shifts",
        ],
        ["Tên ứng dụng đổi", "The application has a new name"],
      ],
      answer: 1,
      explanations: [
        [
          "Khối lượng mã không đo kết quả của quầy.",
          "Code volume does not measure bar outcomes.",
        ],
        [
          "Đo kết quả có liên hệ nhu cầu sau phát hành.",
          "It measures the desired post-release outcome.",
        ],
        [
          "Tên mới không nói công việc cải thiện ra sao.",
          "A new name does not establish operational improvement.",
        ],
      ],
    },
    {
      id: "exam-2-a02",
      lesson: "delivery-03",
      prompt: [
        "Khách thử thấy chữ bản v2 quá nhỏ ở máy in hẹp. Nhóm nên làm gì để học nhanh?",
        "Guests find v2 unreadable on narrow printouts. What helps the team learn quickly?",
      ],
      options: [
        ["Giữ nguyên vì đã lập kế hoạch", "Keep it because it was planned"],
        [
          "Hoãn hỏi tới khi triển khai toàn bộ",
          "Wait until every counter is live",
        ],
        [
          "Thử hai mẫu trên máy in thật và xem người dùng nhận đúng bản nào",
          "Test two layouts on actual printers and observe revision recognition",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Kế hoạch có thể cập nhật theo dữ kiện.",
          "Plans can adapt to evidence.",
        ],
        [
          "Phản hồi muộn khiến thử sai tốn hơn.",
          "Delayed feedback raises the cost of mistakes.",
        ],
        [
          "Mẫu dùng được và phản hồi trực tiếp giúp chọn bước tiếp.",
          "Usable samples and direct feedback inform the decision.",
        ],
      ],
    },
    {
      id: "exam-2-a03",
      lesson: "delivery-05",
      prompt: [
        "Sprint chỉ đủ làm dấu phiên bản hoặc banner. Mục tiêu là giảm đọc nhầm phiếu. Chọn điều nào?",
        "Capacity allows a revision marker or a banner. The Sprint Goal addresses stale tickets. What fits?",
      ],
      options: [
        [
          "Chọn dấu phiên bản và thử ca có phiếu sửa",
          "Choose the marker and verify revised tickets",
        ],
        ["Chọn việc dễ theo cảm tính", "Pick whichever feels easiest"],
        ["Kéo thêm một tuần để nhận cả hai", "Extend the Sprint to fit both"],
      ],
      answer: 0,
      explanations: [
        [
          "Mục này đóng góp trực tiếp cho mục tiêu.",
          "It directly supports the goal.",
        ],
        [
          "Dễ làm không quyết định giá trị.",
          "Ease alone does not establish value.",
        ],
        ["Sprint có độ dài cố định.", "The timebox is fixed."],
      ],
    },
    {
      id: "exam-2-a04",
      lesson: "delivery-07",
      prompt: [
        "Nhóm lặp lại việc chờ máy in ở hai Sprint. Đầu ra Retro nào đáng thử?",
        "The team waited for a printer in two Sprints. Which Retrospective outcome is worth trying?",
      ],
      options: [
        ["Chỉ nhắc kỹ thuật chăm hơn", "Tell engineers to try harder"],
        [
          "Giữ lịch mượn máy trước khi bắt đầu và so giờ chờ",
          "Reserve a device before starting and compare waiting hours",
        ],
        [
          "Bỏ tiêu chuẩn thử máy in",
          "Remove printer verification from quality checks",
        ],
      ],
      answer: 1,
      explanations: [
        [
          "Không thay đổi được nguyên nhân đã thấy.",
          "It does not address the observed condition.",
        ],
        [
          "Nêu hành vi, phụ thuộc và phép đo.",
          "It gives an action, dependency and measure.",
        ],
        [
          "Bỏ kiểm tra không gỡ được rủi ro.",
          "Skipping checks does not remove the risk.",
        ],
      ],
    },
    {
      id: "exam-2-a05",
      lesson: "delivery-09",
      prompt: [
        "Ba thẻ sửa, hai thẻ chờ xác nhận, giới hạn WIP là năm. Nhân viên vừa rảnh nên làm gì?",
        "Three items are in repair, two await confirmation, and the WIP limit is five. What should a free specialist do?",
      ],
      options: [
        ["Kéo thêm hai việc mới", "Start two new items"],
        ["Đếm cột chờ là đã xong", "Treat the queue as finished"],
        [
          "Hỗ trợ xác nhận một thẻ trước khi kéo thêm",
          "Help get one item confirmed before pulling more",
        ],
      ],
      answer: 2,
      explanations: [
        ["Vượt giới hạn đã chốt.", "This exceeds the agreed control."],
        [
          "Thẻ chưa kết thúc vẫn được tính.",
          "Unfinished started work still counts.",
        ],
        [
          "Xong việc đang chờ mới giải phóng chỗ.",
          "Finishing existing work frees capacity.",
        ],
      ],
    },
    {
      id: "exam-2-a06",
      lesson: "delivery-10",
      prompt: [
        "Đối tác hẹn duyệt mẫu vào thứ Sáu. Quầy thử đã thấy v2 có ích vào thứ Ba. Chọn cách phát hành?",
        "Partner approval is Friday. A pilot finds v2 useful on Tuesday. What should the release plan be?",
      ],
      options: [
        [
          "Giữ thử nghiệm nhỏ, mở rộng sau duyệt đúng phiên bản",
          "Keep the trial small and scale after approval of the right version",
        ],
        [
          "Dùng kết quả tốt để bỏ hẳn mốc đối tác",
          "Cancel partner approval because the trial looks good",
        ],
        [
          "Hoãn mọi học hỏi cho tới thứ Sáu",
          "Wait until Friday to learn anything",
        ],
      ],
      answer: 0,
      explanations: [
        [
          "Thử sớm và kiểm soát phát hành có thể đi cùng nhau.",
          "Early feedback and release constraints can coexist.",
        ],
        [
          "Kết quả tốt không thay cho quyền duyệt.",
          "Positive results do not replace authorization.",
        ],
        [
          "Có thể học trong phạm vi thử đã thống nhất.",
          "Learning can proceed within the approved trial scope.",
        ],
      ],
    },
  ],
  [
    {
      id: "exam-2-b01",
      lesson: "delivery-02",
      prompt: [
        "Sau mốc duyệt, nhân viên đề xuất thêm mã cửa vào nhãn. Bước đầu hợp lý?",
        "After the approval gate, staff request a loading-door code on labels. What is a good first step?",
      ],
      options: [
        [
          "Sửa mẫu và giữ nguyên mọi ca thử",
          "Change the label and leave all tests as-is",
        ],
        [
          "Ghi đề nghị, kiểm ca chịu ảnh hưởng và xác nhận người duyệt",
          "Capture the change, identify affected tests and confirm the approver",
        ],
        [
          "Từ chối vì đã duyệt một lần",
          "Reject it because approval already took place",
        ],
      ],
      answer: 1,
      explanations: [
        [
          "Cần đánh giá ảnh hưởng trước khi đổi.",
          "Evaluate the impact before implementation.",
        ],
        [
          "Giữ căn cứ để người có quyền quyết định.",
          "This preserves evidence for an authorized decision.",
        ],
        [
          "Vẫn có thể quản lý thay đổi sau duyệt.",
          "A controlled change can amend an approved version.",
        ],
      ],
    },
    {
      id: "exam-2-b02",
      lesson: "delivery-04",
      prompt: [
        "Một máy thử chưa mở quyền, cả nhóm đang bị chậm. Ai có thể giúp nhóm xử lý trở ngại mà không giao từng việc?",
        "The test terminal is inaccessible. Who helps the team address the impediment without assigning tasks?",
      ],
      options: [
        ["Scrum Master", "Scrum Master"],
        ["Chỉ chủ quán", "Only the shop owner"],
        ["Người kiểm tra vé cuối cùng", "The last person to check a ticket"],
      ],
      answer: 0,
      explanations: [
        [
          "Scrum Master hỗ trợ hiệu quả và gỡ trở ngại.",
          "The Scrum Master helps the team address obstacles.",
        ],
        [
          "Chủ quán có thể cấp quyền nhưng không thay trách nhiệm này.",
          "The owner may grant access without holding that Scrum accountability.",
        ],
        [
          "Thứ tự làm việc không xác định trách nhiệm.",
          "Order of participation does not establish accountability.",
        ],
      ],
    },
    {
      id: "exam-2-b03",
      lesson: "delivery-06",
      prompt: [
        "Ở ngày làm việc thứ ba, trường hợp mất mạng đe dọa mục tiêu Sprint. Đầu ra nào phù hợp từ Daily Scrum?",
        "On the third working day, disconnection threatens the Sprint Goal. What outcome fits Daily Scrum?",
      ],
      options: [
        [
          "Báo cáo xong rồi chờ quản lý giao từng người",
          "Report status and wait for managers to assign tasks",
        ],
        ["Đợi Sprint Review mới điều chỉnh", "Wait for Sprint Review"],
        [
          "Developers đổi kế hoạch thử và cùng xử lý phụ thuộc",
          "Developers adapt the verification plan and address dependencies together",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Nhóm cần tự điều chỉnh công việc.",
          "Developers are accountable for adapting their plan.",
        ],
        [
          "Đợi sẽ bỏ lỡ cơ hội giảm rủi ro.",
          "Waiting loses an opportunity to reduce risk.",
        ],
        [
          "Daily phục vụ kiểm tra tiến độ và kế hoạch hướng tới mục tiêu.",
          "This inspects progress and adapts the path to the goal.",
        ],
      ],
    },
    {
      id: "exam-2-b04",
      lesson: "delivery-08",
      prompt: [
        "Mã đơn hiển thị đúng, nhưng ca bắt buộc trên máy in nhỏ chưa chạy. Có gọi phần đó là Increment không?",
        "The order code displays correctly, but the required narrow-printer check has not run. Is the work part of an Increment?",
      ],
      options: [
        ["Có vì một màn hình đã đúng", "Yes, because one display is correct"],
        [
          "Chưa, vì chưa đạt Definition of Done",
          "Not yet, because the Definition of Done is unmet",
        ],
        [
          "Có nếu sửa tên cột trạng thái",
          "Yes, if the status column is renamed",
        ],
      ],
      answer: 1,
      explanations: [
        [
          "Một ca đúng chưa đáp ứng toàn bộ chuẩn chất lượng.",
          "One passing case does not establish shared quality.",
        ],
        [
          "Chỉ công việc đạt tiêu chuẩn hoàn thành mới thuộc Increment.",
          "The agreed quality state determines inclusion in the Increment.",
        ],
        [
          "Nhãn trạng thái không tạo bằng chứng.",
          "Renaming does not provide evidence.",
        ],
      ],
    },
    {
      id: "exam-2-b05",
      lesson: "delivery-09",
      prompt: [
        "Tuần này bắt đầu tám việc và hoàn tất sáu. Throughput là bao nhiêu?",
        "Eight items started and six finished this week. What is throughput?",
      ],
      options: [
        ["6 việc mỗi tuần trong mẫu này", "Six items per week in this sample"],
        ["8 việc mỗi tuần", "Eight items per week"],
        ["2 việc đang làm", "Two items in progress"],
      ],
      answer: 0,
      explanations: [
        [
          "Throughput đếm việc hoàn tất trong kỳ.",
          "Throughput counts completed items in the period.",
        ],
        [
          "Đây là số bắt đầu, không phải hoàn tất.",
          "That counts starts, not completions.",
        ],
        [
          "Không đủ dữ liệu để suy hiện trạng WIP từ hai số này.",
          "These counts alone do not establish current WIP.",
        ],
      ],
    },
    {
      id: "exam-2-b06",
      lesson: "delivery-10",
      prompt: [
        "Nhãn bị từ chối mỗi ngày sau mở thử, nhưng mẫu chính thức phải duyệt theo tháng. BA làm gì?",
        "Rejected labels arrive daily after rollout, while official templates change monthly. What can the BA do?",
      ],
      options: [
        [
          "Đổi mẫu ngay mỗi lần có báo cáo",
          "Change the template for every report",
        ],
        [
          "Đợi hết tháng rồi mới nhận phản hồi",
          "Wait until month end to accept feedback",
        ],
        [
          "Theo luồng lỗi hằng ngày, giữ mẫu đã duyệt và gom đề nghị đổi đến mốc phù hợp",
          "Track daily incidents, preserve the approved version, and route proposed changes to the appropriate review",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Đổi trực tiếp làm mất căn cứ kiểm thử và duyệt.",
          "Immediate template changes undermine approval and verification.",
        ],
        [
          "Hỗ trợ người dùng có thể diễn ra hàng ngày.",
          "Support can respond continuously.",
        ],
        [
          "Giữ được cả phản hồi sớm và điều kiện duyệt.",
          "It preserves early feedback and approval constraints.",
        ],
      ],
    },
  ],
];
