import type { Item } from "./level-zero-exam";

export const processExamForms: Item[][] = [
  [
    {
      id: "exam-6-a01",
      lesson: "process-01",
      prompt: [
        "Dự án tìm lý do khách chờ lúc nhận đồ đã giặt. Điểm bắt đầu phù hợp cho phạm vi quầy là gì?",
        "A project studies waits when collecting clean laundry. What trigger fits the pickup scope?",
      ],
      options: [
        ["Nhà máy dệt gửi vải.", "The mill ships clothing fabric."],
        [
          "Khách đưa phiếu nhận tại quầy.",
          "The customer presents a claim ticket.",
        ],
        ["Tiệm tổng kết năm.", "The shop closes annual reporting."],
      ],
      answer: 1,
      explanations: [
        ["Thuộc quy trình khác.", "That belongs to a different process."],
        ["Khởi động đúng việc đang xem.", "This triggers pickup work."],
        ["Xảy ra sau rất nhiều lượt.", "This follows many individual cases."],
      ],
    },
    {
      id: "exam-6-a02",
      lesson: "process-02",
      prompt: [
        "Lưu đồ kiểm có hộp, nhánh Không đi về chính hình thoi mà không có thao tác. Sửa gì?",
        "A box-availability decision loops No back without action. How should you fix it?",
      ],
      options: [
        [
          "Thêm thao tác bổ sung hộp và giới hạn chờ, rồi quyết định kiểm lại hay báo dời.",
          "Add replenishment, a waiting limit and a recheck or deferral.",
        ],
        ["Đổi tên Không thành Có.", "Rename No to Yes."],
        ["Kéo mũi tên thành vòng tròn lớn hơn.", "Enlarge the loop."],
      ],
      answer: 0,
      explanations: [
        [
          "Điều kiện có thể thay đổi và đường có thể dừng.",
          "The condition can change and the loop can exit.",
        ],
        ["Làm sai ý nghĩa.", "That mislabels the branch."],
        ["Vị trí không sửa vòng lặp.", "Layout does not resolve the loop."],
      ],
    },
    {
      id: "exam-6-a03",
      lesson: "process-03",
      prompt: [
        "Nhân viên quầy gửi phiếu qua điện thoại lúc 13h rồi nhập hệ thống 13h20. As-Is nên lưu gì?",
        "Counter staff sends a form by phone at 13:00 and enters it at 13:20. What should the current-state map retain?",
      ],
      options: [
        ["Chỉ giờ nhập.", "Entry time only."],
        ["Coi cả hai cùng lúc gửi.", "Treat both as sending."],
        [
          "Đường gửi qua điện thoại và hai mốc gửi, nhập khác nhau.",
          "The phone path and separate send and entry times.",
        ],
      ],
      answer: 2,
      explanations: [
        ["Che việc thực tế xảy ra sớm hơn.", "Hides the earlier action."],
        ["Trộn hai mốc.", "Conflates distinct events."],
        [
          "Có dữ kiện cho thời gian làm và độ trễ ghi nhận.",
          "Preserves evidence for both work and entry delay.",
        ],
      ],
    },
    {
      id: "exam-6-a04",
      lesson: "process-04",
      prompt: [
        "Đợt thử chuyển kiểm vé về cổng sớm hơn. Cổng nhanh lên nhưng số khách xin hỗ trợ tăng. Báo gì?",
        "Moving ticket checks upstream speeds the gate but increases help requests. What should you report?",
      ],
      options: [
        [
          "Số thời gian giảm cùng số lượt xin hỗ trợ và nguồn khách.",
          "Time savings alongside help requests and their scope.",
        ],
        ["Chỉ tốc độ cổng.", "Gate speed only."],
        ["Xóa các lượt cần hỗ trợ.", "Remove assisted visits."],
      ],
      answer: 0,
      explanations: [
        ["Giữ lợi ích và tác dụng phụ.", "Captures benefit and spillover."],
        ["Thiếu phần phức tạp dời sang hỗ trợ.", "Misses shifted workload."],
        ["Che một nhóm khách bị ảnh hưởng.", "Hides affected visitors."],
      ],
    },
    {
      id: "exam-6-a05",
      lesson: "process-06",
      prompt: [
        "Một đơn vị chờ giấy phê duyệt đúng 24 giờ rồi nhắc. Ký hiệu nào đặt trước việc gửi nhắc?",
        "A team reminds reviewers after 24 hours. What appears before Send reminder?",
      ],
      options: [
        ["Vòng cuối.", "End event."],
        [
          "Sự kiện timer với vòng kép và đồng hồ.",
          "A double-ring timer event.",
        ],
        ["Cổng XOR tên “gửi nhắc”.", "An XOR named Send reminder."],
      ],
      answer: 1,
      explanations: [
        [
          "Sau vòng cuối không có việc trong đường đó.",
          "No sequence continues after the end.",
        ],
        [
          "Mốc chờ và việc gửi được tách đúng.",
          "Separates the time event from notification.",
        ],
        [
          "Gửi là việc, không phải chọn nhánh.",
          "Sending is a task, not a selection.",
        ],
      ],
    },
    {
      id: "exam-6-a06",
      lesson: "process-07",
      prompt: [
        "Một đơn có thể mua tài liệu, video, cả hai hoặc không món. Cổng nào để cấp quyền theo lựa chọn?",
        "An order can buy notes, video, both or neither. Which gateway can branch according to selected items?",
      ],
      options: [
        ["Song song luôn mở cả hai.", "Parallel always opens both."],
        ["Loại trừ chỉ mở một.", "Exclusive opens just one."],
        [
          "Bao hàm, với đường bỏ qua khi không chọn gì.",
          "Inclusive with a skip default for neither.",
        ],
      ],
      answer: 2,
      explanations: [
        ["Sẽ cấp cả nội dung chưa mua.", "Grants unpurchased content."],
        ["Không đáp ứng ca mua cả hai.", "Misses combined purchases."],
        ["Mở các điều kiện đúng.", "Activates selected routes."],
      ],
    },
    {
      id: "exam-6-a07",
      lesson: "process-08",
      prompt: [
        "Đội kho bàn giao phiếu cho đội đóng gói trong cùng pool. Bên đóng gói gửi yêu cầu tới nhà in ngoài. Nối thế nào?",
        "Warehouse hands off to packing in the same pool; packing contacts an external printer. How connect them?",
      ],
      options: [
        [
          "Luồng liền tới đóng gói, nét đứt gửi nhà in.",
          "Solid to packing, dashed to the printer.",
        ],
        ["Hai nét đứt.", "Both dashed."],
        ["Hai nét liền.", "Both solid."],
      ],
      answer: 0,
      explanations: [
        [
          "Đúng ranh giới nội bộ và bên ngoài.",
          "Respects lane and pool boundaries.",
        ],
        [
          "Nét đứt không nối vai cùng pool.",
          "Messages do not connect the same pool.",
        ],
        [
          "Luồng liền không đi sang nhà in.",
          "Sequence cannot cross to the printer.",
        ],
      ],
    },
    {
      id: "exam-6-a08",
      lesson: "process-10",
      prompt: [
        "Khâu gói xử lý 15 đơn/giờ, quét 40, giao 25. Đến 20 đơn/giờ đều cần gói. Đo bước nào trước?",
        "Packing handles 15/hour, scanning 40, dispatch 25, with 20 arrivals needing packing. Where do you look first?",
      ],
      options: [
        ["Quét vì có số lớn nhất.", "Scanning because its number is highest."],
        [
          "Gói, xem hàng chờ và việc gói lại.",
          "Packing, including queue and rework.",
        ],
        ["Giao vì ở cuối.", "Dispatch because it is last."],
      ],
      answer: 1,
      explanations: [
        [
          "Quét có dư năng lực theo mô tả.",
          "Scanning has spare stated capacity.",
        ],
        [
          "Gói thấp hơn lượng đến.",
          "Packing cannot keep up with stated demand.",
        ],
        [
          "Vị trí cuối không quyết định giới hạn.",
          "The last step need not constrain throughput.",
        ],
      ],
    },
  ],
  [
    {
      id: "exam-6-b01",
      lesson: "process-01",
      prompt: [
        "Quầy trả vé phải đưa lại tiền hoặc xác nhận yêu cầu chờ duyệt. Đầu ra nào quan sát được cho nhánh chờ?",
        "A ticket desk can refund immediately or submit for approval. What observable output fits the pending route?",
      ],
      options: [
        ["Quầy đã kết thúc ca.", "The desk shift ended."],
        [
          "Khách được báo mã yêu cầu với mốc phản hồi và người theo dõi.",
          "The customer gets a reference, response deadline and follow-up owner.",
        ],
        [
          "Đã hoàn tiền dù chưa duyệt.",
          "Refund complete even without approval.",
        ],
      ],
      answer: 1,
      explanations: [
        [
          "Hết ca không nói gì về yêu cầu.",
          "Shift close does not evidence the request.",
        ],
        [
          "Xác nhận đầu ra và quyền theo tiếp.",
          "Provides an observable handoff and responsibility.",
        ],
        ["Sai trạng thái.", "This claims an outcome prematurely."],
      ],
    },
    {
      id: "exam-6-b02",
      lesson: "process-03",
      prompt: [
        "Chỉ thấy sơ đồ xử lý lúc thường, nhưng nhân viên nói khi mạng rớt thì xếp số giấy. Cần làm gì?",
        "The map covers normal work; staff describe a paper queue during outages. What next?",
      ],
      options: [
        [
          "Xác minh một lượt mất mạng và cập nhật đường giấy có nguồn.",
          "Observe or verify an outage instance and annotate the paper route.",
        ],
        [
          "Bỏ giấy vì quy định không ghi.",
          "Ignore it because it is absent from policy.",
        ],
        ["Kết luận mọi ca dùng giấy.", "Assume all shifts use paper."],
      ],
      answer: 0,
      explanations: [
        ["Bổ sung bằng chứng cho biến thể.", "Adds evidence for a variant."],
        ["Làm mất cách làm hiện tại.", "Omits observed practice."],
        ["Chưa có phạm vi để kết luận.", "Scope is unverified."],
      ],
    },
    {
      id: "exam-6-b03",
      lesson: "process-05",
      prompt: [
        "Bản BPMN đặt ô “Nộp hồ sơ” sau vòng tròn viền dày. Sửa gì nếu nộp là phần việc trước khi xong?",
        "A thick circle leads to Submit application. How should it be corrected if submission precedes completion?",
      ],
      options: [
        [
          "Giữ mũi tên vì vòng tròn càng dày càng điều khiển tốt.",
          "Keep it because a thick circle has more control.",
        ],
        ["Xóa vòng bắt đầu.", "Delete the start."],
        [
          "Đưa tác vụ Nộp trước sự kiện cuối và ghi đầu ra đã nộp.",
          "Place Submit before the end event and name the submitted outcome.",
        ],
      ],
      answer: 2,
      explanations: [
        [
          "Sự kiện cuối không có luồng tuần tự đi ra.",
          "An end has no outgoing sequence flow.",
        ],
        [
          "Không sửa thứ tự nộp và xong.",
          "This does not correct the sequence.",
        ],
        ["Đúng nghĩa tác vụ rồi kết thúc.", "Places work before the result."],
      ],
    },
    {
      id: "exam-6-b04",
      lesson: "process-06",
      prompt: [
        "Khâu “Soạn hàng” có sáu việc chi tiết. Sơ đồ giao nhận chỉ cần thấy tên khâu và đầu ra. Dùng gì?",
        "Picking contains six detailed tasks. The overview only needs its name and outcome. What fits?",
      ],
      options: [
        [
          "Quy trình con thu gọn với dấu cộng.",
          "Collapsed subprocess with a plus.",
        ],
        ["Vòng kép biểu thị chờ.", "Double circle for waiting."],
        ["Cổng song song mặc định.", "Parallel gateway by default."],
      ],
      answer: 0,
      explanations: [
        [
          "Giữ chi tiết ở mức dưới.",
          "Preserves internal detail at a lower level.",
        ],
        ["Đây là công việc nhiều bước.", "This is work, not an elapsed event."],
        [
          "Không có căn cứ các việc chạy song song.",
          "No concurrency is established.",
        ],
      ],
    },
    {
      id: "exam-6-b05",
      lesson: "process-07",
      prompt: [
        "Cổng hợp song song chờ việc “in hướng dẫn thêm” dù khách không chọn. Hệ quả gì?",
        "A parallel join waits for optional printing that the customer skipped. What happens?",
      ],
      options: [
        ["Dòng chính tự bỏ chờ.", "The main path always skips the wait."],
        [
          "Có thể chờ một đường chưa được mở và không đi tiếp.",
          "It can wait for an inactive path and fail to continue.",
        ],
        ["Tăng lượng xử lý.", "Throughput increases."],
      ],
      answer: 1,
      explanations: [
        [
          "Cổng không tự hiểu điều kiện tùy chọn.",
          "It does not infer optionality.",
        ],
        [
          "Đây là lỗi hợp nhánh không phù hợp.",
          "The join does not match branch behavior.",
        ],
        ["Có thể bị chặn.", "It may stall processing."],
      ],
    },
    {
      id: "exam-6-b06",
      lesson: "process-08",
      prompt: [
        "Nhà hàng gửi đơn ra đối tác giao. Lúc chưa nhận phản hồi, trạng thái hệ thống nên ghi gì?",
        "A restaurant sends an order to an external driver. What state fits before reply?",
      ],
      options: [
        ["Đã giao.", "Delivered."],
        ["Đã chốt chuyến.", "Driver confirmed."],
        [
          "Đã gửi yêu cầu và đang chờ phản hồi.",
          "Request sent, awaiting response.",
        ],
      ],
      answer: 2,
      explanations: [
        ["Chưa hoàn tất giao.", "Delivery has not happened."],
        ["Chưa có chấp nhận.", "No acceptance exists yet."],
        ["Giữ đúng bằng chứng.", "Reflects actual evidence."],
      ],
    },
    {
      id: "exam-6-b07",
      lesson: "process-09",
      prompt: [
        "Việc “Hẹn lấy lần khác” bị đứng riêng. Khi diễn ca thiếu giấy, quản lý nói chỗ đó chỉ chạy nếu vẫn thiếu sau kiểm lại. Cách sửa nào?",
        "A reschedule task is unreachable. The lead says it happens only if documents are still missing after recheck. What correction fits?",
      ],
      options: [
        [
          "Nối nhánh còn thiếu sau kiểm lại tới Hẹn, rồi tới kết thúc chờ.",
          "Route the post-recheck missing path to Reschedule, then to the deferred end.",
        ],
        ["Nối từ mọi việc.", "Connect every task to it."],
        ["Xóa nhánh thiếu.", "Remove the missing branch."],
      ],
      answer: 0,
      explanations: [
        [
          "Đúng điều kiện vừa tìm được và có kết thúc.",
          "Captures the verified condition and outcome.",
        ],
        ["Thay đổi ý nghĩa ca bình thường.", "Introduces wrong normal paths."],
        ["Mất ca đã xác nhận.", "Loses a known case."],
      ],
    },
    {
      id: "exam-6-b08",
      lesson: "process-11",
      prompt: [
        "Gói nộp có As-Is và To-Be nhưng chưa có dữ liệu. Phần bổ sung nào giúp chủ quy trình rà?",
        "A submission contains current and future maps but no case evidence. What should be added?",
      ],
      options: [
        ["Ảnh trang bìa.", "A cover picture."],
        [
          "Ca thường và ca ngoại lệ có đầu vào, kết quả; số nền và điều chưa chốt.",
          "Normal and exception cases with inputs and outcomes, baseline and open decisions.",
        ],
        ["Chỉ tên người vẽ.", "Only author name."],
      ],
      answer: 1,
      explanations: [
        ["Không giải thích kết quả.", "Does not verify the process."],
        [
          "Cho người rà thử đường và hiểu lý do đổi.",
          "Supports validation and rationale.",
        ],
        ["Không có bằng chứng vận hành.", "Provides no operational evidence."],
      ],
    },
  ],
];
