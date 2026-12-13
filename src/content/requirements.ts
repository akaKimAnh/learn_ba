import type { Copy } from "./company";

interface RequirementTask {
  id: string;
  skill: Copy;
  prompt: Copy;
  hint: Copy;
  options?: Copy[];
  answer?: number;
  model: Copy;
  check: Copy;
}

export const requirementTasks: RequirementTask[] = [
  {
    id: "classify",
    skill: ["Phân loại yêu cầu", "Classify a requirement"],
    prompt: [
      "Quầy cần “Trong 95% lượt xem menu qua máy quầy, trang hiển thị trong 2 giây tính từ lúc mở liên kết”. Đây là nhóm yêu cầu nào?",
      "“For 95% of menu views on the counter tablet, the page displays within two seconds of opening the link.” Which requirement type is this?",
    ],
    hint: [
      "Xem câu mô tả chức năng phải làm gì hay chất lượng khi làm việc đó.",
      "Ask whether it specifies a capability or the quality of that capability.",
    ],
    options: [
      ["Chức năng", "Functional"],
      ["Chất lượng", "Non-functional"],
      ["Chuyển tiếp", "Transition"],
    ],
    answer: 1,
    model: [
      "Đây là yêu cầu chất lượng về tốc độ. Chức năng tương ứng là xem menu. Yêu cầu chuyển tiếp hỗ trợ việc đưa giải pháp vào dùng, chẳng hạn nhập danh sách món từ sổ cũ trước ngày mở quán.",
      "This is a performance quality requirement. Viewing the menu is the functional capability. A transition requirement supports the move to the new solution, such as importing the old menu before launch.",
    ],
    check: [
      "Phân biệt được việc phải làm và mức chất lượng khi thực hiện.",
      "Distinguish the action from the level of quality when it is performed.",
    ],
  },
  {
    id: "clarify",
    skill: ["Viết lại câu mơ hồ", "Rewrite an ambiguous statement"],
    prompt: [
      "Quản lý muốn “cho phép sửa đơn nhanh”. Viết một yêu cầu cho thu ngân có điều kiện, kết quả và cách đo tốc độ.",
      "The manager wants “fast order edits.” Write a requirement for the cashier with a condition, outcome, and performance measure.",
    ],
    hint: [
      "Xác định nhanh tính từ thao tác nào đến dấu hiệu nào; kiểm tra ai được phép sửa sau lúc pha.",
      "Define the start and end of the timing. Check who may edit after preparation begins.",
    ],
    model: [
      "Trước khi pha chế nhận đơn, thu ngân sửa mức đá trên cùng mã. Hệ thống hiển thị phiên bản mới và giữ tiền đã thu. Tại quầy thử 45 đơn/giờ, 95% thao tác ghi v2 và báo thành công trong 2 giây tính từ nút Lưu. Xác nhận lại mốc 2 giây với chủ quán.",
      "Before preparation begins, the cashier can change ice on the same order code. The system displays the new revision and retains the recorded payment. At 45 orders/hour, 95% of saves should store the new revision and show success within two seconds of clicking Save. Validate the two-second target with the owner.",
    ],
    check: [
      "Có người dùng, điều kiện, kết quả nhìn thấy được, phạm vi đo và mốc bắt đầu/kết thúc.",
      "Names an actor, condition, visible outcome, measurement population, and start/end.",
    ],
  },
  {
    id: "missing",
    skill: ["Tìm chỗ còn thiếu", "Find a missing requirement"],
    prompt: [
      "Mô tả hiện tại: “Khách chọn giờ trống rồi ứng dụng gửi mã đặt lịch nail.” Hãy viết hai câu hỏi để tìm yêu cầu còn thiếu.",
      "Current statement: “The client selects an available time and the app sends a nail booking code.” Ask two questions to find missing requirements.",
    ],
    hint: [
      "Đặt mình vào lúc hai khách cùng chọn giờ và lúc gửi mã không thành công.",
      "Consider two guests selecting the same slot and a failed confirmation message.",
    ],
    model: [
      "Nếu hai khách cùng chọn một thợ lúc 14:00, hệ thống xác nhận cho ai và thông báo gì cho người còn lại? Nếu đã tạo lịch nhưng gửi mã thất bại, khách tra mã ở đâu và có phải đặt lại không?",
      "If two guests choose the same technician at 2 p.m., who receives confirmation and what does the other guest see? If the booking succeeds but sending the code fails, where can the guest retrieve it and do they need to book again?",
    ],
    check: [
      "Hai câu hỏi khám phá hai rủi ro khác nhau. Ít nhất một câu hỏi về kết quả khi thao tác lỗi.",
      "The questions uncover distinct risks. At least one covers the outcome of a failed action.",
    ],
  },
  {
    id: "priority",
    skill: ["Ưu tiên trong phạm vi", "Prioritize within scope"],
    prompt: [
      "Đợt thử chỉ còn chỗ cho một hạng mục. Mục tiêu là giảm đơn pha lại vì phiếu cũ. Chọn ứng viên phù hợp nhất.",
      "The pilot has capacity for one change. The objective is fewer remakes caused by stale tickets. Pick the strongest candidate.",
    ],
    hint: [
      "So từng hạng mục với nguyên nhân cần xử lý trong đợt thử.",
      "Compare each item with the specific cause the pilot addresses.",
    ],
    options: [
      ["Thêm bộ màu ngày lễ", "Add a seasonal color theme"],
      [
        "Hiện số phiên bản và dấu đã cập nhật ở quầy pha chế",
        "Show revision numbers and an updated marker at the bar",
      ],
      ["Tích điểm theo giá tiền", "Award points by purchase value"],
    ],
    answer: 1,
    model: [
      "Phiên bản và dấu cập nhật tác động trực tiếp tới khả năng nhận ra phiếu cũ. Hãy đo số đồ pha lại trên các ca tương đương. Màu ngày lễ và tích điểm có thể có giá trị khác, nhưng cần mục tiêu riêng.",
      "Revision numbers and markers directly help baristas distinguish old tickets. Measure remakes in comparable shifts. Seasonal colors and loyalty can offer value under different objectives.",
    ],
    check: [
      "Lý do ưu tiên gắn với mục tiêu và bằng chứng cần thu.",
      "The priority rationale connects to the objective and evidence to collect.",
    ],
  },
  {
    id: "edges",
    skill: ["Giới hạn và ngoại lệ", "Boundaries and exceptions"],
    prompt: [
      "Phòng API nhận số ly từ 1 đến 10, chỉ nhận số nguyên. Nêu bộ giá trị tối thiểu thử sát hai đầu và một ví dụ sai kiểu dữ liệu.",
      "The API lab accepts integer quantities from 1 to 10. List values just inside and outside both limits and one example with the wrong type.",
    ],
    hint: [
      "Thử giá trị ngay bên ngoài mỗi đầu. Thử gửi một chuỗi thay vì số.",
      "Try the value immediately outside each boundary. Send a string instead of a number.",
    ],
    model: [
      '0 bị từ chối, 1 và 10 được chấp nhận, 11 bị từ chối. Chuỗi "2" bị từ chối khi hợp đồng yêu cầu số. Với ca từ chối, kiểm tra không có đơn mới. Với ca được nhận, kiểm tra số lượng được lưu đúng.',
      'Reject 0, accept 1 and 10, reject 11. Reject the string "2" when the contract requires a number. Check that rejected cases create no order and accepted cases store the exact quantity.',
    ],
    check: [
      "Có hai mốc trong giới hạn, hai mốc ngoài giới hạn và kết quả mong đợi.",
      "Includes both valid boundaries, both adjacent invalid values, and expected outcomes.",
    ],
  },
  {
    id: "trace",
    skill: ["Nối yêu cầu với mục tiêu", "Trace requirements to objectives"],
    prompt: [
      "Mục tiêu: giảm đơn hỏi lại mức đá dưới 10%. Viết một yêu cầu có mã, một ca thử và một phép đo sau khi chạy thử.",
      "Goal: fewer than 10% of orders require an ice clarification. Write a requirement with an ID, a test, and a post-pilot measure.",
    ],
    hint: [
      "Ca thử xác minh tính năng. Phép đo sau chạy thử xem mục tiêu kinh doanh có đạt không.",
      "The test verifies a capability. The post-pilot measure checks whether it improved the business outcome.",
    ],
    model: [
      "FR-01 yêu cầu chọn mức đá cho món có đá trước khi xác nhận. TC-01 để trống mức đá: hệ thống nhắc chọn và chưa tạo đơn. Sau thử, Nam đếm số đơn phải hỏi lại giữa 16–17h trên 30 đơn và chia cho 30. So với số gốc 8/30 và mức dưới 10%.",
      "FR-01 requires an ice level for eligible drinks before confirmation. TC-01 leaves it blank: prompt for a choice and create no order. After the pilot, Nam counts clarification orders in a sample of 30 between 4 and 5 p.m. and divides by 30. Compare against 8/30 and the target below 10%.",
    ],
    check: [
      "Mã yêu cầu liên hệ mục tiêu, ca thử có đầu vào/đầu ra, số đo có mẫu số.",
      "The requirement relates to the goal, the case has input/output, and the measure has a denominator.",
    ],
  },
];
