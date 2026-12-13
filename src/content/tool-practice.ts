import type { Copy } from "./company";

interface ToolPractice {
  tool: string;
  title: Copy;
  setup: Copy;
  steps: Copy[];
  check: Copy;
  references: string[];
  alternative?: {
    route:
      | "/api"
      | "/documents"
      | "/diagram"
      | "/requirements"
      | "/bpmn"
      | "/uml"
      | "/activity"
      | "/sequence"
      | "/state-model"
      | "/erd"
      | "/sql"
      | `/documents?template=${string}`
      | `/company?scenario=${string}`
      | `/cases?project=${string}`
      | `/interview?lesson=${string}`;
    label: Copy;
  };
}

export const toolPractice: Record<string, ToolPractice[]> = {
  "it-07": [
    {
      tool: "Postman",
      title: [
        "Gửi yêu cầu và đọc dữ liệu được trả lại",
        "Send a request and inspect the echoed data",
      ],
      setup: [
        "Dùng Postman và dữ liệu giả. Echo là dịch vụ phản chiếu yêu cầu, nên không cần tài khoản của quán hay mã truy cập.",
        "Use Postman with fictional data. Echo returns details from your request, so you do not need a shop account or access token.",
      ],
      steps: [
        [
          "Tạo yêu cầu GET tới https://postman-echo.com/get.",
          "Create a GET request to https://postman-echo.com/get.",
        ],
        [
          "Ở Params, thêm orderId với giá trị M108 và channel với giá trị counter. Nhấn Send.",
          "In Params, add orderId with value M108 and channel with value counter. Select Send.",
        ],
        [
          "Xem mã HTTP và phần args trong JSON. Đổi channel thành bar, gửi lại rồi so hai phản hồi.",
          "Check the HTTP status and the args object. Set channel to bar, send again, and compare the two responses.",
        ],
      ],
      check: [
        "Lưu hai phản hồi có args.orderId là M108 và args.channel lần lượt là counter, bar. Giải thích vì sao Echo không tạo đơn ở Trà Mây.",
        "Keep both responses with args.orderId M108 and args.channel counter and bar respectively. Explain why Echo does not create a Trà Mây order.",
      ],
      references: ["postman-echo", "postman-request"],
      alternative: {
        route: "/api",
        label: [
          "Luyện phần gửi và đọc phản hồi trong phòng API của bài",
          "Practice sending and reading responses in the API lab",
        ],
      },
    },
  ],
  "it-10": [
    {
      tool: "Jira",
      title: [
        "Ghi lỗi có thể tái hiện trong Jira",
        "Record a reproducible defect in Jira",
      ],
      setup: [
        "Dùng một không gian thử có quyền tạo việc. Chỉ nhập đơn và ảnh giả; chọn loại Bug nếu không gian có loại này.",
        "Use a practice space with permission to create work items. Use only fictional orders and images. Choose Bug if that work type is configured.",
      ],
      steps: [
        [
          "Chọn Create. Đặt tiêu đề “Phiếu M108 in nhiều đá dù đơn lưu ít đá”.",
          "Select Create. Title the item “M108 ticket prints extra ice when the saved order says light ice.”",
        ],
        [
          "Trong Description, ghi phiên bản thử, điều kiện ban đầu, các bước tạo–sửa–in và hai kết quả thực tế/mong đợi. Đính kèm phiếu giả nếu được phép.",
          "In Description, add the build, preconditions, create–edit–print steps, and actual versus expected results. Attach a synthetic ticket if permitted.",
        ],
        [
          "Lưu thẻ, ghi lại mã Jira. Nhờ người khác đọc thẻ và chỉ ra bước họ còn phải đoán.",
          "Save the item and record its Jira key. Ask someone to read it and identify any step they still need to guess.",
        ],
      ],
      check: [
        "Nộp mã thẻ hoặc bản chép nội dung. Một người không có mặt lúc lỗi xảy ra vẫn phân biệt được điều đã thấy và điều mong đợi.",
        "Keep the item key or a copy of its contents. Someone who did not witness the defect can distinguish actual and expected behavior.",
      ],
      references: ["jira-create"],
      alternative: {
        route: "/documents",
        label: [
          "Soạn thông tin lỗi trong phòng tài liệu nếu chưa có Jira",
          "Draft the defect in the Document Lab if Jira is unavailable",
        ],
      },
    },
  ],
  "delivery-08": [
    {
      tool: "Jira",
      title: [
        "Nối yêu cầu phiếu v2 với việc kiểm thử",
        "Link a v2 requirement to its verification work",
      ],
      setup: [
        "Dùng không gian thử. Nếu không có quyền nối thẻ, ghi mã tham chiếu trong phần mô tả.",
        "Use a practice space. If linking is unavailable, record the other work item’s key in the description.",
      ],
      steps: [
        [
          "Tạo một thẻ “Quầy pha nhận biết phiếu v2”. Trong phần mô tả, ghi mục tiêu giảm dùng phiếu cũ và ví dụ M108 v1 → v2 giữ cùng mã.",
          "Create “Bar identifies revised tickets.” Describe the goal of reducing stale tickets and the example of M108 moving from v1 to v2 under the same order code.",
        ],
        [
          "Tạo việc kiểm thử nối lại mạng. Ghi điều kiện, thao tác và kỳ vọng rằng v2 hiển thị sau khi kết nối lại.",
          "Create verification work for reconnecting the bar device. Specify the setup, action, and expected v2 result.",
        ],
        [
          "Nối hai thẻ bằng quan hệ hiện có như relates to. Ghi kết quả thử vào thẻ xác minh khi đã chạy ca thử.",
          "Connect the two items using an available relationship like relates to. Record verification evidence after running the case.",
        ],
      ],
      check: [
        "Từ thẻ yêu cầu, chỉ ra được ca thử, điều kiện đạt và chứng cứ. Phân biệt thao tác chuyển trạng thái trên Jira với mức hoàn thành mà nhóm đã thống nhất.",
        "Starting at the requirement, locate the test, expected outcome and evidence. Distinguish a Jira status change from the team’s actual completion standard.",
      ],
      references: ["jira-create", "jira-link"],
      alternative: {
        route: "/requirements",
        label: [
          "Thử nối yêu cầu với mục tiêu trong phòng thực hành",
          "Practice linking requirements to objectives in the Requirements Lab",
        ],
      },
    },
  ],
  "thinking-04": [
    {
      tool: "Figma",
      title: [
        "Vẽ hai màn hình mẫu để kiểm tra luồng To-Be",
        "Sketch two screens to validate the To-Be flow",
      ],
      setup: [
        "Tạo một file Figma Design bạn có quyền sửa. Dùng dữ liệu giả. Frame là khung chứa một màn hình.",
        "Use a Figma Design file you can edit. Use synthetic data. A frame contains one screen in this exercise.",
      ],
      steps: [
        [
          "Tạo hai frame “Quét kiện hàng” và “Mã không khớp”. Trong frame đầu, hiện mã K27, cửa B và nút “Xác minh mã”.",
          "Create frames named “Scan parcel” and “ID mismatch.” On the first, show K27, door B, and a “Verify ID” button.",
        ],
        [
          "Trong frame lỗi, hiện mã mong đợi K27, mã quét K72, và đường trở lại. Dùng chữ rõ để người xem hiểu lỗi mà không cần dựa vào màu.",
          "In the error frame, show expected K27, scanned K72 and a return action. Use readable labels so color is not the only cue.",
        ],
        [
          "Trong Prototype, nối nút xác minh với frame lỗi và nút quay lại với màn hình đầu. Mở Preview, nhờ một người diễn vai nhân viên giải thích việc cần làm khi thấy lỗi.",
          "In Prototype, connect Verify to the error frame and Back to the first frame. Preview the flow and ask someone acting as the operator what they would do on the error screen.",
        ],
      ],
      check: [
        "Nộp hai ảnh chụp hoặc link file thử cùng một nhận xét. Người xem tìm được hai mã, biết kiện chưa được xuất và quay lại được để kiểm tra.",
        "Keep two screenshots or a practice file link and one observation. The operator can find both IDs, knows dispatch is blocked, and can return to recheck.",
      ],
      references: ["figma-frames", "figma-connect"],
      alternative: {
        route: "/diagram",
        label: [
          "Nếu chưa có Figma, vẽ đường đi và nhánh lỗi bằng lưu đồ",
          "Without Figma, sketch the flow and error path in the Flowchart Lab",
        ],
      },
    },
  ],
  "elicitation-06": [
    {
      tool: "Google Forms",
      title: [
        "Thử một khảo sát trước khi gửi cho cả kho",
        "Pilot a warehouse survey before sharing it widely",
      ],
      setup: [
        "Dùng một biểu mẫu riêng với câu trả lời giả. Tắt thu địa chỉ email trong phần cài đặt nếu tùy chọn đang bật.",
        "Use a private practice form with synthetic responses. Turn off email collection in settings if enabled.",
      ],
      steps: [
        [
          "Tạo ba câu: nhóm ca, có gặp phiếu sửa thiếu số phiên bản trong ba ca gần đây hay chưa, và vị trí máy in nếu có gặp. Cho câu vị trí để trống.",
          "Create three questions: shift group, whether a revised ticket lacked a version number in the last three shifts, and printer location if applicable. Make the location optional.",
        ],
        [
          "Mở bản xem thử. Gửi một phản hồi ca sáng có sự cố và một phản hồi ca tối chưa dùng phiếu sửa. Dùng hai lượt trả lời giả tách riêng.",
          "Use Preview to submit one synthetic morning response with an incident and one evening response that has not used revised tickets.",
        ],
        [
          "Mở Responses. Giả sử mỗi ca có bốn người được mời. Tính tỷ lệ phản hồi từng ca và đánh dấu câu trả lời nào không dùng để tính tỷ lệ gặp sự cố.",
          "Open Responses. Assume four invitees in each shift. Calculate each response rate and identify which response is ineligible for the incident-rate calculation.",
        ],
      ],
      check: [
        "Mỗi ca có tỷ lệ trả lời 1/4. Mẫu số của tỷ lệ gặp sự cố là một người đã dùng phiếu. Ghi rõ đây là lượt thử câu hỏi.",
        "Both response rates are 1/4. The incident-rate denominator is the one person who used the revised ticket. Label the results as a wording pilot.",
      ],
      references: ["forms-create"],
      alternative: {
        route: "/documents",
        label: [
          "Soạn câu hỏi và hai phản hồi giả trong phòng tài liệu",
          "Draft the questions and two synthetic responses in the Document Lab",
        ],
      },
    },
  ],
  "elicitation-07": [
    {
      tool: "FigJam",
      title: [
        "Gom ý kiến và ghi quyết định sau buổi trao đổi nhóm",
        "Cluster workshop input and record decisions",
      ],
      setup: [
        "Tạo một bảng FigJam thử. Dùng ghi chú dán, mỗi tờ một ý.",
        "Open a FigJam practice board. Put one idea on each sticky note.",
      ],
      steps: [
        [
          "Chia bảng làm ba ô: Đã thấy, Đề xuất và Đã chốt. Đưa “máy cũ đọc được 2/5 nhãn” vào ô Đã thấy và ghi người đếm.",
          "Set up three areas: Observations, Proposals, and Decisions. Place “old device read 2/5 labels” under Observations with the source.",
        ],
        [
          "Ghi riêng các đề xuất: in số v2 to hơn, giữ nhãn cũ cho máy chưa đổi, hoặc thử một cửa trước. Gom các tờ có cùng mục đích và đặt tên nhóm.",
          "Add separate proposals: enlarge v2, keep the previous label for older devices, or pilot at one door. Cluster proposals by shared intent and label the groups.",
        ],
        [
          "Đặt ghi chú “Thử năm nhãn” vào ô Đã chốt sau khi giả định trưởng kho đã duyệt việc thử. Để việc dùng nhãn mới tại kho ở ô Đề xuất, kèm người chốt và điều kiện.",
          "Assume the lead approves testing five labels and move that note to Decisions. Keep warehouse adoption under Proposals with an approver and approval criteria.",
        ],
      ],
      check: [
        "Chụp bảng và chỉ ra một dữ kiện, một quyết định thử và một đề xuất còn mở. Người đọc phân biệt được thử nhãn và dùng nhãn thật.",
        "Keep a screenshot and identify one observation, one trial decision, and one proposal still open. Readers can distinguish sample testing from adoption.",
      ],
      references: ["figjam-sticky"],
      alternative: {
        route: "/diagram",
        label: [
          "Dùng ba ô và nối ý trong phòng lưu đồ",
          "Use three labeled groups in the Flowchart Lab",
        ],
      },
    },
  ],
  "elicitation-08": [
    {
      tool: "Jira",
      title: [
        "Theo dõi việc còn mở sau cuộc họp",
        "Track an open action from meeting notes",
      ],
      setup: [
        "Dùng không gian Jira thử. Soạn một bản biên bản giả với mã BB-04 để trỏ về nguồn.",
        "Use a Jira practice space. Draft synthetic meeting notes and label them BB-04 for reference.",
      ],
      steps: [
        [
          "Tạo việc “Thử đọc năm nhãn v2 trên máy cầm tay cũ”. Ghi BB-04, mẫu cần thử và dữ liệu mỗi lần thử cần ghi.",
          "Create “Test five v2 labels on the old handheld device.” Include BB-04, samples and evidence to capture for each test.",
        ],
        [
          "Ghi người phụ trách, hạn thứ Sáu và người nhận kết quả. Nếu bài tập làm một mình, ghi vai giả trong mô tả thay vì gán cho người thật.",
          "Record the owner, Friday deadline and recipient. If working alone, document fictional roles instead of assigning real users.",
        ],
        [
          "Tạo việc riêng về quyết định mở thử tại cửa B. Nối hai việc và ghi trưởng kho sẽ xem kết quả trước khi duyệt.",
          "Create a separate pilot decision item for door B. Link both items and record that the lead will review results before approving.",
        ],
      ],
      check: [
        "Khi việc kiểm mẫu xong, việc duyệt vẫn có thể đang chờ. Giải thích cần có dòng xác nhận nào trước khi chuyển trạng thái duyệt.",
        "Completing the sample test may still leave approval pending. State which confirmation you need before marking the approval complete.",
      ],
      references: ["jira-create", "jira-link"],
      alternative: {
        route: "/documents",
        label: [
          "Ghi việc mở trong mẫu biên bản họp",
          "Track open actions in the meeting minutes template",
        ],
      },
    },
  ],
  "requirements-02": [
    {
      tool: "Jira",
      title: [
        "Nối việc kiểm chất lượng với yêu cầu tra mã",
        "Link a quality check to the order lookup requirement",
      ],
      setup: [
        "Dùng một không gian Jira thử. Ghi mã mục tiêu giả BK1 cho việc giảm giao nhầm hộp tại Bông Mơ.",
        "Use a Jira practice space. Use fictional objective BK1 for reducing wrong handovers at Bông Mơ.",
      ],
      steps: [
        [
          "Tạo việc “Tra đơn khi máy quét không đọc được”. Ghi mã hợp lệ của cửa hàng trả mã hộp và giờ hẹn, còn mã lạ hiện lời báo và cho nhập lại.",
          "Create “Find an order when scanning fails.” An in-store code shows box ID and pickup time; an unknown code produces a message and lets staff try again.",
        ],
        [
          "Tạo việc kiểm tốc độ. Ghi 1.000 đơn giả, ba máy quầy, thời điểm bấm Tra và mốc đọc được kết quả. Ghi ngưỡng 95/100 lượt trong hai giây và cách đếm lỗi.",
          "Create a timing verification item. Record 1,000 fictional orders, three registers, timing from Search until output is readable, the 95/100 within two seconds target and the rule for failed lookups.",
        ],
        [
          "Nối hai việc bằng quan hệ có sẵn và ghi BK1 trong mô tả. Đính kèm bảng kết quả giả 94 lượt đạt, năm chậm, một lỗi và ghi kết luận tương ứng.",
          "Link both items and record BK1 in their descriptions. Attach a synthetic log summary of 94 meeting the target, five slow and one failed. Record the resulting outcome.",
        ],
      ],
      check: [
        "Từ việc tra mã, bạn tìm được điều kiện kiểm và kết quả chưa đạt. Ghi thêm ca đối chiếu đúng mã hộp để kiểm mục tiêu BK1.",
        "Starting at lookup, find the test conditions and failing result. Add a correct-box verification case to support objective BK1.",
      ],
      references: ["jira-create", "jira-link"],
      alternative: {
        route: "/documents",
        label: [
          "Ghi hai mã yêu cầu trong bảng liên kết yêu cầu và phép kiểm",
          "Record both requirement IDs in the traceability template",
        ],
      },
    },
  ],
  "requirements-05": [
    {
      tool: "Figma",
      title: [
        "So hai mẫu tra đơn bằng cùng một tình huống",
        "Compare two pickup mockups with the same scenario",
      ],
      setup: [
        "Dùng file thử và dữ liệu giả. Chuẩn bị hai tờ giấy làm hộp có tem B38 và B83.",
        "Use a practice file and fictional data. Make two paper boxes labeled B38 and B83.",
      ],
      steps: [
        [
          "Tạo hai frame cùng bố cục. Bản A hiện ảnh minh họa khách. Bản B hiện mã hộp B38 và dòng nhắc kiểm tra tem trước khi giao.",
          "Create two frames with identical layouts. A shows an illustrated customer photo. B shows box ID B38 and a label-matching reminder.",
        ],
        [
          "Mở từng bản ở chế độ Present. Nhờ một người đóng vai nhân viên giao hộp cho bạn của khách. Giữ nguyên dữ liệu và cách giao nhiệm vụ ở hai lượt.",
          "Open each version in Present. Ask a tester to act as an employee serving a customer’s delegate. Keep the test data and instructions the same.",
        ],
        [
          "Ghi hộp được chọn, bước người thử phải hỏi và việc xảy ra khi bạn chỉ đưa hộp B83. Đổi thứ tự thử với người thứ hai nếu có.",
          "Record the selected box, any clarification requested, and behavior when only B83 is available. Reverse the order for a second tester if possible.",
        ],
      ],
      check: [
        "Giữ hai ảnh cùng bảng quan sát. Nêu bằng chứng về khả năng chọn đúng hộp, điều chưa chắc từ lượt thử nhỏ và chỉ số cần theo dõi khi mở thử.",
        "Keep the two mockups and observations. Explain evidence for correct selection, limits of the small rehearsal and the metric to follow in the pilot.",
      ],
      references: ["figma-frames"],
      alternative: {
        route: "/documents",
        label: [
          "Ghi hai mẫu và bảng quan sát để diễn thử bằng giấy",
          "Draft two paper samples and an observation log",
        ],
      },
    },
  ],
  "requirements-08": [
    {
      tool: "Case study",
      title: [
        "Đánh giá thay đổi CR-07 tại Bếp Mùa",
        "Assess Bếp Mùa change CR-07",
      ],
      setup: [
        "Mở hồ sơ B06, đọc đề nghị để quầy tự xác nhận phiếu mới khi bếp đã nấu.",
        "Read B06 and the proposal for the counter to confirm edits after cooking starts.",
      ],
      steps: [
        [
          "Nối CR-07 với quy tắc đang áp dụng và ca kiểm mất mạng. Ghi việc gì có thể xảy ra nếu quầy báo thành công nhưng bếp chưa đổi phiếu.",
          "Link CR-07 to the current rule and outage case. State what could happen if the counter reports success before the kitchen updates its ticket.",
        ],
        [
          "So phương án giữ nguyên, thử trước nấu và sửa ngay sau bắt đầu. Ghi Duyên là người duyệt và điều kiện xem lại.",
          "Compare retaining the rule, piloting before cooking and editing after cooking begins. Name Duyên as approver and record review conditions.",
        ],
      ],
      check: [
        "Có đề nghị, tác động, quyết định và bằng chứng còn thiếu.",
        "Includes the request, impacts, decision and remaining evidence.",
      ],
      references: ["ba-assess-change"],
      alternative: {
        route: "/cases?project=bep-mua&assignment=delivery",
        label: [
          "Thử đánh giá thay đổi tại Bếp Mùa",
          "Assess the change at Bếp Mùa",
        ],
      },
    },
    {
      tool: "Jira",
      title: [
        "Ghi đề nghị đổi nơi lấy bánh và quyết định áp dụng",
        "Record a pickup-location change and its decision",
      ],
      setup: [
        "Dùng không gian Jira thử. Dùng mã phạm vi SC-01 và mã đơn giả B38.",
        "Use a practice Jira workspace and fictional scope SC-01 and order B38.",
      ],
      steps: [
        [
          "Tạo thẻ CR1 và ghi SC-01, yêu cầu nhận ở B, mục tiêu, thời điểm và phần đang ngoài đợt thử.",
          "Create CR1 with SC-01, the store B request, desired outcome, timing and current exclusion.",
        ],
        [
          "Tạo hai việc cần xem tác động: chỗ giữ lạnh và kiểm hủy khi hộp đang chuyển. Nối cả hai thẻ về CR1 và ghi rõ đầu mối mỗi việc.",
          "Create tasks for cooling capacity and canceling an in-transit order. Link each to CR1 and record ownership.",
        ],
        [
          "Trong CR1 ghi phương án dời và phương án ngoại lệ. Diễn vai người duyệt chọn dời; ghi lý do, mốc xem lại và số cuộc gọi xin đổi điểm lấy cần thu.",
          "Record deferral and manual exception options. Simulate approving deferral, then capture rationale, review timing and the number of move requests to track.",
        ],
      ],
      check: [
        "Từ CR1 tìm được phạm vi cũ, hai việc xem tác động và quyết định dời. Ghi rõ đợt thử vẫn dùng điểm A và chưa đổi yêu cầu bàn giao cho nhóm làm.",
        "From CR1, locate the old scope, two impact checks and the deferral. Record that the pilot still uses A and implementation scope has not expanded.",
      ],
      references: ["jira-create", "jira-link"],
      alternative: {
        route: "/documents",
        label: [
          "Dùng mẫu đề nghị thay đổi trong phòng tài liệu",
          "Use the change request template in the Document Lab",
        ],
      },
    },
  ],
  "process-02": [
    {
      tool: "BA With Love",
      title: [
        "Thử đường hết ly trong phòng vẽ lưu đồ",
        "Model an out-of-cups route in the Flowchart Lab",
      ],
      setup: [
        "Mở sơ đồ mẫu Trà Mây. Giữ lại bước pha và nhánh hết món để dùng lại khi kiểm. Nếu bạn đã có bản riêng, xuất bản đang học trước khi nạp lại mẫu.",
        "Open the Trà Mây sample. Retain drink preparation and the unavailable-item branch to check later. If you have an existing draft, export it before restoring the sample.",
      ],
      steps: [
        [
          "Thêm quyết định “Còn ly?” trước bước pha. Bỏ đường nối cũ đi thẳng tới pha.",
          "Add a “Cups available?” decision before preparation. Remove the old connector that bypasses it.",
        ],
        [
          "Thêm nhánh Có dẫn đến pha và Không dẫn đến báo chờ hoặc hoàn đơn. Nối cả hai đường tới một điểm kết thúc phù hợp.",
          "Connect Yes to preparation and No to wait or cancellation handling. Connect both to an appropriate end.",
        ],
        [
          "Tạm bỏ nhánh Không, xem cảnh báo rồi nối lại. Diễn một ca thiếu ly và một ca hết món trước khi xuất SVG.",
          "Remove No temporarily, inspect the warning, then reconnect it. Walk one out-of-cups case and one unavailable-item case before exporting SVG.",
        ],
      ],
      check: [
        "Cấu trúc không còn lỗi. Khi còn nguyên liệu nhưng hết ly, đường đi không tới Pha. Nhánh hết món ban đầu vẫn còn.",
        "The structure check passes. With ingredients available but no cups, the path does not reach preparation. The original unavailable-item path remains.",
      ],
      references: ["asq-flowchart"],
      alternative: {
        route: "/diagram",
        label: ["Mở phòng vẽ lưu đồ", "Open the Flowchart Lab"],
      },
    },
  ],
  "process-05": [
    {
      tool: "BA With Love",
      title: [
        "Đọc và sửa sơ đồ BPMN nhận cây",
        "Read and edit the pickup BPMN diagram",
      ],
      setup: [
        "Mở phòng BPMN. Mẫu có một đường nhận cây đúng thẻ. Bản vẽ BPMN được lưu riêng với bản lưu đồ.",
        "Open the BPMN Lab. The sample starts with the tagged-pickup path. BPMN and flowchart drafts are stored separately.",
      ],
      steps: [
        [
          "Lần theo vòng đầu, ba việc và vòng cuối. Đổi tên vòng cuối để nêu rõ cây đã giao và giờ đã lưu.",
          "Trace the start, three tasks and the end. Rename the end to state that the plant was handed over and its time saved.",
        ],
        [
          "Thêm việc “Kiểm người nhận” giữa Tra đơn và Đối chiếu chậu. Bỏ mũi tên cũ, nối Tra đơn tới việc mới, rồi tới Đối chiếu.",
          "Insert “Verify recipient” between lookup and matching. Remove the old bypass and connect lookup through the new task to matching.",
        ],
        [
          "Mở lại trang để kiểm tên và thứ tự đã được lưu, rồi xuất SVG làm bản nộp.",
          "Reload to check the label and connectors were saved, then export an SVG for submission.",
        ],
      ],
      check: [
        "Đi từ đầu tới cuối qua đúng bốn việc; không có mũi tên vào vòng đầu hay ra vòng cuối.",
        "Follow four tasks from start to end, with no sequence flow into the start or out of the end.",
      ],
      references: ["bpmn"],
      alternative: {
        route: "/bpmn",
        label: ["Mở phòng vẽ BPMN", "Open the BPMN Lab"],
      },
    },
  ],
  "process-08": [
    {
      tool: "BA With Love",
      title: [
        "Thử luồng nội bộ và luồng gửi phiếu trong BPMN",
        "Practice internal flow and dispatch messages in BPMN",
      ],
      setup: [
        "Vào phòng BPMN, xuất bản đang học nếu muốn giữ, rồi chọn Nạp mẫu phối hợp giao cây.",
        "Open the BPMN Lab, export your current work if needed, then load the courier collaboration sample.",
      ],
      steps: [
        [
          "Đọc tên hai pool và ba làn. Lần đường liền Tra đơn → Đối chiếu chậu, thẻ → Gửi phiếu giao. Chỉ ra hai lần qua làn.",
          "Identify the two pools and three lanes. Follow the solid Lookup → Match → Send path and locate both lane crossings.",
        ],
        [
          "Tìm mũi tên nét đứt Phiếu giao. Xóa nó, nối lại cùng hai bước với loại Tuần tự, rồi đọc cảnh báo. Đổi đường sai về loại Thông điệp.",
          "Find the dashed Dispatch request. Replace it with a sequence flow between the same tasks, then read the warning. Restore the message flow.",
        ],
        [
          "Thêm tác vụ Gửi kết quả ở bên giao và Nhận kết quả tại quầy. Nối các bước vào quy trình của bên mình, rồi nối hai tác vụ bằng thông điệp theo chiều ngược.",
          "Add Send decision in the courier pool and Receive decision at the counter. Insert each into its own sequence, then connect them with a message in the reverse direction.",
        ],
      ],
      check: [
        "Hai luồng thông điệp có hướng riêng. Nhận kết quả nằm trước kết thúc phía nhà vườn. Đổi tên mốc cuối để phản ánh kết quả đã về, chưa phải cây đã giao.",
        "Both message exchanges are directed. Receiving the decision precedes the nursery end. Rename that outcome to show the decision has arrived, rather than claiming delivery.",
      ],
      references: ["bpmn"],
      alternative: {
        route: "/bpmn",
        label: [
          "Mở mẫu phối hợp trong phòng BPMN",
          "Open the BPMN Lab for the collaboration sample",
        ],
      },
    },
  ],
  "system-02": [
    {
      tool: "BA With Love",
      title: [
        "Thêm mục tiêu tra lịch chiếu vào sơ đồ use case",
        "Add a screening lookup goal to the use-case diagram",
      ],
      setup: [
        "Mở phòng vẽ use case và chọn mẫu Mây Chiếu hoàn chỉnh. Nếu có bản riêng, xuất SVG để lưu một bản xem trước khi đổi mẫu.",
        "Open the Use-case Lab and load the worked Mây Chiếu example. Export a preview of an existing draft before replacing it.",
      ],
      steps: [
        [
          "Tìm biên Đặt vé, vai Khách và mục tiêu Tra cứu vé. Nêu vì sao vai đứng ngoài khung.",
          "Locate the booking boundary, Customer and Look up ticket. Explain why the actor is outside.",
        ],
        [
          "Thêm use case Tra lịch chiếu và nối vai Khách bằng đường Liên hệ tham gia. Giữ mục tiêu này riêng với Tra cứu vé đã mua.",
          "Add Check showtimes and associate Customer. Keep the goal separate from locating a purchased ticket.",
        ],
        [
          "Xem mục Rà sơ đồ rồi xuất SVG. Ghi vai nào thực sự tham gia mỗi việc.",
          "Review the structural feedback, export SVG and list the roles that participate in each goal.",
        ],
      ],
      check: [
        "Sơ đồ có hai mục tiêu khác nhau. Tra lịch chiếu cho biết suất nào còn, còn Tra cứu vé tìm vé theo mã. Bên thanh toán không cần nối vào hai việc này.",
        "The diagram separates finding a showtime from retrieving an existing ticket. Payment need not connect to either goal.",
      ],
      references: ["ibm-usecase", "ibm-uml-boundary"],
      alternative: {
        route: "/uml",
        label: ["Mở phòng vẽ use case", "Open the Use-case Lab"],
      },
    },
  ],
  "system-03": [
    {
      tool: "BA With Love",
      title: [
        "Soạn đặc tả cho lượt giữ ghế H07",
        "Draft a specification for seat hold H07",
      ],
      setup: [
        "Mở mẫu Use case trong phòng tài liệu. Dùng mã và số tiền giả.",
        "Open the Use case template in the Document Lab. Use fictional identifiers and amounts.",
      ],
      steps: [
        [
          "Chèn đề mục. Ghi UC-03 bắt đầu khi khách muốn thanh toán một lượt giữ đang hiệu lực.",
          "Insert headings. Define UC-03 as starting when a customer requests checkout for an active hold.",
        ],
        [
          "Viết bốn bước, một nhánh bị từ chối và một nhánh chưa biết kết quả. Ghi nơi truy lại kết quả thay vì thu tiền lần nữa.",
          "Write four steps, a decline branch, and an uncertain-result branch. Define how to inspect status before retrying payment.",
        ],
        [
          "Đối chiếu tiêu chí rồi tải bản Markdown. Nêu hai trạng thái cuối có thể kiểm bằng mã ghế và mã giữ.",
          "Use the checklist, then download Markdown. State two testable outcomes with a seat or hold reference.",
        ],
      ],
      check: [
        "Trong bản nộp, mốc bắt đầu khác điều kiện trước, và nhánh chưa biết kết quả không phát hành vé hay mặc định thu tiền lại.",
        "The trigger differs from the precondition, and an unknown outcome does not cause premature issuance or a second charge.",
      ],
      references: ["ibm-usecase-spec"],
      alternative: {
        route: "/documents?template=use-case",
        label: [
          "Mở mẫu đặc tả use case",
          "Open the use-case specification template",
        ],
      },
    },
  ],
  "system-05": [
    {
      tool: "BA With Love",
      title: [
        "Sửa liên hệ và chiều extend trong mẫu lỗi",
        "Correct an association and a reversed extend arrow",
      ],
      setup: [
        "Mở phòng use case, chọn Nạp bài sửa sơ đồ và xem phần Rà sơ đồ.",
        "Load the correction exercise in the Use-case Lab and review the feedback.",
      ],
      steps: [
        [
          "Xóa liên hệ giữa Bên thanh toán và Khách. Nối Bên thanh toán với Đặt vé qua Liên hệ tham gia.",
          "Remove the payment-to-customer connector. Associate Payment provider with Book tickets.",
        ],
        [
          "Xóa extend từ Đặt vé tới Áp mã giảm. Nối Áp mã giảm về Đặt vé và giữ include từ Đặt vé tới Tính tổng.",
          "Remove the reversed extend. Point Apply voucher to Book tickets and retain Book tickets include Calculate total.",
        ],
        [
          "Diễn lượt có và không có mã. Xuất SVG, rồi ghi điểm mở rộng Xem lại giá trong bài làm.",
          "Walk bookings with and without a voucher. Export SVG and write down Review price as the extension point.",
        ],
      ],
      check: [
        "Sơ đồ đạt kiểm tra cấu trúc, hai nét đứt đi đúng chiều. Không có mã vẫn đặt được vé và vẫn tính tổng.",
        "Structural checks pass and both dashed arrows point correctly. Booking without a voucher still succeeds and calculates a total.",
      ],
      references: ["ibm-include", "ibm-extend"],
      alternative: {
        route: "/uml",
        label: ["Mở phòng vẽ use case", "Open the Use-case Lab"],
      },
    },
  ],
  "system-06": [
    {
      tool: "BA With Love",
      title: [
        "Thử rẽ và gom hai đường tính giá",
        "Practice guarded pricing paths and a merge",
      ],
      setup: [
        "Mở phòng hoạt động UML và đọc mẫu hai làn Khách, Đặt vé.",
        "Open the UML Activity Lab and inspect the Guest and Booking partitions.",
      ],
      steps: [
        [
          "Tìm nút có hai đường ra. Diễn ca có mã hợp lệ và ca giữ giá gốc. Đọc điều kiện trong ngoặc vuông.",
          "Find the split. Walk a valid code and a base-price run. Read the bracketed guards.",
        ],
        [
          "Thêm hành động Hiện giá vào làn Đặt vé sau nút gom và trước Khách xác nhận. Xóa đường cũ đi tắt.",
          "Insert Display price in Booking after merge and before customer confirmation. Remove the old bypass.",
        ],
        [
          "Thay nút gom bằng nút rẽ để quan sát cảnh báo, rồi đổi lại. Xuất SVG sau khi diễn hai ca.",
          "Replace the merge with a decision to observe the warning, then restore it. Export SVG after walking both cases.",
        ],
      ],
      check: [
        "Cả hai đường thay thế đi tới Hiện giá rồi Khách xác nhận; mỗi lượt chỉ cần một đường.",
        "Either alternative reaches Display price and then customer confirmation; only one branch is taken per run.",
      ],
      references: ["ibm-activity-nodes", "ibm-activity-partitions"],
      alternative: {
        route: "/activity",
        label: ["Mở phòng hoạt động UML", "Open the UML Activity Lab"],
      },
    },
  ],
  "system-07": [
    {
      tool: "BA With Love",
      title: [
        "Sửa thứ tự cấp vé trong sơ đồ trình tự",
        "Fix ticket issuance order in the sequence diagram",
      ],
      setup: [
        "Chọn Nạp bài sửa sơ đồ. Mẫu có ba bên và bốn thông điệp với mã giả H07.",
        "Load the correction exercise. It uses three participants and four messages with fictional hold H07.",
      ],
      steps: [
        [
          "Đọc các mũi tên từ trên xuống. Tìm thông điệp Vé M24 nằm trước kết quả thành công.",
          "Read top to bottom and locate Ticket M24 above the success reply.",
        ],
        [
          "Mở dòng Vé M24, chọn Đưa xuống. Kiểm mã H07 trên yêu cầu thu và trên phản hồi.",
          "Expand Ticket M24 and move it later. Check the H07 reference on both payment request and reply.",
        ],
        [
          "Xuất SVG, rồi ghi trường hợp bị từ chối bằng lời hoặc vẽ một bản khác với nhánh trả kết quả thất bại.",
          "Export the corrected SVG, then write a declined scenario or draw a separate interaction with a decline reply.",
        ],
      ],
      check: [
        "Yêu cầu thu đi từ Đặt vé đến Bên thanh toán. Phản hồi về Đặt vé xuất hiện trước Vé M24. Ca từ chối không có vé.",
        "The request goes from Booking to Payment. Confirmation returns before Ticket M24. The decline scenario issues no ticket.",
      ],
      references: ["ibm-sequence"],
      alternative: {
        route: "/sequence",
        label: ["Mở phòng vẽ trình tự", "Open the Sequence Diagram Lab"],
      },
    },
  ],
  "system-08": [
    {
      tool: "Case study",
      title: [
        "Tách bốn lớp trạng thái chuyển khoản",
        "Separate four transfer state tracks",
      ],
      setup: [
        "Đọc N01 và N03, dùng dấu ACK-42, ST-42, Q-42 và RT-42.",
        "Use ACK-42, ST-42, Q-42 and RT-42 in N01 and N03.",
      ],
      steps: [
        [
          "Vẽ trạng thái của lệnh, ghi có người nhận, đề nghị trả và giao dịch trả.",
          "Diagram transfer, beneficiary posting, return request and return transaction.",
        ],
        [
          "Thử lại RT-42 và kiểm cả lệnh gốc lẫn giao dịch trả.",
          "Replay RT-42 and verify the original and return records.",
        ],
      ],
      check: [
        "Mỗi bước có nguồn bằng chứng và bước trả giữ liên kết tới lệnh gốc.",
        "Each step has evidence, and the return links to the original.",
      ],
      references: ["bis-cpmi-glossary", "fednow-return-reference"],
      alternative: {
        route: "/cases?project=mach-nuoc&assignment=model",
        label: [
          "Mở bài mô hình Mạch Nước",
          "Open the Mạch Nước transfer model",
        ],
      },
    },
    {
      tool: "Case study",
      title: [
        "Tính số khả dụng theo trạng thái",
        "Compute availability by state",
      ],
      setup: [
        "Lấy W01 và W04, mỗi ca bắt đầu ở 500.000 đồng.",
        "Start each W01 and W04 scenario with VND 500,000.",
      ],
      steps: [
        [
          "Ghi số đã ghi, đã giữ và khả dụng ở từng mốc.",
          "Record posted, held and available amounts at each step.",
        ],
        [
          "Thêm nhánh thất bại chắc chắn và chưa rõ; ghi người đối soát.",
          "Add confirmed failure and unknown outcome branches with reconciliation ownership.",
        ],
      ],
      check: [
        "Nhả, giữ và ghi sổ có điều kiện khác nhau.",
        "Release, hold and posting have different conditions.",
      ],
      references: ["ba-rules", "istqb-test-traceability"],
      alternative: {
        route: "/cases?project=vi-hat-de&assignment=model",
        label: ["Mở bài mô hình Hạt Dẻ", "Open the Hạt Dẻ balance model"],
      },
    },
    {
      tool: "Case study",
      title: [
        "Vẽ trạng thái của hành trình nối chuyến",
        "Model connected itinerary states",
      ],
      setup: [
        "Dùng vé BI-21, xe S42 và S77 trong G01–G03.",
        "Use BI-21, S42 and S77 in G01–G03.",
      ],
      steps: [
        [
          "Quy đổi từng dấu và tính khoảng nối cùng ngày tại cảng.",
          "Normalize each time and compute the same-day connection at the harbor.",
        ],
        [
          "Vẽ Có rủi ro, Chờ khách và Đã đổi, mỗi mũi tên có điều kiện.",
          "Diagram At risk, Awaiting guest and Rebooked with guards.",
        ],
      ],
      check: [
        "Không tự xác nhận khi khách chưa đồng ý hoặc chỗ đã hết.",
        "No auto-confirmation without consent or availability.",
      ],
      references: ["rfc3339", "ba-rules"],
      alternative: {
        route: "/cases?project=gio-khoi&assignment=model",
        label: [
          "Mở bài mô hình Gió Khơi",
          "Open the Gió Khơi modeling assignment",
        ],
      },
    },
    {
      tool: "Case study",
      title: [
        "Mô hình giữ phòng và xác nhận kỳ ở",
        "Model hotel holds and confirmation",
      ],
      setup: [
        "Đọc H01 và H05. Lần theo kỳ từ ngày nhận đến trước ngày trả.",
        "Read H01 and H05. Walk the stay from check-in through the night before checkout.",
      ],
      steps: [
        [
          "Vẽ Chờ xác nhận, Đã xác nhận, Hết hạn và Đã nhận phòng. Ghi mốc 10 phút kèm điều kiện còn chờ.",
          "Sketch Pending, Confirmed, Expired and Checked in. Add the 10-minute trigger guarded by Pending.",
        ],
        [
          "Tách trạng thái của đặt chỗ khỏi trạng thái có thể bán của phòng-đêm. Đi qua ca hết hạn sau khi đã xác nhận.",
          "Separate booking state from room-night sellability. Walk through an expiry event after confirmation.",
        ],
      ],
      check: [
        "Hết hạn chỉ nhả quyền giữ đang chờ; kỳ bị từ chối không ghi một đêm riêng lẻ.",
        "Expiry releases pending inventory only, and a rejected stay reserves no isolated night.",
      ],
      references: ["uml", "ba-rules"],
      alternative: {
        route: "/cases?project=may-doc&assignment=model",
        label: [
          "Mở bài mô hình Mây Dốc",
          "Open the Mây Dốc modeling assignment",
        ],
      },
    },
    {
      tool: "BA With Love",
      title: [
        "Thử mốc hết hạn trên máy trạng thái",
        "Check the expiry cutoff in a state machine",
      ],
      setup: [
        "Mở mô hình H07. Giữ mốc giả định là 19h00 và lấy giờ hệ thống nhận phản hồi.",
        "Open the H07 model. Use the illustrative cutoff of 19:00 and the system receipt time.",
      ],
      steps: [
        [
          "Tìm Đang giữ, Đã xác nhận và Hết hạn. Đọc điều kiện trong nhãn hai đường từ Đang giữ.",
          "Find Held, Confirmed and Expired. Read both outgoing transition guards.",
        ],
        [
          "Vẽ thêm trạng thái Chờ đối soát khi yêu cầu thu chưa rõ kết quả. Cho phản hồi đúng mã trước hạn đi tới Đã xác nhận và hết hạn đi tới Hết hạn.",
          "Add Pending reconciliation for an inconclusive payment. Route valid success before cutoff to Confirmed and expiry to Expired.",
        ],
        [
          "Lần ca 18h59, đúng 19h00 và 19h01. Ghi việc đối soát tiền muộn bên cạnh bản xuất SVG, tránh vẽ đường phục hồi lượt đã hết khi chưa có chính sách.",
          "Walk 18:59, exactly 19:00 and 19:01. Document late payment reconciliation alongside the SVG without inventing reactivation policy.",
        ],
      ],
      check: [
        "Tại mốc 19h00, lượt chưa được xác nhận đi tới Hết hạn. Ca trễ giữ trạng thái đó và được chuyển làm việc đối soát riêng.",
        "At 19:00 an unconfirmed hold expires. A late success leaves it expired and creates separate reconciliation work.",
      ],
      references: ["ibm-state-machines", "ibm-uml-transitions"],
      alternative: {
        route: "/state-model",
        label: ["Mở phòng vẽ trạng thái", "Open the State Machine Lab"],
      },
    },
  ],
  "system-10": [
    {
      tool: "Case study",
      title: [
        "Vẽ mô hình đơn giao nhiều kiện",
        "Model an order split across parcels",
      ],
      setup: [
        "Dùng hai dòng 21A và 21B trong hồ sơ L02.",
        "Use lines 21A and 21B from L02.",
      ],
      steps: [
        [
          "Nối biến thể, dòng đơn, kiện và hồ sơ trả. Đặt khóa tồn là biến thể và kho.",
          "Connect variant, order line, parcel and return. Key inventory by variant and warehouse.",
        ],
        [
          "Đánh dấu trạng thái khi mới giao P21A và ghi hai ngày hết hạn cho mỗi dòng.",
          "Record statuses after only P21A arrives and compute each line deadline.",
        ],
      ],
      check: [
        "Bản nháp chỉ được từng kiện chứa dòng nào và dùng đúng dấu giờ giao.",
        "Your draft identifies lines by parcel and uses the right delivery timestamp.",
      ],
      references: ["ba-rules"],
      alternative: {
        route: "/cases?project=lua-he&assignment=model",
        label: ["Mở bài mô hình Lụa Hè", "Open the Lụa Hè modeling assignment"],
      },
    },
    {
      tool: "BA With Love",
      title: ["Sửa khóa ngoại ghế trên vé", "Repair the ticket seat reference"],
      setup: [
        "Mở phòng ERD và nạp bài sửa sơ đồ. Mẫu có vé trỏ thẳng tới Ghế, nên chưa xác định được cùng một ghế ở hai suất.",
        "Open the ERD Lab and load the correction exercise. Ticket currently points to Seat rather than the seat in its particular screening.",
      ],
      steps: [
        [
          "Tìm hai cột thuộc khóa chính của Ghế theo suất: screening_id và seat_id.",
          "Identify both primary-key columns of ScreeningSeat: screening_id and seat_id.",
        ],
        [
          "Xóa tham chiếu Vé → Ghế. Tạo tham chiếu Vé → Ghế theo suất, ghép đúng hai cột cùng tên và giữ cả hai cột trên vé là bắt buộc.",
          "Remove Ticket → Seat. Add Ticket → ScreeningSeat, mapping both matching columns and keeping them required.",
        ],
        [
          "Chọn 0..* vé lịch sử cho mỗi chỗ theo suất rồi xuất SVG. Viết một ví dụ có vé hủy và vé mới cùng ghế.",
          "Choose 0..* historical tickets per screening seat and export SVG. Write a case with a canceled and replacement ticket for one seat.",
        ],
      ],
      check: [
        "Xem được S10/G5 khác S11/G5. Mỗi vé có đúng một cặp; một cặp có thể có nhiều bản cũ, nhưng chỉ một vé đang hiệu lực.",
        "Distinguish S10/G5 from S11/G5. Each ticket references exactly one pair; historical rows are allowed, with one current active ticket.",
      ],
      references: ["ibm-erd", "postgres-constraints"],
      alternative: {
        route: "/erd",
        label: ["Mở phòng thực hành ERD", "Open the ERD Lab"],
      },
    },
  ],
  "doc-01": [
    {
      tool: "Confluence",
      title: [
        "Soạn BRD Lá Thư và ghi việc chờ xác nhận",
        "Draft the Lá Thư BRD and track a pending decision",
      ],
      setup: [
        "Dùng phòng tài liệu hoặc khu Confluence thử mà bạn có quyền sửa. Giữ tài liệu ở bản nháp với dữ liệu giả.",
        "Use the Document Lab or an editable Confluence practice space. Keep the work as a draft with fictional data.",
      ],
      steps: [
        [
          "Tạo BRD-LT-01 v0.1. Thêm Vấn đề, Mục tiêu và cách đo, Phạm vi, Người chốt, Câu hỏi mở. Ghi 18/60 và mốc bắt đầu/kết thúc của phép đo.",
          "Create BRD-LT-01 v0.1 with Problem, Outcome and measure, Scope, Decision owner and Open questions. Record 18/60 and the exact measurement window.",
        ],
        [
          "Ghi một tiệm thử trong bốn cuối tuần, để giao tận nhà ngoài phạm vi. Ghi xếp túi và mua máy quét là hai phương án đang xem.",
          "Scope one store and four weekends; exclude home delivery. Keep pre-sorting and scanners as two candidate options.",
        ],
        [
          "Thêm câu hỏi về đủ người xếp túi với chủ việc và ngày dự kiến xác nhận. Giữ trạng thái chờ cho tới khi có quyết định.",
          "Log whether enough staff can pre-sort, naming the reviewer and due date. Keep it pending until a decision arrives.",
        ],
      ],
      check: [
        "Mục tiêu đo được và không lệ thuộc mua máy. Ranh giới, chủ quyết định và điều chưa chốt nhìn thấy ngay trong bản nháp.",
        "The outcome is measurable independently of scanner purchase. Boundaries, decision authority and pending evidence are visible in the draft.",
      ],
      references: ["atlassian-brd"],
      alternative: {
        route: "/documents?template=brd",
        label: [
          "Mở mẫu BRD trong phòng tài liệu",
          "Open the BRD template in the Document Lab",
        ],
      },
    },
  ],

  "doc-02": [
    {
      tool: "Document Lab",
      title: [
        "Đối chiếu SRS và FRD cho cùng một lượt nhận sách",
        "Compare SRS and FRD for one pickup",
      ],
      setup: [
        "Mở mẫu SRS và FRD trong Phòng tài liệu. Dùng đơn thử LT-208 và hai mã túi khác nhau.",
        "Open the SRS and FRD templates in the Document Lab. Use order LT-208 and two different bag codes.",
      ],
      steps: [
        [
          "Trong SRS, điền phạm vi tra cứu và ghi mốc đo thời gian từ gửi mã đến thấy kết quả. Đánh dấu ngưỡng là đề xuất nếu chưa duyệt.",
          "In the SRS, scope lookup and define elapsed time from code submission to visible result. Mark an unapproved threshold as proposed.",
        ],
        [
          "Đổi sang mẫu FRD. Viết đường khớp mã và đường lệch mã. Với mã lệch, thấy lời nhắc kiểm túi và đơn vẫn Chờ nhận.",
          "Switch to FRD. Write matching and mismatching paths. A mismatch prompts staff to check the bag and leaves the order Pending pickup.",
        ],
        [
          "Dùng chung một mã tham chiếu cho chức năng tra cứu. Ghi liên kết sang mục tiêu BRD rồi tải từng bản Markdown.",
          "Share a lookup reference ID across the documents. Link to the BRD outcome and export each Markdown draft.",
        ],
      ],
      check: [
        "Người kiểm thử tìm được cả điều kiện đo tốc độ và bước xác nhận trạng thái khi lệch mã.",
        "A tester can locate both the response-time measure and the state expected after a code mismatch.",
      ],
      references: ["iso-requirements", "iiba-requirements-documenting"],
      alternative: {
        route: "/documents?template=srs",
        label: ["Mở mẫu SRS", "Open the SRS template"],
      },
    },
  ],
  "doc-03": [
    {
      tool: "Confluence",
      title: [
        "Rà PRD Lá Thư trước khi quyết định mở rộng",
        "Review the Lá Thư PRD before expanding",
      ],
      setup: [
        "Mở mẫu PRD trong Phòng tài liệu hoặc dùng một trang Confluence thử có quyền sửa.",
        "Open the PRD in the Document Lab or use an editable Confluence practice page.",
      ],
      steps: [
        [
          "Ghi 18/60 lượt vượt 8 phút và bước bắt đầu, kết thúc phép đo. Viết mục tiêu tối đa 6/60 trong điều kiện thử tương đương.",
          "Record the baseline of 18/60 over eight minutes and the start and end of measurement. Set a target of at most 6/60 in comparable pilot conditions.",
        ],
        [
          "Phác phạm vi gồm tra cứu và kiểm mã túi. Tách giao tận nhà và tích điểm sang nhóm để sau.",
          "Include lookup and bag-code verification. Defer delivery and loyalty.",
        ],
        [
          "Giả sử kết quả là 5/60 nhưng tỷ lệ giao nhầm cao hơn trước. Ghi đề xuất chưa mở rộng và việc tìm nguyên nhân trước khi thử tiếp.",
          "Assume 5/60 exceeds eight minutes but the wrong-bag rate rises. Write a hold recommendation and the investigation needed before another pilot.",
        ],
      ],
      check: [
        "Bản nháp có cả đích tốc độ và giới hạn giao nhầm. Quyết định thử cho thấy hai điều kiện đều quan trọng.",
        "The draft includes the speed target and wrong-bag guardrail. The pilot decision accounts for both.",
      ],
      references: ["atlassian-prd"],
      alternative: {
        route: "/documents?template=prd",
        label: ["Mở mẫu PRD", "Open the PRD template"],
      },
    },
  ],
  "doc-04": [
    {
      tool: "Document Lab",
      title: [
        "Rà từng hàng trong bảng giao túi",
        "Walk through the pickup decision table",
      ],
      setup: [
        "Mở mẫu bảng quyết định. Dùng một đơn hết hạn, một đơn còn hạn và hai túi có mã khác nhau.",
        "Open the decision-table template. Prepare one expired order, one active order and two differently coded bags.",
      ],
      steps: [
        [
          "Viết bốn hàng cho hết hạn, túi lệch, chưa xác minh và đủ điều kiện giao. Giải thích dấu – ở dòng chú thích.",
          "Write four rows covering expiry, mismatch, missing verification and eligible handover. Define the dash.",
        ],
        [
          "Lần lượt thử cả tám tổ hợp đúng hoặc sai của ba điều kiện. Ghi hàng khớp và hành động cho từng tổ hợp.",
          "Walk all eight true/false combinations of the three conditions. Record the matching row and action for each one.",
        ],
        [
          "Thử thêm ca mất mạng khiến bạn chưa biết hạn đơn. Ghi bước tạm giữ và câu hỏi cần quản lý quầy chốt.",
          "Add an outage case where validity is unknown. Document the temporary hold and the question for the counter manager.",
        ],
      ],
      check: [
        "Cả tám tổ hợp đã biết có đúng một hàng. Ca mất mạng được xử lý riêng và chưa xác nhận giao.",
        "Each known combination has one matching row. The outage is handled separately without confirming handover.",
      ],
      references: ["istqb-decision-table"],
      alternative: {
        route: "/documents?template=decision-table",
        label: ["Mở mẫu bảng quyết định", "Open the decision-table template"],
      },
    },
  ],
  "doc-05": [
    {
      tool: "Jira",
      title: [
        "Chia epic nhận sách và nối các việc cần làm",
        "Slice a pickup epic and connect the work",
      ],
      setup: [
        "Dùng dự án Jira thử có quyền tạo việc hoặc mẫu câu chuyện người dùng trong Phòng tài liệu. Dùng mã giả LT-208.",
        "Use a Jira practice project where you can create work items, or the Document Lab story template. Use fictional code LT-208.",
      ],
      steps: [
        [
          "Tạo epic Nhận sách tại quầy. Tạo hai story là Tra ngăn kệ và Xác nhận giao, rồi chọn epic ở trường Parent nếu cấu hình cho phép.",
          "Create a Counter pickup epic with Locate shelf and Confirm handover stories. Set the epic as Parent where the configuration supports it.",
        ],
        [
          "Viết lợi ích và một ví dụ kiểm được cho mỗi story. Ghi việc xác nhận giao cần kết quả tra đơn. Trong mẫu offline, dùng mã cha và mã việc bằng chữ.",
          "Write a benefit and one checkable example per story. Record that confirming handover depends on lookup. In the offline template, write the parent and item IDs in text.",
        ],
        [
          "Thêm việc con chuẩn bị LT-208 với ngăn B2 dưới story tra đơn. Kiểm rằng công việc chuẩn bị dữ liệu đứng dưới kết quả người dùng cần.",
          "Create a subtask to prepare LT-208 with shelf B2 under lookup. Check that test-data work sits under the user outcome it supports.",
        ],
      ],
      check: [
        "Hai story làm được hai việc có ích riêng, có quan hệ cha con rõ và không giấu phụ thuộc.",
        "The stories deliver distinct outcomes, show clear parentage and record the dependency.",
      ],
      references: ["jira-create", "invest-wake"],
      alternative: {
        route: "/documents?template=story",
        label: ["Mở mẫu câu chuyện người dùng", "Open the user story template"],
      },
    },
  ],
  "doc-06": [
    {
      tool: "Case study",
      title: [
        "Viết tiêu chí cho phiếu sửa R17",
        "Write acceptance criteria for ticket R17",
      ],
      setup: [
        "Mở B02 và đọc dấu giờ R17, rồi mở mục 3 của Bếp Mùa.",
        "Review the R17 timestamps in B02 and open Bếp Mùa assignment 3.",
      ],
      steps: [
        [
          "Viết Given cho v1 đã bắt đầu và v2 đang chờ. Tách When cho bếp chấp nhận và bếp từ chối.",
          "Write Given for v1 already cooking and v2 pending. Write separate When steps for accepting and rejecting the edit.",
        ],
        [
          "Trong Then, ghi bản đang áp dụng, phản hồi đến phục vụ và dấu xác nhận lưu được.",
          "In Then, identify the active version, server notification and retained acknowledgment.",
        ],
      ],
      check: [
        "Có hai ca với kết quả khác nhau có thể kiểm trên quầy và bếp.",
        "Two cases have distinct, observable outcomes in the counter and kitchen.",
      ],
      references: ["ba-rules", "istqb-acceptance-testing"],
      alternative: {
        route: "/cases?project=bep-mua&assignment=model",
        label: [
          "Viết tiêu chí tại Bếp Mùa",
          "Write Bếp Mùa acceptance criteria",
        ],
      },
    },
    {
      tool: "Document Lab",
      title: [
        "Thử tiêu chí nghiệm thu với một người đóng vai QA",
        "Walk acceptance criteria with a peer acting as QA",
      ],
      setup: [
        "Mở mẫu tiêu chí nghiệm thu. Người thử có thể là bạn ở lượt rà sau khi đã cất bản lời giải.",
        "Open the acceptance criteria template. A peer can act as QA, or you can do a second pass with the model answer put away.",
      ],
      steps: [
        [
          "Ghi một ví dụ LT-208 quét nhầm túi LT-209. Nêu rõ phải mở lại đơn để đối chiếu Chờ nhận.",
          "Write the LT-208 example with mismatching bag LT-209. Explicitly reopen the order to verify Pending pickup.",
        ],
        [
          "Ghi ví dụ thứ hai khi túi đúng, đơn còn hạn và người nhận đã xác minh. Chỉ đặt bước xác nhận giao sau các điều kiện đó.",
          "Write a second example with an active order, matching bag and verified recipient. Put confirmation after those conditions.",
        ],
        [
          "Đọc hai ví dụ như hướng dẫn thử và đánh dấu chỗ phải tự đoán dữ liệu. Thêm dữ liệu còn thiếu rồi tải bản nháp.",
          "Read both examples as test instructions and mark any fixture details the tester would have to infer. Supply the missing data and export the draft.",
        ],
      ],
      check: [
        "Người thử biết cần chuẩn bị gì, thực hiện một sự kiện nào trong mỗi ca và quan sát kết quả ở đâu.",
        "A tester can identify setup, a single trigger per case and where to observe the outcomes.",
      ],
      references: ["gherkin-reference"],
      alternative: {
        route: "/documents?template=acceptance",
        label: [
          "Mở mẫu tiêu chí nghiệm thu",
          "Open the acceptance criteria template",
        ],
      },
    },
  ],
  "doc-07": [
    {
      tool: "Document Lab",
      title: [
        "Lần theo ảnh hưởng khi đổi hạn nhận sách",
        "Trace the impact of a pickup cutoff change",
      ],
      setup: [
        "Mở mẫu RTM. Dùng ba ca thử TC-01 tra đơn, TC-02 túi lệch và TC-03 hết hạn.",
        "Open the RTM template. Use TC-01 lookup, TC-02 mismatch and TC-03 expiry.",
      ],
      steps: [
        [
          "Nối OBJ-LT-01 với FR-LT-01 và FR-LT-02. Gắn TC-01 cho tra cứu, TC-02 và TC-03 cho giao túi.",
          "Connect OBJ-LT-01 to FR-LT-01 and FR-LT-02. Link TC-01 to lookup and TC-02 and TC-03 to handover.",
        ],
        [
          "Ghi bản 0.3 có TC-01 và TC-02 đạt, TC-03 chưa chạy. Báo số yêu cầu đã có ca và số yêu cầu có đủ kết quả đạt.",
          "Record that build 0.3 passed TC-01 and TC-02 while TC-03 is unrun. Report requirements with case links separately from those with all required passes.",
        ],
        [
          "Thêm đề xuất đổi hạn từ 18:00 sang 19:00. Ghi ca sát 19:00 và chỗ khách thấy giờ hết hạn ở mục cần rà. Giữ bằng chứng 0.3 bên cạnh việc dự kiến kiểm lại.",
          "Add the proposal to move the cutoff from 18:00 to 19:00. Flag cases around 19:00 and customer-facing expiry text. Keep 0.3 evidence alongside planned retests.",
        ],
      ],
      check: [
        "Bạn tính được 2/2 yêu cầu có ca và 1/2 yêu cầu có đủ bằng chứng đạt. Bản ghi nói rõ ai cần rà thay đổi.",
        "The table shows 2/2 requirements linked to cases and 1/2 with complete passing evidence. Name the person who should review the change.",
      ],
      references: ["istqb-test-traceability"],
      alternative: {
        route: "/documents?template=rtm",
        label: ["Mở mẫu RTM", "Open the RTM template"],
      },
    },
  ],
  "doc-08": [
    {
      tool: "Document Lab",
      title: [
        "Soạn từ điển dữ liệu cho hai mã dễ nhầm",
        "Document two easily confused identifiers",
      ],
      setup: [
        "Mở mẫu từ điển dữ liệu. Chuẩn bị mã nhận LT-008 và mã túi LT-009.",
        "Open the data dictionary template. Use pickup code LT-008 and bag code LT-009.",
      ],
      steps: [
        [
          "Viết một câu giải nghĩa cho mỗi mã. Ghi cái nào lấy từ khách, cái nào đọc từ túi.",
          "Define both codes. Record which comes from the customer and which is read from the bag.",
        ],
        [
          "Thêm kiểu chữ và định dạng. Dùng ví dụ có số 0 đầu, trường hợp túi lệch và trường hợp khách chưa cung cấp mã.",
          "Add the text type and format. Try a leading-zero example, a mismatch, and a customer who has not supplied a code.",
        ],
        [
          "Nối pickup_status với BR-R04. Với dữ liệu mẫu, ghi PENDING hiển thị Chờ nhận và chưa điền giờ giao.",
          "Link pickup_status to BR-R04. In the example, PENDING displays as Pending pickup and no collection time is set.",
        ],
      ],
      check: [
        "Người thử nhập được đúng hai giá trị để đối chiếu và biết trường nào phải rỗng trước khi giao.",
        "The tester can enter both comparison values and identify which field stays empty before collection.",
      ],
      references: ["usgs-data-dictionaries"],
      alternative: {
        route: "/documents?template=data-dictionary",
        label: ["Mở mẫu từ điển dữ liệu", "Open the data dictionary template"],
      },
    },
  ],
  "doc-09": [
    {
      tool: "Confluence",
      title: [
        "Nối biên bản tới phiếu xin đổi giờ",
        "Link the minutes to a cutoff change request",
      ],
      setup: [
        "Dùng phòng tài liệu hoặc trang Confluence thử. Tạo hai bản nháp với dữ liệu giả của Lá Thư.",
        "Use the Document Lab or a Confluence practice page. Create two drafts with fictional Lá Thư data.",
      ],
      steps: [
        [
          "Trong biên bản, ghi Lan nhận kiểm lịch trước 16:00 ngày 17/12. Để đề xuất 19:00 ở phần còn chờ quyết.",
          "In the minutes, assign Lan to check staffing by 16:00 December 17. Keep the proposed 19:00 cutoff pending.",
        ],
        [
          "Đổi sang mẫu Phiếu yêu cầu thay đổi. Tạo CR-LT-03, ghi mốc 18:00 đang dùng, câu hỏi về phiếu đã in và ca kiểm sát giờ hết hạn.",
          "Switch to the change request template. Create CR-LT-03 with the current 18:00 baseline, issued-ticket questions and cutoff tests.",
        ],
        [
          "Ghi mã CR-LT-03 trong biên bản và mã biên bản trong phiếu. Tải hai bản nháp. Người đọc phải thấy ai chốt và vì sao mốc 19:00 chưa áp dụng.",
          "Cross-reference CR-LT-03 and the minutes ID. Export both drafts. The decision owner and the pending approval should be visible.",
        ],
      ],
      check: [
        "Hạn của Lan, bằng chứng cần đưa lại và quyết định của chủ dự án là ba thông tin rõ ràng.",
        "Lan’s deadline, the evidence expected and the owner’s pending decision are explicit.",
      ],
      references: ["confluence-meeting-notes", "ba-life-cycle"],
      alternative: {
        route: "/documents?template=minutes",
        label: ["Mở mẫu biên bản họp", "Open the meeting minutes template"],
      },
    },
  ],
  "doc-10": [
    {
      tool: "Confluence",
      title: [
        "So hai phiên bản và ghi phạm vi duyệt",
        "Compare two versions and record approval scope",
      ],
      setup: [
        "Dùng trang Confluence thử hoặc hai tệp Markdown xuất từ Phòng tài liệu. Ghi ngày và mã phiên bản cho mỗi bản.",
        "Use a Confluence practice page or two Markdown exports from the Document Lab. Label each with its date and version.",
      ],
      steps: [
        [
          "Lưu bản 1.0 với mốc 18:00, rồi tạo bản nháp 1.1 nối CR-LT-03 và thử mốc 19:00 tại tiệm A.",
          "Save 1.0 at 18:00 and draft 1.1 linked to CR-LT-03 for a 19:00 trial at Shop A.",
        ],
        [
          "Mở lịch sử phiên bản và so phần thay đổi. Nếu dùng tệp offline, đặt hai bản cạnh nhau và ghi đặc điểm khác nhau ở phần đầu tài liệu.",
          "Use version history to compare edits. Offline, open the exports side by side and log the differences at the start of the document.",
        ],
        [
          "Thêm ghi chú chủ dự án duyệt thử tại A khi đủ nhân viên. Ghi bản 1.0 vẫn áp dụng ở B và ngày rà lại sau thử.",
          "Record that the owner approved Shop A subject to staffing. Note that Shop B stays on 1.0 and set a post-pilot review date.",
        ],
      ],
      check: [
        "Người đọc tìm được thay đổi, bản đang dùng ở mỗi tiệm và điều kiện bật thử.",
        "A reader can locate the differences, the applicable version at each shop and the activation condition.",
      ],
      references: ["confluence-version-history"],
      alternative: {
        route: "/documents?template=change",
        label: [
          "Mở mẫu phiếu thay đổi để ghi phạm vi duyệt",
          "Open the change request template",
        ],
      },
    },
  ],
  "doc-11": [
    {
      tool: "Document Lab",
      title: [
        "Rà gói bàn giao với vai người nhận",
        "Review the handover as its recipient",
      ],
      setup: [
        "Dùng RTM, biên bản và phiếu thay đổi đã soạn. Mở mẫu kế hoạch UAT để ghi ca còn cần người vận hành thử.",
        "Use your RTM, minutes and change request. Open the UAT plan to capture scenarios still needing operational verification.",
      ],
      steps: [
        [
          "Lập danh sách tài liệu và phiên bản. Ghi nơi dùng 1.0, nơi thử 1.1, và đường dẫn hoặc tên tệp chính thức.",
          "Index document versions and authoritative file names or links. Indicate where 1.0 applies and where 1.1 is piloted.",
        ],
        [
          "Ghi ca khách đưa phiếu cũ lúc 18:30. Chỉ nơi kiểm giờ hiệu lực, người chốt và trạng thái kiểm.",
          "Record the old-ticket 18:30 scenario, including where to check the applicable cutoff, decision owner and test status.",
        ],
        [
          "Đóng vai nhân viên mới từ tiệm B. Dùng đúng chỉ dẫn vừa viết để tìm bản dùng và một việc mở. Sửa mục lục nếu phải đoán.",
          "Act as a new staff member at Shop B. Use the index to locate the applicable version and an open item. Fix anything the recipient had to guess.",
        ],
      ],
      check: [
        "Đọc theo gói tìm được bản 1.0 cho tiệm B và chỉ đúng phần chưa có bằng chứng ở tiệm A.",
        "The package leads to 1.0 for Shop B and identifies missing evidence for Shop A.",
      ],
      references: ["istqb-test-traceability", "ba-life-cycle"],
      alternative: {
        route: "/documents?template=uat",
        label: ["Mở mẫu kế hoạch UAT", "Open the UAT plan template"],
      },
    },
  ],
  "tech-01": [
    {
      tool: "API Lab",
      title: [
        "Theo dấu một lượt hỏi thực đơn",
        "Trace a menu request and response",
      ],
      setup: [
        "Dùng phòng API mô phỏng. GET là cách hỏi lấy dữ liệu, còn /menu chỉ nơi cung cấp thực đơn.",
        "Open the mock API Lab. GET requests information, and /menu identifies the menu resource.",
      ],
      steps: [
        [
          "Chọn GET, nhập /menu rồi bấm Gửi thử. Ghi phần bạn gửi và một mục máy chủ mô phỏng trả lại.",
          "Choose GET, enter /menu and send it. Record what you sent and one item returned by the simulation.",
        ],
        [
          "Giữ GET và đổi đường dẫn sang /menus. So phản hồi với lần đầu. 200 báo thành công, 404 báo không tìm thấy mục được hỏi.",
          "Keep GET and switch the path to /menus. Compare responses. 200 signals success and 404 means the requested resource was not found.",
        ],
        [
          "Vẽ hai mũi tên cho mỗi lượt: yêu cầu đi và phản hồi về. Ghi cả hai lượt đều có câu trả lời, còn ca chờ quá lâu trong bài là chưa nhận được phản hồi.",
          "Draw outbound and return arrows for both attempts. Both got a response; the lesson timeout case has no response available to the client.",
        ],
      ],
      check: [
        "Phân biệt dữ liệu thực đơn, câu báo không tìm thấy và trường hợp chưa nhận được phản hồi.",
        "Distinguish menu data, an explicit not-found response and an unanswered request.",
      ],
      references: ["client", "http"],
      alternative: {
        route: "/api",
        label: ["Mở phòng API mô phỏng", "Open the mock API Lab"],
      },
    },
  ],

  "tech-02": [
    {
      tool: "API Lab",
      title: ["So hành động đọc và tạo", "Compare reading and creation"],
      setup: [
        "Dùng phòng mô phỏng, đặt lại dữ liệu. Phòng này chỉ chạy GET và POST trên /menu và /orders theo bộ nút có sẵn.",
        "Use the offline simulator and reset fixtures. Its built-in routes support only the documented GET and POST operations on /menu and /orders.",
      ],
      steps: [
        [
          "Gửi GET /menu và ghi hai mặt hàng được trả về.",
          "Send GET /menu and record the two returned menu items.",
        ],
        [
          "Dùng mã Bearer demo-tea. Gửi GET /orders, ghi danh sách trước khi tạo.",
          "Use Bearer demo-tea. Send GET /orders and record the initial list.",
        ],
        [
          "Gửi POST /orders với tea-01 và quantity 1. Sau đó gửi GET /orders lần nữa để đếm số đơn.",
          "Send POST /orders for tea-01 and quantity one. Read GET /orders again to count the stored orders.",
        ],
      ],
      check: [
        "Tra cứu hai lần không tạo thêm. Một lượt POST hợp lệ thêm một đơn và cấp mã.",
        "Repeating lookup does not create an order. One valid POST adds one identified order.",
      ],
      references: ["mdn-methods"],
      alternative: {
        route: "/api",
        label: ["Mở phòng API", "Open the API Lab"],
      },
    },
  ],
  "tech-03": [
    {
      tool: "API Lab",
      title: [
        "Đọc mã HTTP cùng phần thân",
        "Read HTTP status with response content",
      ],
      setup: [
        "Mở phòng API, chọn POST /orders. Bắt đầu với thân hợp lệ và để trống ô Authorization.",
        "Open the lab and select POST /orders. Start with a valid body and empty Authorization.",
      ],
      steps: [
        [
          "Gửi và chép mã số phản hồi cùng trường code trong nội dung.",
          "Send and record both the HTTP status and the code in its body.",
        ],
        [
          "Điền Bearer demo-tea. Giữ các trường khác, gửi lại. So mã lần hai và tìm id.",
          "Enter Bearer demo-tea. Keep the other inputs stable, send and compare the status; locate the ID.",
        ],
        [
          "Từ 401 và 201, viết hai thông báo người dùng với bước tiếp phù hợp.",
          "Write distinct user feedback and next steps for 401 and 201.",
        ],
      ],
      check: [
        "Lời giải phân biệt mã HTTP 401 với DEMO_TOKEN_REQUIRED trong phần thân và xác nhận có id sau 201.",
        "The write-up distinguishes HTTP 401 from DEMO_TOKEN_REQUIRED in the body and identifies the new ID after 201.",
      ],
      references: ["mdn-status"],
      alternative: {
        route: "/api",
        label: ["Thử đọc phản hồi", "Practice reading responses"],
      },
    },
  ],
  "tech-04": [
    {
      tool: "API Lab",
      title: [
        "Tách sai cú pháp JSON và sai kiểu dữ liệu",
        "Distinguish invalid JSON from a valid document with the wrong type",
      ],
      setup: [
        "Trong phòng API, chọn POST /orders và giữ Bearer demo-tea hợp lệ. API mẫu này nhận JSON; chỉ đọc ví dụ XML trong bài.",
        "In the API Lab, select POST /orders and keep Bearer demo-tea valid. This sample accepts JSON; review the XML as a reading example.",
      ],
      steps: [
        [
          'Gửi {"itemId":"tea-01","quantity":1} và xem 201.',
          'Send {"itemId":"tea-01","quantity":1} and inspect 201.',
        ],
        [
          'Đổi quantity thành "1" có dấu ngoặc kép và chạy lại. Kỳ vọng 422 vì đây là chữ.',
          'Change quantity to the quoted string "1". Expect 422 because the value is text.',
        ],
        [
          "Bỏ dấu ngoặc kép quanh tên trường quantity, rồi gửi lại. Đối chiếu 400 vì JSON chưa đọc được.",
          "Remove quotes around the quantity member name. Send and compare the 400 parse failure.",
        ],
      ],
      check: [
        "Bạn giải thích được vì sao tài liệu đọc được nhưng sai kiểu khác với tài liệu không đọc được.",
        "Explain why a readable document with the wrong type differs from unparsable input.",
      ],
      references: ["json-rfc", "mdn-status"],
      alternative: {
        route: "/api",
        label: ["Thử với JSON mẫu", "Try the JSON example"],
      },
    },
  ],
  "tech-05": [
    {
      tool: "Swagger UI",
      title: [
        "Rà tệp OpenAPI của phòng API",
        "Review the API Lab OpenAPI file",
      ],
      setup: [
        "Tải mẫu OpenAPI trong phòng API. Có thể đọc JSON bằng trình soạn thảo hoặc mở bằng công cụ Swagger có sẵn. Địa chỉ mẫu trong đặc tả không nhận yêu cầu.",
        "Download the OpenAPI sample in the lab. Read the JSON or render it with an available Swagger tool. The sample address does not receive requests.",
      ],
      steps: [
        [
          "Mở paths → /orders → post. Tìm quantity trong requestBody, kiểm kiểu và ranh giới.",
          "Open paths → /orders → post. Find quantity in requestBody and check type and boundaries.",
        ],
        [
          "Trong responses, tìm điều báo 201 và code của ca 422. Chép mỗi ca một dòng.",
          "In responses, locate 201 and the error code for 422. Record each case.",
        ],
        [
          "Chạy hai ca với quantity 10 và 11 trong phòng API. Nêu điểm khớp hoặc khác đặc tả.",
          "Run quantity 10 and 11 inside the lab. Report agreement or discrepancy with the contract.",
        ],
      ],
      check: [
        "Bạn tìm được hai giới hạn của quantity, rồi xác nhận 10 trả 201 và 11 trả 422.",
        "Locate both quantity bounds and verify 201 for 10 and 422 for 11.",
      ],
      references: ["openapi-311", "swagger-ui"],
      alternative: {
        route: "/api",
        label: ["Tải đặc tả trong phòng API", "Find the spec in the API Lab"],
      },
    },
  ],
  "tech-06": [
    {
      tool: "Postman",
      title: [
        "Gửi dữ liệu thử và ghi kết quả có thể làm lại",
        "Send test data and record reproducible evidence",
      ],
      setup: [
        "Nếu có Postman và mạng, dùng Postman Echo với dữ liệu giả. Bài kiểm quy tắc số ly của Trà Mây chạy trong phòng cục bộ.",
        "With Postman and internet access, use Postman Echo with fictional data. Run the tea quantity rule check in the offline lab.",
      ],
      steps: [
        [
          'Trong Postman, chọn POST https://postman-echo.com/post, chọn Body raw JSON và gửi {"quantity":0}. Tìm giá trị 0 trong phản hồi để kiểm dữ liệu đã đi.',
          'In Postman, send POST https://postman-echo.com/post with a raw JSON body of {"quantity":0}. Find the echoed zero.',
        ],
        [
          "Trong phòng API, gửi POST /orders với tea-01, quantity 0 và Bearer demo-tea. Giữ nguyên mã khi so với ca quantity 1.",
          "In the API Lab, POST /orders with tea-01, quantity zero and Bearer demo-tea. Keep the token stable for comparison with quantity one.",
        ],
        [
          "Ghi rõ nơi chạy, đầu vào, mã và nội dung trả về cho từng lượt. Nêu vì sao Echo trả lại giá trị còn Trà Mây có thể từ chối.",
          "Record environment, input, status and body. Explain why Echo repeats the value while the tea mock can reject it.",
        ],
      ],
      check: [
        "Hai lượt có hợp đồng khác nhau. Báo cáo không lấy kết quả Echo làm bằng chứng quy tắc Trà Mây.",
        "Evidence identifies each contract and does not infer mock business policy from Echo behavior.",
      ],
      references: ["postman", "postman-echo"],
      alternative: {
        route: "/api",
        label: ["Chạy kiểm tra cục bộ", "Run the offline checks"],
      },
    },
  ],
  "tech-07": [
    {
      tool: "ERD Lab",
      title: [
        "Rà một dòng và khóa của bảng lịch",
        "Review row meaning and the booking key",
      ],
      setup: [
        "Mở phòng ERD. Dùng bản nháp riêng nếu đang có bài vẽ cũ cần giữ.",
        "Open the ERD Lab. Keep a copy of any earlier diagram if you need it.",
      ],
      steps: [
        [
          "Thêm bảng Booking với booking_id, customer_name, starts_at và status. Đánh dấu booking_id là khóa chính.",
          "Add Booking with booking_id, customer_name, starts_at and status. Mark booking_id as the primary key.",
        ],
        [
          "Trong ghi chú, viết hai dòng B017 và B018 cùng tên Mai. Thêm một dòng thử có B017 trùng mã.",
          "In a note, write B017 and B018 with the same customer name. Add an example that repeats B017.",
        ],
        [
          "Rà dòng nào hợp lệ và nêu riêng quy tắc sức chứa một cầu nâng. Sơ đồ giúp rà cấu trúc; chưa có cơ sở dữ liệu nào được tạo từ ví dụ.",
          "Review which example rows are valid and state a separate lift-capacity rule. The diagram reviews structure without creating an actual database.",
        ],
      ],
      check: [
        "Hai lịch khác mã có thể cùng tên. Dòng trùng B017 sai quy tắc khóa.",
        "Distinct bookings may share a name; the repeated B017 violates the key.",
      ],
      references: ["pg-table-basics", "pg-keys"],
      alternative: {
        route: "/erd",
        label: ["Mở phòng ERD", "Open the ERD Lab"],
      },
    },
  ],
  "tech-08": [
    {
      tool: "ERD Lab",
      title: [
        "Nối mã khách từ bảng lịch",
        "Link customer IDs from the booking table",
      ],
      setup: [
        "Trong phòng ERD, dùng hai bảng Customer và Booking cho ví dụ An Khang.",
        "Use the ERD Lab to model An Khang Customer and Booking tables.",
      ],
      steps: [
        [
          "Đặt customer_id làm khóa chính ở Customer và booking_id làm khóa chính ở Booking. Thêm customer_id ở Booking.",
          "Use customer_id as the Customer key and booking_id as the Booking key. Add customer_id to Booking.",
        ],
        [
          "Nối Booking.customer_id tới Customer.customer_id và chọn mỗi lịch cần một khách. Đầu khách có thể có 0 đến nhiều lịch.",
          "Map Booking.customer_id to Customer.customer_id. Require one customer per booking and allow zero or many bookings per customer.",
        ],
        [
          "Đi qua C001 có B017 và B018, rồi thử vẽ tình huống C404 không tồn tại bằng ví dụ trên giấy hoặc trong ghi chú.",
          "Walk C001 with B017 and B018. Then describe the nonexistent C404 case in a note or on paper.",
        ],
      ],
      check: [
        "Bạn chỉ đúng khóa phía được tham chiếu và giải thích vì sao cùng mã khách có thể lặp ở bảng lịch.",
        "Identify the referenced key and explain why the same customer ID may recur across appointments.",
      ],
      references: ["pg-keys"],
      alternative: {
        route: "/erd",
        label: ["Mở phòng ERD", "Open the ERD Lab"],
      },
    },
  ],
  "tech-09": [
    {
      tool: "SQL Lab",
      title: [
        "Chạy và kiểm bộ lọc lịch đang chờ",
        "Run and verify a pending booking filter",
      ],
      setup: [
        "Mở phòng SQL và xem các dòng của bảng bookings.",
        "Open the SQL Lab and inspect the bookings preview.",
      ],
      steps: [
        [
          "Chạy câu mẫu ban đầu để thấy cả lịch đang chờ, đã hủy và đã xong.",
          "Run the starter query and observe all statuses in its results.",
        ],
        [
          "Thêm WHERE status = 'pending' và chạy lại. So mã lịch với bảng mẫu.",
          "Add WHERE status = 'pending', run again and compare IDs with the fixture.",
        ],
        [
          "Thử thêm AND customer_id = 'C001'. Ghi lý do B019 bị loại và đặt lại bài khi xong.",
          "Try adding AND customer_id = 'C001'. Explain why B019 is excluded, then reset the exercise.",
        ],
      ],
      check: [
        "Câu lọc đầu có B017 và B019. Câu thêm mã khách chỉ còn B017.",
        "The first filter returns B017 and B019. Adding the customer condition leaves B017.",
      ],
      references: ["sqlite"],
      alternative: {
        route: "/sql",
        label: ["Mở phòng SQL", "Open the SQL Lab"],
      },
    },
  ],
  "tech-10": [
    {
      tool: "SQL Lab",
      title: [
        "Gom và xếp nhóm trạng thái",
        "Group and order appointment states",
      ],
      setup: [
        "Trong phòng SQL, chọn bài Đếm và sắp lịch theo trạng thái.",
        "In the SQL Lab, select Count and sort bookings by status.",
      ],
      steps: [
        [
          "Dùng SELECT status, COUNT(*) AS total và GROUP BY status. So ba nhóm với bảng mẫu.",
          "Use SELECT status, COUNT(*) AS total and GROUP BY status. Compare the three groups against the fixture.",
        ],
        [
          "Thêm ORDER BY total DESC, status ASC. Rà nhóm lớn nhất lên trước và thứ tự hai nhóm có cùng số lượng.",
          "Add ORDER BY total DESC, status ASC. Check the highest group and the tie-break.",
        ],
        [
          "Đổi chiều của total rồi chạy lại để xem phản hồi chấm và giải thích vì sao dữ liệu bằng nhau mà thứ tự khác.",
          "Reverse the count sort, rerun and explain why identical rows can fail the ordering criterion.",
        ],
      ],
      check: [
        "Thứ tự đúng là pending 2, canceled 1, completed 1.",
        "The expected order is pending 2, canceled 1, completed 1.",
      ],
      references: ["sqlite"],
      alternative: {
        route: "/sql",
        label: ["Mở phòng SQL", "Open the SQL Lab"],
      },
    },
  ],
  "tech-11": [
    {
      tool: "SQL Lab",
      title: [
        "Giữ khách chưa có lịch bằng LEFT JOIN",
        "Keep customers with no bookings using LEFT JOIN",
      ],
      setup: [
        "Mở phòng SQL và chọn bài Nối lịch nhưng giữ đủ khách.",
        "Open the SQL Lab and choose Join bookings and preserve all customers.",
      ],
      steps: [
        [
          "Chạy câu có sẵn. Đếm số lần mỗi khách xuất hiện.",
          "Run the starter query and count occurrences of each customer.",
        ],
        [
          "Thêm AND b.status = 'pending' vào điều kiện ON. Kiểm cả bảng kết quả và cột mã lịch của Hà.",
          "Add AND b.status = 'pending' to the ON condition. Inspect the result and Hà’s booking ID.",
        ],
        [
          "Đổi điều kiện lọc pending sang WHERE, chạy lại rồi ghi vì sao dòng Hà biến mất.",
          "Move the pending filter to WHERE, rerun and explain why Hà disappears.",
        ],
      ],
      check: [
        "Hai bản khác nhau ở dòng Hà. Bản giữ đủ khách cho Hà mã lịch NULL.",
        "The versions differ on Hà. The preserving query shows her NULL booking ID.",
      ],
      references: ["sqlite"],
      alternative: {
        route: "/sql",
        label: ["Mở phòng SQL", "Open the SQL Lab"],
      },
    },
  ],

  "tech-12": [
    {
      tool: "Document Lab",
      title: [
        "So hai danh sách có cùng số dòng",
        "Reconcile lists with equal row counts",
      ],
      setup: [
        "Mở mẫu từ điển dữ liệu để ghi lại trường nguồn và đích của tiệm An Khang.",
        "Open the data dictionary template for An Khang’s source and target fields.",
      ],
      steps: [
        [
          "Lập ba dòng gồm mã lịch, giờ và trạng thái. Dùng B018 để minh họa canceled thành VOID.",
          "Map ID, time and status; use B018 to illustrate canceled mapping to VOID.",
        ],
        [
          "Ghi danh sách nguồn B017, B018, B019, B020 và danh sách đích B017, B017, B019, B020. So số lần mỗi mã.",
          "Compare source B017, B018, B019, B020 to target B017, B017, B019, B020 and count occurrences per ID.",
        ],
        [
          "Ghi mã thiếu, mã trùng và điều kiện kiểm trước khi chạy lại.",
          "Record the missing ID, duplicate ID and checks after replay.",
        ],
      ],
      check: [
        "Tìm được B018 thiếu và B017 trùng dù hai bên cùng có bốn dòng.",
        "Identify missing B018 and duplicate B017 despite matching totals.",
      ],
      references: ["usgs-data-dictionaries"],
      alternative: {
        route: "/documents?template=data-dictionary",
        label: ["Mở mẫu từ điển dữ liệu", "Open data dictionary template"],
      },
    },
  ],
  "tech-13": [
    {
      tool: "Case study",
      title: [
        "Đặc tả quyền khi E17 chuyển nhóm",
        "Specify permissions for the E17 transfer",
      ],
      setup: [
        "Dùng quyết định M-17 và đơn P-71 từ E01.",
        "Use decision M-17 and request P-71 from E01.",
      ],
      steps: [
        [
          "So quyền trước giờ hiệu lực với lúc đã áp dụng đủ hai xác nhận.",
          "Compare permissions before effect and after both acknowledgments.",
        ],
        [
          "Thêm ca thiếu xác nhận thu quyền; nêu thao tác nào phải chặn và ai nhận P-71.",
          "Add an unconfirmed-revocation case. Specify restricted actions and P-71 ownership.",
        ],
      ],
      check: [
        "Bản nháp tách được tài khoản còn hoạt động khỏi quyền thực hiện từng nghiệp vụ.",
        "Your draft distinguishes an active account from authority to perform each action.",
      ],
      references: ["owasp-authorization", "ba-rules"],
      alternative: {
        route: "/cases?project=xuong-son-tra&assignment=model",
        label: [
          "Mở bài mô hình Xưởng Sơn Trà",
          "Open the Sơn Trà role-modeling assignment",
        ],
      },
    },
    {
      tool: "API Lab",
      title: [
        "So xác thực trong mô phỏng và phân quyền theo chi nhánh",
        "Compare mock authentication with branch authorization",
      ],
      setup: [
        "Phòng API dùng mã giả và chỉ kiểm có đúng mã thử. Các vai trò theo chi nhánh là bài thiết kế trên giấy.",
        "The API Lab checks only the built-in fictional token. Branch roles are a design exercise.",
      ],
      steps: [
        [
          "Gửi GET /orders khi chưa điền Authorization. Ghi 401 và mã trong phản hồi.",
          "Send GET /orders with empty Authorization and record 401 and the response code.",
        ],
        [
          "Điền Bearer demo-tea, gửi lại và so kết quả. Nêu phép kiểm mô phỏng vừa cho thấy.",
          "Use Bearer demo-tea, retry and describe the demonstrated check.",
        ],
        [
          "Viết hai ca phân quyền giả lập cho lễ tân A đọc lịch A và lịch B. Nêu dữ liệu nào cần tránh trả ở ca từ chối.",
          "Write design cases for clerk A reading branch A and branch B records, including what must be withheld on denial.",
        ],
      ],
      check: [
        "Phân biệt kết quả 401 của phòng API với ca phân quyền cần kiểm ở hệ thống thật.",
        "Distinguish the lab’s 401 from the separate authorization requirement.",
      ],
      references: ["jwt-rfc", "mdn-status"],
      alternative: {
        route: "/api",
        label: ["Mở phòng API", "Open the API Lab"],
      },
    },
  ],
  "tech-14": [
    {
      tool: "Diagram Lab",
      title: [
        "Vẽ hai lượt trao đổi của ứng dụng nội bộ",
        "Diagram two exchanges for internal apps",
      ],
      setup: [
        "Mở phòng lưu đồ. Dùng tài khoản thử và hệ thống An Khang trong bài, không nhập thông tin đăng nhập thật.",
        "Open the flowchart lab and use only the fictional An Khang roles.",
      ],
      steps: [
        [
          "Vẽ nhân viên vào cổng kho qua nơi xác thực chung. Ghi kết quả nhận dạng.",
          "Draw the clerk signing in to inventory through a shared identity service. Label the identity result.",
        ],
        [
          "Vẽ thêm bước cổng kho kiểm quyền xem kho. Thêm nhánh thiếu vai trò.",
          "Add inventory authorization and a missing-role branch.",
        ],
        [
          "Vẽ riêng ứng dụng nhắc lịch xin quyền đọc giờ trống. Ghi kết quả khi khách từ chối.",
          "Draw a separate reminder app requesting availability access and the outcome when authorization is denied.",
        ],
      ],
      check: [
        "Người xem chỉ ra được bước nhận dạng, bước kiểm quyền kho và giới hạn quyền của ứng dụng nhắc.",
        "A reviewer can distinguish identity, inventory authorization and limited delegated access.",
      ],
      references: ["oauth-bcp", "oidc-core"],
      alternative: {
        route: "/diagram",
        label: ["Mở phòng lưu đồ", "Open flowchart lab"],
      },
    },
  ],
  "tech-15": [
    {
      tool: "Case study",
      title: [
        "Kiểm mã yêu cầu và mã sự kiện",
        "Check request and event references",
      ],
      setup: [
        "Dùng K-17 và EVT-17 trong W02.",
        "Use K-17 and EVT-17 from W02.",
      ],
      steps: [
        [
          "So gửi lại cùng dữ liệu với cùng mã nhưng đổi số tiền.",
          "Compare a matching retry with reusing the key for another amount.",
        ],
        [
          "Phát lại sự kiện xác nhận rồi đếm giữ, bút toán và thông báo.",
          "Replay the confirmation and count holds, postings and notifications.",
        ],
      ],
      check: [
        "Chỉ có một tác động nghiệp vụ cho yêu cầu hợp lệ.",
        "One business effect for the eligible request.",
      ],
      references: ["stripe-idempotent", "stripe-webhooks"],
      alternative: {
        route: "/cases?project=vi-hat-de&assignment=rules",
        label: ["Mở bài gửi lặp Hạt Dẻ", "Open the Hạt Dẻ replay assignment"],
      },
    },
    {
      tool: "Case study",
      title: [
        "Xử lý bản tin đến sai thứ tự",
        "Handle out-of-order supplier updates",
      ],
      setup: ["Dùng ba lượt nhận ở G02.", "Use the three receipts in G02."],
      steps: [
        [
          "Gắn mã dịch vụ, số bản và mã sự kiện, thử bản 42 đến sau bản 43.",
          "Identify service, revision and event, then replay 42 after 43.",
        ],
        [
          "Lặp EVT-43 rồi đối chiếu lịch, hồ sơ D21 và số thông báo.",
          "Replay EVT-43 and reconcile itinerary, D21 and notice count.",
        ],
      ],
      check: [
        "Một thay đổi nghiệp vụ và không quay về giờ cũ.",
        "One business change with no rollback to stale time.",
      ],
      references: ["github-webhooks", "rfc3339"],
      alternative: {
        route: "/cases?project=gio-khoi&assignment=rules",
        label: [
          "Mở bài xử lý bản tin Gió Khơi",
          "Open the Gió Khơi event assignment",
        ],
      },
    },
    {
      tool: "Document Lab",
      title: [
        "Rà webhook theo thứ tự tin đến",
        "Review webhook delivery order",
      ],
      setup: [
        "Mở mẫu RTM. Ghi các lượt tin giả cho B018.",
        "Open the RTM template and use fictional B018 events.",
      ],
      steps: [
        [
          "Viết ba dòng nhận E018-2, nhận lại E018-2 và nhận E018-1 muộn.",
          "Record E018-2, its repeated delivery and the late E018-1.",
        ],
        [
          "Điền trạng thái sau xử lý từng dòng và chỉ dấu đã nhận khác đã áp dụng.",
          "Record state after each delivery and distinguish receipt from application.",
        ],
        [
          "Thêm ca nguồn Đã hủy nhưng đích Chờ. Chỉ ra người đối soát và bước thử lại.",
          "Add source Canceled versus destination Pending. Assign reconciliation and replay ownership.",
        ],
      ],
      check: [
        "B018 giữ đúng trạng thái hủy và chỉ có một lần tác động.",
        "B018 remains canceled with one business effect.",
      ],
      references: ["github-webhooks"],
      alternative: {
        route: "/documents?template=rtm",
        label: ["Mở mẫu RTM", "Open RTM template"],
      },
    },
  ],
  "tech-16": [
    {
      tool: "Case study",
      title: [
        "Kiểm người lập, người duyệt và bản thực hiện",
        "Check maker, checker and executed revision",
      ],
      setup: [
        "Lấy EX-08/v1 và EX-08/v2 từ N02.",
        "Use EX-08/v1 and EX-08/v2 from N02.",
      ],
      steps: [
        [
          "Xác định ai lập, ai duyệt độc lập và đầu vào của quyết định.",
          "Identify the maker, independent approver and reviewed inputs.",
        ],
        [
          "Diễn tập tự duyệt và sửa bản sau duyệt; ghi dấu cho cả hai ca.",
          "Rehearse self-approval and editing after approval, recording both outcomes.",
        ],
      ],
      check: [
        "Không thực hiện bản chưa duyệt và giữ đủ dấu để kiểm tra.",
        "An unapproved revision cannot run and has reviewable evidence.",
      ],
      references: ["owasp-log", "owasp-authorization"],
      alternative: {
        route: "/cases?project=mach-nuoc&assignment=rules",
        label: [
          "Mở bài kiểm soát hai người Mạch Nước",
          "Open the Mạch Nước dual-control assignment",
        ],
      },
    },
    {
      tool: "Case study",
      title: [
        "Viết dấu vết cho quyết định duyệt thay",
        "Specify the delegated approval audit trail",
      ],
      setup: [
        "Dùng D-08 và hai đơn P-72, P-73. Giữ tất cả dữ liệu ở dạng giả.",
        "Use D-08 and requests P-72 and P-73. Keep all inputs synthetic.",
      ],
      steps: [
        [
          "Nêu dấu giờ, tác nhân thực tế, mã cho phép duyệt thay, đối tượng và kết quả.",
          "Record time, actual actor, delegation reference, target and outcome.",
        ],
        [
          "Viết ví dụ một lượt được phép và một lượt từ chối đúng giờ hết hạn. Bỏ nội dung riêng không cần để đối chiếu.",
          "Write one allowed action and one exact-expiry denial. Omit unrelated private details.",
        ],
      ],
      check: [
        "Người kiểm theo được ai làm gì trong phạm vi nào và vì sao có kết quả.",
        "A reviewer can trace actor, scope, action and rationale.",
      ],
      references: ["owasp-log", "owasp-authorization"],
      alternative: {
        route: "/cases?project=xuong-son-tra&assignment=rules",
        label: [
          "Mở bài quy tắc Xưởng Sơn Trà",
          "Open the Sơn Trà delegation rules",
        ],
      },
    },
    {
      tool: "Document Lab",
      title: [
        "Rà trường ghi nhật ký và quyền tải",
        "Review audit fields and export permissions",
      ],
      setup: [
        "Mở mẫu SRS để viết yêu cầu cho nhật ký hủy lịch của An Khang. Dùng mã giả A015 và B018.",
        "Open the SRS template for An Khang’s cancellation audit requirements. Use fictional identifiers A015 and B018.",
      ],
      steps: [
        [
          "Viết mẫu chỉ gồm thời điểm, mã hành động, người làm, kết quả và mã lịch. Ghi lý do chọn từng nhóm trường.",
          "Draft a log with time, action, actor, outcome and booking ID. Explain why each category is needed.",
        ],
        [
          "Đặt quyền đọc và tải riêng. Viết mẫu người có quyền đọc nhưng không được tải.",
          "Separate view and export permissions. Write a view-allowed but export-denied test.",
        ],
        [
          "Rà mẫu để bỏ mật khẩu, token và số điện thoại không cần. Ghi người quyết thời hạn lưu.",
          "Remove passwords, tokens and unnecessary phone data. Name the retention decision owner.",
        ],
      ],
      check: [
        "Quản lý tra được ca hủy nhưng yêu cầu ghi và tải không mở rộng ngoài mục đích.",
        "Management can trace cancellation while logging and export remain scoped to their purpose.",
      ],
      references: ["owasp-log"],
      alternative: {
        route: "/documents?template=srs",
        label: ["Mở mẫu SRS", "Open SRS template"],
      },
    },
  ],
  "ux-01": [
    {
      tool: "FigJam",
      title: [
        "Tách điều thấy, điều đoán và điều cần thử",
        "Separate observation, assumption and experiment",
      ],
      setup: [
        "Dùng bảng FigJam trống hoặc ba cột giấy. Dùng tình huống tiệm Gió Nhỏ.",
        "Use a blank FigJam board or three columns on paper. Use the Gió Nhỏ bakery case.",
      ],
      steps: [
        [
          "Thêm thẻ về việc đã thấy: khách có mã nhưng hỏi quầy nhận.",
          "Add an observation note: customers have pickup codes but ask which counter.",
        ],
        [
          "Thêm hai thẻ giả thuyết ở cột khác: thiếu tên quầy trong tin, hoặc biển quầy bị khuất.",
          "Add separate hypotheses: the message lacks a counter label or the sign is obscured.",
        ],
        [
          "Chọn thử một thay đổi. Ghi nhiệm vụ tự tìm quầy để nhận G04 và cách bạn đếm số lần người thử phải hỏi.",
          "Choose one change to test. Write the task of finding G04 unaided and how help requests will be counted.",
        ],
      ],
      check: [
        "Người đọc biết điều nào đã quan sát, điều nào còn đoán và mẫu thử cần kiểm gì.",
        "A reviewer can distinguish evidence, assumptions and the purpose of the prototype.",
      ],
      references: ["stanford-design-bootleg", "figjam-sticky"],
      alternative: {
        route: "/documents?template=brd",
        label: [
          "Ghi vấn đề và bằng chứng trong mẫu BRD",
          "Record the problem and evidence in the BRD template",
        ],
      },
    },
  ],
  "ux-02": [
    {
      tool: "Document Lab",
      title: [
        "Lập kế hoạch một lượt thử 15 phút",
        "Plan a 15-minute research session",
      ],
      setup: [
        "Mở mẫu kế hoạch nghiên cứu. Tập trên tình huống giả trước khi mời ai thử.",
        "Open the research plan template. Rehearse on the fictional scenario before recruiting anyone.",
      ],
      steps: [
        [
          "Ghi quyết định cần đưa ra và tiêu chí cho khách lần đầu tới tiệm.",
          "Write the decision and criteria for first-time customers.",
        ],
        [
          "Soạn lời giải thích dễ hiểu về nhiệm vụ, ghi chú, thời hạn lưu và quyền dừng. Giữ tên và mã đơn giả.",
          "Draft plain-language participant information on the task, notes, retention and withdrawal. Use fictional identifiers.",
        ],
        [
          "Ghi nhiệm vụ với mã G04. Thử đóng vai vừa quan sát vừa ghi một hành vi, một giả thuyết và việc kiểm lại.",
          "Write the G04 task. Role-play it and record one behavior, one hypothesis and one follow-up.",
        ],
      ],
      check: [
        "Bản nháp giúp người khác thực hiện được buổi thử mà không phải tự đoán cách xin đồng ý hoặc chỉ dẫn khách.",
        "Another facilitator can run the session from the draft without guessing how to obtain consent or cueing the answer.",
      ],
      references: ["govuk-research-round", "govuk-research-consent"],
      alternative: {
        route: "/documents?template=research-plan",
        label: [
          "Mở mẫu kế hoạch nghiên cứu",
          "Open the research plan template",
        ],
      },
    },
  ],
  "ux-03": [
    {
      tool: "FigJam",
      title: [
        "Xếp ghi chú theo lời nói, hành động và giả thuyết",
        "Sort statements, behaviors and hypotheses",
      ],
      setup: [
        "Dùng bảng FigJam trống hoặc giấy. Ghi mã P01, P02 và P03 để lần lại dữ liệu giả.",
        "Use a blank FigJam board or paper. Label fictional evidence P01, P02 and P03.",
      ],
      steps: [
        [
          "Đưa câu hỏi quầy của P01 vào phần Lời nói. Đưa việc vào hàng thanh toán vào phần Hành động.",
          "Put P01’s question under Says and joining checkout under Does.",
        ],
        [
          "Ghi điều chưa biết hoặc giả thuyết riêng cho Suy nghĩ và Cảm nhận; không điền thay người thử.",
          "Mark unknown or inferred details in Thinks and Feels without speaking for participants.",
        ],
        [
          "So thẻ P02 dùng cửa bên để rút hai nhóm nhu cầu và nêu ca cần kiểm tiếp.",
          "Contrast P02’s side-entrance behavior to identify two need patterns and a follow-up case.",
        ],
      ],
      check: [
        "Hai chân dung làm rõ hai nhu cầu dẫn đường, có bằng chứng và giới hạn.",
        "The two profiles explain different wayfinding needs with evidence and limitations.",
      ],
      references: ["nng-empathy-map", "figjam-sticky"],
      alternative: {
        route: "/documents?template=research-plan",
        label: [
          "Ghi bằng chứng vào mẫu nghiên cứu",
          "Record evidence in the research template",
        ],
      },
    },
  ],
  "ux-04": [
    {
      tool: "FigJam",
      title: [
        "Dựng hành trình một lượt nhận bánh",
        "Map a bakery pickup journey",
      ],
      setup: [
        "Dùng FigJam hoặc mẫu hành trình trong Phòng tài liệu. Chọn khách lần đầu nhận G04.",
        "Use FigJam or the Document Lab journey template, with a newcomer collecting G04.",
      ],
      steps: [
        [
          "Xếp các mốc nhận tin, tới cửa, tìm hàng, đưa mã và nhận bánh.",
          "Arrange message, arrival, queue, code and collection stages.",
        ],
        [
          "Thêm tin nhắn, biển và nhân viên ở mốc tương ứng. Ghim chỗ P01 đi nhầm hàng.",
          "Add message, sign and staff touchpoints. Mark where P01 chose the wrong queue.",
        ],
        [
          "Thêm biến thể quầy đóng. Ghi một người giữ đề xuất và chỉ số khách chọn đúng hàng lần đầu.",
          "Add a closed-counter branch. Record an opportunity owner and first-attempt queue accuracy.",
        ],
      ],
      check: [
        "Có ít nhất một chỗ khó ở ngoài web và cách kiểm đề xuất khi khách tới cửa.",
        "Shows friction outside the website and a way to test the entrance improvement.",
      ],
      references: ["govuk-experience-map", "figjam-sticky"],
      alternative: {
        route: "/documents?template=journey-map",
        label: ["Mở mẫu bản đồ hành trình", "Open the journey map template"],
      },
    },
  ],

  "ux-05": [
    {
      tool: "Diagram Lab",
      title: [
        "Vẽ đường tra đơn và nhánh quầy đóng",
        "Draw lookup and the closed-counter path",
      ],
      setup: [
        "Dùng phòng lưu đồ hoặc giấy. Bắt đầu bằng tin nhắn của khách nhận G04.",
        "Use the flowchart lab or paper. Start at the message for G04.",
      ],
      steps: [
        [
          "Vẽ bước nhập mã và một điểm rẽ cho Mã sai, Đang chờ, Đã sẵn sàng.",
          "Draw code entry and decision branches for Invalid, Pending and Ready.",
        ],
        [
          "Ở Đã sẵn sàng, thêm nhánh quầy thường đóng. Dẫn tới quầy thay thế nếu đã biết, hoặc trợ giúp nếu chưa biết.",
          "For Ready, add counter closure and route to the known alternate or help.",
        ],
        [
          "Cho một người đọc sơ đồ và tìm nơi nhận mà không nói tên mục trước. Ghi chỗ họ quay lại.",
          "Ask someone to find collection instructions without naming the menu item. Record backtracking.",
        ],
      ],
      check: [
        "Mỗi nhánh có phản hồi, bước tiếp theo và không dẫn khách tới một quầy chưa xác nhận.",
        "Every branch has feedback and a next action, without inventing a counter.",
      ],
      references: ["nng-ia"],
      alternative: {
        route: "/diagram",
        label: ["Mở phòng lưu đồ", "Open the flowchart lab"],
      },
    },
  ],
  "ux-06": [
    {
      tool: "Paper prototype",
      title: ["Thử wireframe bằng ba tờ giấy", "Test three paper wireframes"],
      setup: [
        "Chuẩn bị ba tờ giấy và hai mã giả G04, G40. Dùng mẫu kế hoạch nghiên cứu để ghi nhiệm vụ và cách quan sát.",
        "Use three sheets and fictional codes G04 and G40. Use the research plan template to record the task and observation method.",
      ],
      steps: [
        [
          "Vẽ tờ Tra đơn, tờ G40 bị lỗi với mã còn trong ô, và tờ G04 Sẵn sàng có quầy và lối vào.",
          "Draw Lookup, a G40 error state with the code retained, and Ready G04 with its counter and entrance.",
        ],
        [
          "Đóng vai người điều phối, đổi tờ theo thao tác của người thử. Giữ im lặng ở chỗ họ chọn đường đi.",
          "As facilitator, swap paper states based on actions without telling the participant where to go.",
        ],
        [
          "Ghi một chỗ do dự và sửa đúng một yếu tố. Dùng nhiệm vụ tương đương ở lượt thử tiếp.",
          "Record a hesitation, change one element and repeat with a comparable task.",
        ],
      ],
      check: [
        "Người thử tìm được lời báo, sửa mã và đọc được quầy. Nếu có trợ giúp thì ghi rõ.",
        "The participant can find the error, correct the code and locate the counter. Log any assistance.",
      ],
      references: ["govuk-prototyping"],
      alternative: {
        route: "/documents?template=research-plan",
        label: [
          "Ghi kịch bản vào mẫu nghiên cứu",
          "Record the script in the research template",
        ],
      },
    },
  ],
  "ux-07": [
    {
      tool: "Figma",
      title: [
        "Nối khung tra mã và chạy hai lượt thử",
        "Connect lookup frames and run two tests",
      ],
      setup: [
        "Dùng một tệp Figma Design bạn có quyền chỉnh sửa. Tạo hai khung nhập riêng cho G04 và G40 để chạy hai lượt giả lập.",
        "Use an editable Figma Design file. Create separate G04 and G40 entry frames for two scripted runs.",
      ],
      steps: [
        [
          "Tạo frame Sẵn sàng có Quầy 2 và frame Không tìm thấy có G40 còn trong ô. Các đích là frame cấp cao nhất.",
          "Create top-level Ready and Not found frames. Show Counter 2 on Ready and retain G40 on Not found.",
        ],
        [
          "Trong tab Prototype, nối nút Tra đơn ở từng frame nhập tới đích tương ứng. Nối Sửa mã từ lỗi về frame nhập. Chọn tác nhân On click và hành động Navigate to.",
          "In the Prototype tab, connect each Check order button to its matching state. Link Correct code back to entry. Use On click and Navigate to.",
        ],
        [
          "Mở chế độ xem thử từ từng điểm đầu và chạy cả hai lượt. Ghi kết quả thấy được cùng một ca cần kiểm trên bản tích hợp.",
          "Preview from each start and run both paths. Record observed behavior and one check that requires an integrated build.",
        ],
      ],
      check: [
        "Lượt G40 quay về sửa được, lượt G04 đến đúng quầy. Kết quả này là bằng chứng thử mẫu.",
        "G40 returns to correction and G04 shows the correct counter. The findings describe prototype behavior.",
      ],
      references: ["figma-frames", "figma-connect"],
      alternative: {
        route: "/diagram",
        label: [
          "Vẽ luồng thay thế trong phòng lưu đồ",
          "Map the same paths in the flowchart lab",
        ],
      },
    },
  ],
  "ux-08": [
    {
      tool: "Browser",
      title: [
        "Kiểm thao tác bàn phím và ghi bằng chứng",
        "Check keyboard interaction and record evidence",
      ],
      setup: [
        "Mở mẫu nghiệm thu trên website bằng bàn phím. Đây là phép kiểm nhỏ để tập cách ghi bằng chứng.",
        "Open the acceptance template on this website and use the keyboard. This is a focused evidence exercise.",
      ],
      steps: [
        [
          "Không dùng chuột. Tab từ đầu trang qua điều hướng, nút đổi ngôn ngữ và các điều khiển của mẫu. Đánh dấu vị trí có dấu tập trung rõ.",
          "Put the mouse aside. Tab from the page start through navigation, language switch and template controls. Record visible focus.",
        ],
        [
          "Chọn một thao tác có thể hoàn thành bằng Enter hoặc Space. Dùng Shift+Tab để kiểm đường quay lại. Ghi nơi nào phải đoán hoặc không thoát được.",
          "Choose a task, activate it with Enter or Space, and check the reverse path with Shift+Tab. Record confusing or trapped focus.",
        ],
        [
          "Viết điều kiện trước, thao tác, kết quả thấy và mức ảnh hưởng. Ghi riêng bất kỳ kiểm thử nào chưa làm, như trình đọc màn hình.",
          "Record setup, action, observed result and impact. State untested areas separately, such as screen reader behavior.",
        ],
      ],
      check: [
        "Có hành động tái hiện được và bằng chứng về đúng điều khiển. Kết luận chỉ áp dụng cho luồng đã thử.",
        "The issue or success can be reproduced at a specific control. Conclusions apply to the tested path.",
      ],
      references: ["wcag-overview"],
      alternative: {
        route: "/documents?template=acceptance",
        label: ["Mở mẫu tiêu chí nghiệm thu", "Open the acceptance template"],
      },
    },
  ],
  "ux-09": [
    {
      tool: "Case study",
      title: [
        "Đo việc khách hỏi lại vị trí kiện",
        "Measure parcel location follow-ups",
      ],
      setup: [
        "Đọc mục tiêu L00 và mẫu 60 đơn ở L04.",
        "Read L00 goals and the 60-order sample in L04.",
      ],
      steps: [
        [
          "Ghi cách đếm một lần cho mỗi đơn giao tách có ít nhất một lần hỏi vị trí kiện.",
          "Count once per split order with at least one parcel-location follow-up.",
        ],
        [
          "Tính 12/60, so với đích 6/60 và ghi điều kiện so sánh hai giai đoạn.",
          "Calculate 12/60, compare with the 6/60 target and record comparability conditions.",
        ],
      ],
      check: [
        "Có tử số, mẫu số, phạm vi và lý do không gộp dữ liệu đơn một kiện chưa đủ.",
        "Includes numerator, denominator, scope and reason to exclude incomplete single-parcel data.",
      ],
      references: ["ba-document-analysis"],
      alternative: {
        route: "/cases?project=lua-he&assignment=discovery",
        label: [
          "Mở bài phân tích chỉ số Lụa Hè",
          "Open the Lụa Hè metrics assignment",
        ],
      },
    },
    {
      tool: "Document Lab",
      title: [
        "Soạn phạm vi thử nhỏ và hai chỉ số",
        "Draft a small pilot and two measures",
      ],
      setup: [
        "Mở mẫu PRD. Dùng tình huống Gió Nhỏ, một tiệm và hai cuối tuần.",
        "Open the PRD template. Use the Gió Nhỏ one-shop, two-weekend pilot.",
      ],
      steps: [
        [
          "Viết giả thuyết về việc khách mới tự tìm đúng hàng. Đặt tin báo, tên quầy và đường dự phòng trong phạm vi.",
          "Write the unaided-queue hypothesis. Include notification, counter and fallback.",
        ],
        [
          "Ghi mốc 18/30 và đích 24/30 với cùng mẫu đếm. Ghi riêng giới hạn giao nhầm.",
          "Record the 18/30 baseline and 24/30 target using the same denominator rules. Add the handover guardrail.",
        ],
        [
          "Giả lập 25/30 đi đúng nhưng giao nhầm tăng. Ghi quyết định và người duyệt.",
          "Simulate 25/30 success with increased wrong handovers. Record the decision and its owner.",
        ],
      ],
      check: [
        "Bản nháp dùng cả kết quả chính và giới hạn để quyết định phạm vi tiếp.",
        "The draft uses both the primary outcome and guardrail to decide scope.",
      ],
      references: ["agile-alliance-mvp"],
      alternative: {
        route: "/documents?template=prd",
        label: ["Mở mẫu PRD", "Open the PRD template"],
      },
    },
  ],
  "ux-10": [
    {
      tool: "Document Lab",
      title: [
        "Ghi quyết định giữ phạm vi và lượt thử tiếp",
        "Document a scope hold and follow-up experiment",
      ],
      setup: [
        "Mở mẫu phiếu thay đổi. Dùng kết quả 25/30 đi đúng hàng và 2/30 giao nhầm.",
        "Open the change template. Use 25/30 correct queues and 2/30 wrong handovers.",
      ],
      steps: [
        [
          "Ghi hai số quan sát cùng điều chưa biết về bước kiểm mã túi.",
          "Record both observations and the uncertainty about bag verification.",
        ],
        [
          "So giữ một tiệm, tạm dừng hoặc thử biện pháp đối chiếu mã. Chọn một lượt thử với dữ liệu giả.",
          "Compare holding one site, pausing or testing a code check. Define one follow-up with fictional data.",
        ],
        [
          "Ghi người quyết, thời điểm xem lại, giới hạn giao nhầm và ảnh hưởng tới tiêu chí nghiệm thu.",
          "Record owner, review date, handover guardrail and its impact on acceptance criteria.",
        ],
      ],
      check: [
        "Người đọc thấy rõ vì sao chưa mở rộng và dữ liệu nào có thể làm đổi quyết định.",
        "A reviewer can see why expansion is on hold and what evidence could change it.",
      ],
      references: ["govuk-discovery"],
      alternative: {
        route: "/documents?template=change",
        label: ["Mở mẫu phiếu thay đổi", "Open the change request template"],
      },
    },
  ],
  "test-01": [
    {
      tool: "Document Lab",
      title: [
        "Nối quy tắc giao bánh với ba điều cần kiểm",
        "Trace a collection rule to three test conditions",
      ],
      setup: [
        "Mở mẫu RTM. Dùng quy tắc giả GN-R1 của tiệm Gió Nhỏ.",
        "Open the RTM template. Use the fictional Gió Nhỏ rule GN-R1.",
      ],
      steps: [
        [
          "Ghi nguồn GN-R1 và hai điều kiện phải cùng đúng trước khi giao: Sẵn sàng và khớp mã.",
          "Record GN-R1 and both conditions that must hold before handover: Ready and matching code.",
        ],
        [
          "Thêm ba dòng cho giao đúng, đang chờ và mã lệch. Ghi tình trạng đơn sau mỗi thao tác.",
          "Add rows for a valid handover, a pending order and a mismatched code. State the final order status.",
        ],
        [
          "Giả lập bản 0.4 giao nhầm đơn Chờ. Ghi kết quả thực, người xác nhận quy tắc và ai kiểm lại bản sửa.",
          "Simulate build 0.4 handing over a pending order. Record actual results, the rule owner and who will retest.",
        ],
      ],
      check: [
        "Ba dòng lần được về GN-R1, có kết quả kiểm riêng và không đánh dấu đạt cho ca chưa chạy.",
        "All three rows trace to GN-R1, retain distinct outcomes and never mark unexecuted checks as passed.",
      ],
      references: ["istqb-test-traceability"],
      alternative: {
        route: "/documents?template=rtm",
        label: ["Mở mẫu RTM", "Open the RTM template"],
      },
    },
  ],
  "test-02": [
    {
      tool: "Document Lab",
      title: [
        "Viết lại một ca kiểm bị ghi quá chung",
        "Turn a vague note into an executable test case",
      ],
      setup: [
        "Mở mẫu ca kiểm. Chọn GN-T02 và dùng hai đơn giả G04, G07.",
        "Open the test case template. Use GN-T02 and fictional orders G04 and G07.",
      ],
      steps: [
        [
          "Ghi vai trò quầy, phiên bản thử và hai đơn Sẵn sàng trước khi giao.",
          "Record the counter role, test build and both orders Ready before execution.",
        ],
        [
          "Viết thao tác mở G04, nhập G07 và thử giao. Nêu cả lời báo và hai trạng thái muốn kiểm.",
          "Write the steps to open G04, enter G07 and attempt handover. Include feedback and both expected states.",
        ],
        [
          "So mẫu thực tế báo lỗi nhưng G07 đổi sang Đã nhận. Ghi kết quả, bằng chứng và cách trả dữ liệu về ban đầu.",
          "Compare a simulated warning with G07 changing to Collected. Record result, evidence and fixture reset.",
        ],
      ],
      check: [
        "Ai đọc cũng tái hiện được sai lệch và thấy lý do đánh dấu Không đạt.",
        "A second tester can reproduce the discrepancy and see why the case failed.",
      ],
      references: ["istqb", "istqb-test-traceability"],
      alternative: {
        route: "/documents?template=test-case",
        label: ["Mở mẫu ca kiểm", "Open the test case template"],
      },
    },
  ],
  "test-03": [
    {
      tool: "Diagram Lab",
      title: [
        "Vẽ đường kiểm lại khi mất tín hiệu",
        "Map the recovery path after a timeout",
      ],
      setup: [
        "Mở sơ đồ luồng. Bắt đầu ở nút Gửi xác nhận giao đơn.",
        "Open the flowchart editor. Start from Submit collection confirmation.",
      ],
      steps: [
        [
          "Vẽ hai nhánh: thấy xác nhận và chưa thấy xác nhận. Đặt bước tra cứu sau nhánh chưa thấy.",
          "Draw two branches: confirmation visible and confirmation absent. Add a lookup after the second branch.",
        ],
        [
          "Từ kết quả tra cứu, tách Đã nhận, Sẵn sàng và Chưa biết. Ghi cách xử lý ở từng đầu ra.",
          "Separate lookup outcomes into Collected, Ready and Unknown. Label the response for each.",
        ],
        [
          "Đi thử đường hệ thống đã lưu nhưng quầy chưa nhận được lời báo. Đánh dấu bước cho quầy biết đơn đã giao.",
          "Walk through a saved handover with a lost response. Mark where staff learn that collection has already happened.",
        ],
      ],
      check: [
        "Đường Đã nhận dừng ở bản ghi cũ. Đường Chưa biết có bước tạm giữ để tra lại.",
        "Collected ends at the existing record. Unknown pauses for another lookup.",
      ],
      references: ["istqb"],
      alternative: {
        route: "/diagram",
        label: ["Mở Phòng sơ đồ", "Open Diagram Lab"],
      },
    },
  ],
  "test-04": [
    {
      tool: "Case study",
      title: [
        "Thử sát hạn hủy và giữ muộn",
        "Test cancellation and late-arrival boundaries",
      ],
      setup: [
        "Dùng H03 và H04, đặt lại dữ liệu cho mỗi lượt. Mọi giờ theo giờ Việt Nam.",
        "Use H03 and H04 and reset data between runs. All timestamps use Vietnam time.",
      ],
      steps: [
        [
          "So 17:59:59, 18:00:00 và 18:00:01 ngày trước khi nhận. Ghi nhánh xử lý và căn cứ thời gian.",
          "Compare 17:59:59, 18:00:00 and 18:00:01 on the day before arrival. Record the branch and time evidence.",
        ],
        [
          "Với H51, kiểm 22:00 còn giữ và 23:30 vẫn có trạng thái đã nhận sau khi khách tới lúc 23:00.",
          "Verify H51 remains allocated at 22:00 and stays checked in at 23:30 after arrival at 23:00.",
        ],
      ],
      check: [
        "Kết quả đúng biên và có bằng chứng rằng phòng đã nhận không bị nhả.",
        "Outcomes match the boundaries and show checked-in inventory was retained.",
      ],
      references: ["ba-rules", "istqb-acceptance-testing"],
      alternative: {
        route: "/cases?project=may-doc&assignment=rules",
        label: ["Mở bài quy tắc Mây Dốc", "Open the Mây Dốc rules assignment"],
      },
    },
    {
      tool: "API Lab",
      title: [
        "Gửi bốn số lượng sát giới hạn",
        "Send four quantities at the boundaries",
      ],
      setup: [
        "Mở API Lab. Chọn POST /orders, mã món tea-01 và mẫu xác thực của phòng lab.",
        "Open API Lab. Choose POST /orders, item tea-01 and the lab's example authorization.",
      ],
      steps: [
        [
          "Xem danh sách đơn trước khi thử. Chuẩn bị bốn lượt gửi cùng dữ liệu, chỉ đổi quantity thành 0, 1, 10 và 11.",
          "Read the starting order list. Prepare four submissions with identical data except for quantity: 0, 1, 10 and 11.",
        ],
        [
          "Ghi mã phản hồi và lời báo ngay sau mỗi lượt. Đối chiếu 422, 201, 201 và 422.",
          "Record the response status and message after each submission. Compare with 422, 201, 201 and 422.",
        ],
        [
          "Mở lại danh sách đơn. Dùng mã đơn phản hồi để tìm hai bản ghi mới và kiểm số lượng đã lưu.",
          "Read the list again. Locate both new orders by their response IDs and verify stored quantities.",
        ],
      ],
      check: [
        "Có đúng hai đơn mới với số lượng 1 và 10. Hai lượt bị từ chối giữ nguyên danh sách.",
        "Exactly two orders were added with quantities 1 and 10. Neither rejected submission added an order.",
      ],
      references: ["istqb-ep-bva"],
      alternative: { route: "/api", label: ["Mở Phòng API", "Open API Lab"] },
    },
  ],
  "test-05": [
    {
      tool: "Document Lab",
      title: [
        "Lưu bằng chứng cho bốn tổ hợp giao bánh",
        "Record evidence for four handover combinations",
      ],
      setup: [
        "Mở mẫu bảng quyết định. Dùng hai điều kiện của Gió Nhỏ: đơn Sẵn sàng và mã túi khớp.",
        "Open the decision table. Use Gió Nhỏ's conditions: order Ready and bag code matches.",
      ],
      steps: [
        [
          "Viết đủ bốn tổ hợp và kết quả muốn thấy, gồm lời báo và trạng thái đơn sau thao tác.",
          "List all four combinations and expected outcomes, including the message and order status.",
        ],
        [
          "Ghi đã chạy cả bốn ca. Ở ca đơn chưa sẵn sàng và mã lệch, giả lập hệ thống chặn giao nhưng hiện lời báo sai thứ tự đã chốt.",
          "Record execution of all four cases. When the order is pending and the code mismatches, simulate blocked handover with the wrong agreed message precedence.",
        ],
        [
          "Ghi riêng số tổ hợp đã chạy và số ca đạt. Lưu lời báo thực tế cạnh lời báo đã thống nhất.",
          "Report combinations exercised and cases passed separately. Record the actual message beside the agreed message.",
        ],
      ],
      check: [
        "Bảng giữ 4/4 tổ hợp đã chạy và 3/4 ca đạt. Người đọc thấy chính xác lời báo nào cần sửa.",
        "The table shows 4/4 combinations exercised and 3/4 cases passing. A reviewer can identify the exact message to fix.",
      ],
      references: ["istqb-decision-table"],
      alternative: {
        route: "/documents?template=decision-table",
        label: ["Mở mẫu bảng quyết định", "Open the decision-table template"],
      },
    },
  ],
  "test-06": [
    {
      tool: "Document Lab",
      title: [
        "Ghi phiếu lỗi D17 từ một lần thử",
        "Turn a failing run into defect D17",
      ],
      setup: [
        "Mở mẫu phiếu lỗi và dùng dữ liệu giả G11, G12 trên bản SIT 0.5.",
        "Open the defect report template and use fictional G11 and G12 on SIT 0.5.",
      ],
      steps: [
        [
          "Tạo tiêu đề nói rõ hiện tượng. Ghi R2, T2 và mã giả cho lần chạy để tìm bằng chứng.",
          "Name the observed failure. Record R2, T2 and a fictional run ID that points to evidence.",
        ],
        [
          "Viết từng thao tác và trạng thái mong đợi của cả hai đơn. Ghi G11 thực tế bị chuyển sang Đã nhận.",
          "Write repeatable steps and expected status for both orders. Record that G11 actually became Collected.",
        ],
        [
          "Ghi tác động ở quầy và người xem xét. Thêm lần kiểm T2 trên bản sửa, giữ nguyên kết quả SIT 0.5.",
          "Document counter impact and the reviewer. Add a T2 retest for the fixed build and retain the SIT 0.5 result.",
        ],
      ],
      check: [
        "Phiếu dẫn được tới yêu cầu, ca kiểm, lần chạy và ảnh bằng chứng giả. Kết quả bản cũ còn tra được.",
        "The report traces to requirement, case, execution and mock evidence. The old result remains traceable.",
      ],
      references: ["istqb-defect-management"],
      alternative: {
        route: "/documents?template=defect-report",
        label: ["Mở mẫu phiếu lỗi", "Open the defect report template"],
      },
    },
  ],
  "test-07": [
    {
      tool: "Jira",
      title: [
        "Tổ chức một lượt rà lỗi với hai mức ưu tiên",
        "Run a triage exercise with two fix priorities",
      ],
      setup: [
        "Dùng dự án Jira thử có quyền tạo và sửa việc, hoặc mở mẫu phiếu ghi lỗi bên dưới. Chỉ dùng mã giả D17 và D24.",
        "Use a Jira practice project with create/edit permission, or the defect report template below. Use fictional D17 and D24 only.",
      ],
      steps: [
        [
          "Tạo hai phiếu lỗi. Trong mô tả, ghi hậu quả nếu lỗi xảy ra, chức năng đang bật hay tắt và lần chạy làm căn cứ.",
          "Create two bug records. In each description, record the impact, whether the flow is enabled and the supporting run.",
        ],
        [
          "Dùng trường Priority để đặt thứ tự: D17 trước buổi thử, D24 sau nếu đã kiểm giao thay tắt. Ghi riêng tác động trong mô tả hoặc trường Severity nếu dự án có sẵn.",
          "Use Priority to set urgency: D17 before the trial; D24 can wait if proxy pickup is verifiably disabled. Keep impact in the description or the existing Severity field.",
        ],
        [
          "Giả lập quầy thứ hai vẫn vào được chức năng giao thay. Chỉnh Priority của D24 và thêm ghi chú về bằng chứng mới, người kiểm và mốc rà lại.",
          "Simulate another counter still reaching proxy pickup. Change D24's Priority and log the new evidence, verifier and review trigger.",
        ],
      ],
      check: [
        "Hai phiếu giữ độ nghiêm trọng theo tác động và có lý do rõ ràng cho thời điểm xử lý. D24 có lịch sử đổi ưu tiên.",
        "Each record preserves impact separately from timing. D24 explains the priority change.",
      ],
      references: ["jira-update-details", "istqb-defect-management"],
      alternative: {
        route: "/documents?template=defect-report",
        label: ["Mở mẫu phiếu ghi lỗi", "Open the defect report template"],
      },
    },
  ],
  "test-08": [
    {
      tool: "Case study",
      title: [
        "Viết ca nghiệm thu trả lặp và sai trạng thái",
        "Test return replay and incorrect status",
      ],
      setup: [
        "Dùng hồ sơ N01–N04 của Mạch Nước, ghi kết quả vào sổ giả lập.",
        "Use the N01–N04 Mạch Nước fixtures and a synthetic ledger.",
      ],
      steps: [
        [
          "Thử ACK thiếu ST, tra hết giờ, từ chối trước quyết toán và một ca trả.",
          "Test ACK without ST, lookup timeout, pre-settlement rejection and one return.",
        ],
        [
          "Phát lại RT-42 rồi kiểm báo cáo mạng, khoản ghi có và nhật ký.",
          "Replay RT-42 and verify the network, posting and audit evidence.",
        ],
      ],
      check: [
        "Chỉ có một khoản trả và từng lớp trạng thái theo đúng nguồn.",
        "Only one return exists, and each state follows the proper source.",
      ],
      references: ["istqb-acceptance-testing", "istqb-test-traceability"],
      alternative: {
        route: "/cases?project=mach-nuoc&assignment=delivery",
        label: [
          "Mở bài nghiệm thu Mạch Nước",
          "Open the Mạch Nước acceptance assignment",
        ],
      },
    },
    {
      tool: "Case study",
      title: [
        "Kiểm tệp trả tiền bị lệch hoặc gửi lại",
        "Test mismatched or replayed reversal evidence",
      ],
      setup: ["Đọc W03 và CR-35.", "Review W03 and CR-35."],
      steps: [
        [
          "Giữ số tiền ban đầu khi tệp lệch, rồi thử tệp đã xác nhận và phê duyệt.",
          "Preserve balances on mismatch, then test a verified and approved file.",
        ],
        [
          "Phát lại tệp đúng lần nữa và kiểm liên kết bút toán bù với giao dịch gốc.",
          "Replay the corrected file and verify the compensating entry links to the original.",
        ],
      ],
      check: [
        "Có bằng chứng tiền không tăng thêm khi nhận lặp.",
        "Evidence shows no extra credit on replay.",
      ],
      references: ["istqb-acceptance-testing", "istqb-test-traceability"],
      alternative: {
        route: "/cases?project=vi-hat-de&assignment=delivery",
        label: [
          "Mở bài nghiệm thu Hạt Dẻ",
          "Open the Hạt Dẻ acceptance assignment",
        ],
      },
    },
    {
      tool: "Case study",
      title: ["Chạy ca giữ chỗ hết hạn", "Test an expired supplier hold"],
      setup: ["Lấy S77 và N-21 từ G03–G04.", "Use S77 and N-21 in G03–G04."],
      steps: [
        [
          "Thử đồng ý 14:59:59 và 15:00:00, ghi kết quả theo từng khâu.",
          "Try consent at 14:59:59 and 15:00:00 and record each outcome.",
        ],
        [
          "Xác minh nhà xe, trạng thái gửi và việc báo khách sạn khi còn chờ.",
          "Verify supplier confirmation, notification state and the pending hotel update.",
        ],
      ],
      check: [
        "Có căn cứ hứa chỗ, hoặc có đầu mối xử lý thay vì hứa sai.",
        "Provides a reservation basis or an accountable unresolved outcome.",
      ],
      references: ["istqb-acceptance-testing", "ba-assess-change"],
      alternative: {
        route: "/cases?project=gio-khoi&assignment=delivery",
        label: [
          "Mở bài nghiệm thu Gió Khơi",
          "Open the Gió Khơi acceptance assignment",
        ],
      },
    },
    {
      tool: "Case study",
      title: [
        "Diễn tập nghiệm thu việc hoàn tiền",
        "Rehearse refund acceptance testing",
      ],
      setup: [
        "Đọc RT-09 và hai lệnh hoàn trong L03. Dùng dữ liệu giả.",
        "Read RT-09 and both instructions in L03. Use synthetic data.",
      ],
      steps: [
        [
          "Viết ca lặp xác nhận kho và ca mất phản hồi sau khi lệnh đầu đã được ghi.",
          "Write repeated warehouse receipt and lost-reply cases after the first instruction was recorded.",
        ],
        [
          "Ghi mã lệnh, số lần phát, trạng thái trả về cho khách và người đối soát.",
          "Record instruction reference, count, customer-facing state and reconciliation owner.",
        ],
      ],
      check: [
        "Cả hai ca có kết quả mong đợi cho sổ tiền và lời nhắn khách.",
        "Both cases specify ledger and customer message outcomes.",
      ],
      references: ["istqb-acceptance-testing", "istqb-test-traceability"],
      alternative: {
        route: "/cases?project=lua-he&assignment=delivery",
        label: [
          "Mở bài nghiệm thu Lụa Hè",
          "Open the Lụa Hè acceptance assignment",
        ],
      },
    },
    {
      tool: "Document Lab",
      title: [
        "Soạn kế hoạch UAT và báo cáo ca bị chặn",
        "Draft a UAT plan and report a blocked scenario",
      ],
      setup: [
        "Mở mẫu kế hoạch UAT. Dùng bản thử 0.8, hai quầy và mã giả U1–U3.",
        "Open the UAT plan. Use build 0.8, two counters and fictional U1–U3.",
      ],
      steps: [
        [
          "Ghi phạm vi giao thường, người chạy từng ca và mã tiêu chí. Nêu rõ giao thay đang để ngoài phạm vi.",
          "Scope standard pickup, assign a tester to each case and cite criteria IDs. Record proxy pickup as out of scope.",
        ],
        [
          "Ghi điều kiện bắt đầu cho thiết bị, quyền, bản thử và dữ liệu. Thêm điều kiện đủ bằng chứng trên cùng phiên bản.",
          "Define entry conditions for counters, access, build and fixtures. Define the evidence required on the same build.",
        ],
        [
          "Giả lập U1 và U2 đạt, U3 bị chặn vì thiếu quyền. Viết một dòng báo cáo có người xử lý, lịch thử lại và trạng thái nghiệm thu.",
          "Simulate U1 and U2 passing and U3 blocked by access. Report the access owner, retry and acceptance status.",
        ],
      ],
      check: [
        "Báo cáo vẫn tính U3 trong phạm vi, ghi rõ còn thiếu bằng chứng và chỉ tên người nhận báo cáo.",
        "The report retains U3 in scope, exposes the evidence gap and names the decision recipient.",
      ],
      references: ["istqb-acceptance-testing"],
      alternative: {
        route: "/documents?template=uat",
        label: ["Mở mẫu kế hoạch UAT", "Open the UAT plan template"],
      },
    },
  ],
  "test-09": [
    {
      tool: "Document Lab",
      title: [
        "Diễn tập quyết định mở và dừng quầy",
        "Rehearse a counter go-live and pause decision",
      ],
      setup: [
        "Mở phiếu phát hành với bản giả 0.9, hai quầy và các đơn G25, G27, G31.",
        "Open the release record for fictional build 0.9, two counters and orders G25, G27 and G31.",
      ],
      steps: [
        [
          "Ghi nghiệm thu giao thường tại quầy 1. Tách quyết định mở có giờ, đầu mối và phép kiểm ngắn.",
          "Record acceptance for standard pickup at counter 1. Add the launch time, support owner and smoke checks separately.",
        ],
        [
          "Giả lập G27 có hai bản ghi. Viết tín hiệu dừng, người nhận và dữ liệu giữ lại.",
          "Simulate two records for G27. Record the stop signal, escalation owner and evidence to retain.",
        ],
        [
          "Ghi cách xử lý riêng G25 đã giao, G27 đang làm rõ và G31 còn chờ. Đặt điều kiện mở lại.",
          "Document separate treatment for completed G25, disputed G27 and pending G31. State the reopening checks.",
        ],
      ],
      check: [
        "Người ở ca sau biết quầy nào được mở, đơn nào cần đối soát và ai có quyền quyết.",
        "The next shift knows the approved counter, orders needing reconciliation and decision authority.",
      ],
      references: ["azure-safe-deployments", "istqb-acceptance-testing"],
      alternative: {
        route: "/documents?template=release-decision",
        label: [
          "Mở phiếu quyết định phát hành",
          "Open the release decision template",
        ],
      },
    },
  ],
  "test-10": [
    {
      tool: "Document Lab",
      title: [
        "Ghi kết quả hai ca và điều kiện mở rộng",
        "Record two shifts and the expansion criteria",
      ],
      setup: [
        "Mở mẫu đánh giá sau phát hành. Dùng 24/30, 65/90 và ba dấu giờ thiếu.",
        "Open the post-release review. Use 24/30, 65/90 and three missing timestamps.",
      ],
      steps: [
        [
          "Gộp tỷ lệ theo đơn và ghi mức đã xác minh, mức tối đa và mốc trước khi mở.",
          "Pool by order and record the verified rate, maximum possible rate and baseline.",
        ],
        [
          "Đối chiếu hai cảnh báo cùng mã G41 với sổ ca. Ghi mức độ chắc chắn về giới hạn giao nhầm.",
          "Reconcile both G41 alerts against the shift ledger. State the evidence for the wrong-handover guardrail.",
        ],
        [
          "Viết quyết định giữ quầy, người duyệt và số liệu cần thu ở hai ca tiếp.",
          "Record the hold decision, approver and evidence to capture in the next two shifts.",
        ],
      ],
      check: [
        "Báo cáo giữ mẫu số 120, nêu ba lượt chưa rõ và đưa mục tiêu 75% vào điều kiện xem lại.",
        "The report retains the denominator of 120, identifies three unknowns and includes the 75% goal as a review criterion.",
      ],
      references: ["govuk-service-success"],
      alternative: {
        route: "/documents?template=post-release-review",
        label: [
          "Mở mẫu đánh giá sau phát hành",
          "Open the post-release review template",
        ],
      },
    },
  ],
  "project-01": [
    {
      tool: "Confluence",
      title: [
        "Soạn trang khởi động Mộc Miên",
        "Draft the Mộc Miên kickoff page",
      ],
      setup: [
        "Dùng trang Confluence nháp có quyền sửa hoặc mẫu trong Phòng tài liệu. Nhập MM-CH-01 và dữ liệu giả.",
        "Use an editable Confluence draft or the Document Lab template. Use MM-CH-01 and fictional data.",
      ],
      steps: [
        [
          "Ghi lời yêu cầu của Phương, phần cần kiểm và hai kênh sẽ quan sát.",
          "Record Phuong’s request, uncertainties and the two channels to observe.",
        ],
        [
          "Ghi Phương duyệt, Mai và Trâm cung cấp bằng chứng, BA gửi kết quả 6/3. Đánh dấu app là phương án.",
          "Name Phuong as approver, Mai and Tram as contributors and the BA as owner of findings due 6 March. Mark the app as a candidate.",
        ],
        [
          "Thêm MM-D01 chỉ duyệt khảo sát. Tạo một câu hỏi chưa chốt về cơ sở thứ hai và đặt người theo dõi.",
          "Add MM-D01 authorizing discovery only. Create an open question about the second site and assign follow-up.",
        ],
      ],
      check: [
        "Có hai trạng thái riêng cho phần đã duyệt và phần cần quyết. Người đọc thấy ngày gửi kết quả.",
        "Approved work and pending decisions remain distinct, and the findings due date is visible.",
      ],
      references: ["atlassian-project-charter", "confluence-project-kickoff"],
      alternative: {
        route: "/documents?template=project-charter",
        label: ["Mở mẫu khởi động dự án", "Open the charter template"],
      },
    },
  ],
  "project-02": [
    {
      tool: "Diagram Lab",
      title: ["Vẽ đường đi của lịch MM-12", "Map the path for booking MM-12"],
      setup: [
        "Mở chế độ lưu đồ. Dùng ba mốc MM-12 trong ví dụ.",
        "Open flowchart mode. Use MM-12’s three recorded milestones.",
      ],
      steps: [
        [
          "Thêm Nhận điện thoại 17:10, Ghi tạm giấy 17:11 và Vào lịch chung 17:25.",
          "Add Phone received 17:10, Paper note 17:11 and Shared calendar entry 17:25.",
        ],
        [
          "Thêm bước kiểm tra khách đã nhận giờ chốt chưa. Đánh dấu phát hiện này chưa có bằng chứng.",
          "Add a check for whether a firm time reached the customer. Mark that evidence as unresolved.",
        ],
        [
          "Gắn hai nhánh lúc bận và lúc có thể nhập ngay. Chỉ dùng MM-12 để minh họa nhánh ghi giấy.",
          "Show both the busy path and direct-entry path. Use MM-12 as evidence only for the paper branch.",
        ],
      ],
      check: [
        "Sơ đồ có thể lần từ điện thoại sang giấy, lịch chung và câu hỏi chưa chốt, đủ để Mai rà lại.",
        "Mai can trace the phone, paper and calendar steps to the outstanding confirmation question.",
      ],
      references: ["ba-current-state", "ba-elicitation"],
      alternative: {
        route: "/diagram",
        label: ["Vẽ luồng đặt lịch hiện tại", "Map the current booking flow"],
      },
    },
  ],
  "project-03": [
    {
      tool: "Virtual BA Company",
      title: ["Phỏng vấn để làm rõ ca MM-31", "Interview the team about MM-31"],
      setup: [
        "Mở tình huống Mộc Miên. Dùng sổ tay ghi một nhu cầu và một việc cần chốt.",
        "Open the Mộc Miên scenario. Record one need and one pending decision in your notebook.",
      ],
      steps: [
        [
          "Thử đề xuất xác nhận ngay và đọc hậu quả khi chưa có thợ phù hợp. Bắt đầu lại.",
          "Try proposing immediate confirmation and read what happens when skilled capacity is unknown. Restart.",
        ],
        [
          "Hỏi Hà về lời nhắn khó hiểu. Đi qua nhánh Mai để thấy chỗ bàn giao và hỏi Trâm về điều kiện chốt.",
          "Ask Ha about the ambiguous message. Follow Mai’s handoff branch and ask Tram what a firm booking requires.",
        ],
        [
          "Ghi MM-Q03 cho Phương: chốt thời hạn giữ chỗ và người trả chỗ. Tách đề xuất khỏi điều khách đã xác nhận.",
          "Record MM-Q03 for Phuong: decide the hold expiry and release owner. Separate the proposal from the confirmed customer need.",
        ],
      ],
      check: [
        "Ghi được nhu cầu của Hà, trách nhiệm bàn giao và điều kiện có thợ trước khi hứa giờ.",
        "Capture Ha’s need, handoff ownership and verified technician capacity before committing a time.",
      ],
      references: ["ba-elicitation"],
      alternative: {
        route: "/company?scenario=moc-mien",
        label: ["Thử phỏng vấn ở Mộc Miên", "Run the Mộc Miên interview"],
      },
    },
  ],
  "project-04": [
    {
      tool: "Document Lab",
      title: [
        "Đối chiếu quy tắc giữ chỗ bằng bảng quyết định",
        "Verify holding rules with a decision table",
      ],
      setup: [
        "Mở bảng quyết định. Tách MM-B2 kiểm dịch vụ, công suất và MM-B3 kiểm hạn.",
        "Open the decision table. Use MM-B2 for eligibility and capacity, and MM-B3 for expiry.",
      ],
      steps: [
        [
          "Điền kết quả khi nối móng, khi không đủ công suất và khi đủ điều kiện giữ sơn cơ bản.",
          "Specify outcomes for extensions, insufficient capacity and eligible basic polish.",
        ],
        [
          "Với lượt giữ hết hạn 17:50:00, ghi ca chốt 17:49:59 và ca đúng 17:50:00 trên dữ liệu độc lập.",
          "With expiry at 17:50:00, write cases for 17:49:59 and exactly 17:50:00 on independent fixtures.",
        ],
        [
          "Với mỗi ca, ghi trạng thái yêu cầu và lịch của thợ sau thao tác.",
          "For each case, record the resulting request status and technician availability.",
        ],
      ],
      check: [
        "Bảng thể hiện hết hạn đúng mốc, trả chỗ và không mất mã yêu cầu.",
        "The table specifies exact expiry, capacity release and retention of the request ID.",
      ],
      references: ["ba-specify-model", "istqb-decision-table"],
      alternative: {
        route: "/documents?template=decision-table",
        label: ["Mở bảng quyết định giữ chỗ", "Open the hold decision table"],
      },
    },
  ],
  "project-05": [
    {
      tool: "Figma",
      title: [
        "So hai cách hiển thị yêu cầu đang chờ",
        "Compare two pending-request layouts",
      ],
      setup: [
        "Dùng tệp Figma nháp có quyền sửa hoặc vẽ hai luồng trong Phòng sơ đồ. Chuẩn bị MM-31 và lượt giữ hết hạn.",
        "Use an editable Figma draft or sketch both flows in Diagram Lab. Prepare MM-31 and an expired hold.",
      ],
      steps: [
        [
          "Vẽ mẫu A tách lịch và hàng chờ, mẫu B đặt cạnh nhau, thêm khung hẹp cho B.",
          "Create separate calendar and queue frames for A, a side-by-side B and a narrow B frame.",
        ],
        [
          "Trong Prototype, nối thao tác xem chi tiết với khung ghi người phụ trách và trạng thái. Đặt hai mẫu cùng dữ liệu MM-31.",
          "In Prototype, connect the details action to a frame showing owner and status. Give both options the same MM-31 fixture.",
        ],
        [
          "Nhờ một người tìm chủ việc và xử lý lượt hết hạn trên từng mẫu. Ghi họ nhìn thấy gì và ca tích hợp nào còn cần kiểm.",
          "Have someone find the owner and handle the expired fixture in each option. Record what they saw and which integrated checks remain.",
        ],
      ],
      check: [
        "Ghi được việc tên chủ việc có xuất hiện ở khổ hẹp và giữ ca kiểm công suất riêng trong hồ sơ.",
        "Record whether ownership remains visible at narrow width and keep the capacity test in the verification package.",
      ],
      references: ["figma-frames", "figma-connect", "ba-verify"],
      alternative: {
        route: "/diagram",
        label: [
          "Vẽ hai phương án trong Phòng sơ đồ",
          "Sketch both options in Diagram Lab",
        ],
      },
    },
  ],
  "project-06": [
    {
      tool: "Jira",
      title: [
        "Nối câu hỏi của dev với ca kiểm của QA",
        "Link a developer question to a QA check",
      ],
      setup: [
        "Dùng Jira có quyền tạo và gắn liên kết, hoặc mở sổ làm rõ offline. Dùng mã giả MM-Q04 và MM-AC03B.",
        "Use Jira with create and link permissions, or open the offline clarification log. Use fictional MM-Q04 and MM-AC03B.",
      ],
      steps: [
        [
          "Tạo hoặc ghi hai mục cho câu hỏi và ca kiểm. Nêu ba mốc giờ ở mục câu hỏi và kết quả quan sát ở mục ca.",
          "Create separate question and test entries. Record the three timestamps in the question and observable effects in the case.",
        ],
        [
          "Dùng Link work item nếu cấu hình có sẵn, hoặc thêm mã chéo trong sổ. Ghi B3 v1.1, Phương duyệt và Linh kiểm.",
          "Use Link work item where configured, or cross-reference IDs in the log. Cite B3 v1.1, Phuong’s approval and Linh as verifier.",
        ],
        [
          "Mở từ ca kiểm về câu hỏi. Kiểm một người mới có thể biết vì sao giờ bấm không quyết kết quả.",
          "Follow the link back from the case to the question. Check that a new reviewer can explain the authoritative clock.",
        ],
      ],
      check: [
        "Tra được điều đã làm rõ, người xác nhận, phiên bản và ca kiểm chậm.",
        "The clarification, approving authority, revision and delayed-processing test are traceable.",
      ],
      references: ["jira-create", "jira-link", "ba-verify"],
      alternative: {
        route: "/documents?template=clarification-log",
        label: ["Mở sổ làm rõ yêu cầu", "Open the clarification log"],
      },
    },
  ],
  "project-07": [
    {
      tool: "Jira",
      title: ["Ghi và theo dõi MM-CR01", "Record and track MM-CR01"],
      setup: [
        "Mở mẫu phiếu thay đổi hoặc một dự án Jira thử. Dùng tám lượt giữ giả của Mộc Miên.",
        "Open a change request template or a Jira practice project. Use the eight synthetic Mộc Miên holds.",
      ],
      steps: [
        [
          "Tạo phiếu, ghi 3/8 phản hồi trễ và phần chưa rõ về nhu cầu thêm giờ.",
          "Log three late replies out of eight and the uncertainty about the need for a longer window.",
        ],
        [
          "Gắn B3, AC03 và AC03B; nêu công suất, dữ liệu cũ và lịch UAT trong phần tác động.",
          "Link B3, AC03 and AC03B and cover capacity, existing data and the UAT schedule.",
        ],
        [
          "Ghi quyết định hoãn và mốc xem lại sau hai ca. Dùng mô tả hoặc ghi chú nếu quy trình Jira không có trạng thái hoãn.",
          "Record deferral and the two-shift review trigger. Use a description or comment if the Jira workflow has no deferral status.",
        ],
      ],
      check: [
        "Người kiểm thử đọc được phải giữ mốc 10 phút và biết điều kiện có thể đổi quyết định.",
        "QA can confirm the ten-minute window and see what evidence could change the decision.",
      ],
      references: ["jira-update-details", "ba-assess-change"],
      alternative: {
        route: "/documents?template=change",
        label: [
          "Mở phiếu thay đổi MM-CR01",
          "Open the MM-CR01 change template",
        ],
      },
    },
  ],
  "project-08": [
    {
      tool: "Document Lab",
      title: [
        "Ghi kết quả nghiệm thu theo từng vai",
        "Record acceptance evidence by role",
      ],
      setup: [
        "Dùng bản giả 0.7 và U1–U5. Mở kế hoạch nghiệm thu.",
        "Use fictional build 0.7 and U1–U5. Open the UAT plan.",
      ],
      steps: [
        [
          "Gắn ca với quy tắc, quyền và người thử. Đánh dấu U5 cần tài khoản ca sau.",
          "Link each case to its rule, access and tester. Mark U5 as requiring next-shift access.",
        ],
        [
          "Ghi bốn đạt và U5 bị chặn; đặt người cấp quyền trước 16 giờ.",
          "Record four passes and U5 blocked; assign access setup by 16:00.",
        ],
        [
          "Thêm phần bàn giao gồm mã, nơi xem việc chờ, người báo và mốc thử lại.",
          "Add request ID, queue location, contact and retry date to handover.",
        ],
      ],
      check: [
        "Hồ sơ không tính ca bị chặn là đã đạt và người nhận biết việc phải làm.",
        "Blocked work is not counted as passing and the receiver has next actions.",
      ],
      references: ["istqb-acceptance-testing"],
      alternative: {
        route: "/documents?template=uat",
        label: [
          "Mở kế hoạch nghiệm thu Mộc Miên",
          "Open the Mộc Miên UAT plan",
        ],
      },
    },
  ],
  "project-09": [
    {
      tool: "Case study",
      title: [
        "Chuẩn bị dừng và mở lại kỳ thử khách sạn",
        "Prepare hotel pilot pause and restart",
      ],
      setup: [
        "Dùng H02 và H06 để diễn tập bàn giao qua ba vai lễ tân, bảo trì và ca trưởng.",
        "Use H02 and H06 to rehearse handover between reception, maintenance and the shift lead.",
      ],
      steps: [
        [
          "Ghi ca đã giữ phòng bị khóa bán sau xác nhận. Nêu dấu hiệu dừng, người giữ bằng chứng và giờ cập nhật khách.",
          "Record the confirmed booking affected by a service block. State the stop signal, evidence owner and guest update time.",
        ],
        [
          "Đánh giá CR-18 riêng. Liệt kê bằng chứng Chi cần trước khi mở lại hoặc mở rộng.",
          "Assess CR-18 separately. Identify the evidence Chi needs before restarting or expanding.",
        ],
      ],
      check: [
        "Có quyết định rõ, người chịu trách nhiệm và điều kiện mở lại kiểm được.",
        "Includes a clear decision, ownership and observable restart criteria.",
      ],
      references: ["ba-assess-change", "istqb-acceptance-testing"],
      alternative: {
        route: "/cases?project=may-doc&assignment=delivery",
        label: [
          "Mở bài nghiệm thu Mây Dốc",
          "Open the Mây Dốc acceptance assignment",
        ],
      },
    },
    {
      tool: "Document Lab",
      title: [
        "Diễn tập mở, dừng và đối soát lịch",
        "Rehearse enabling, pausing and reconciling",
      ],
      setup: [
        "Mở phiếu phát hành với ca giả 15:00, dùng MM-51 và MM-52.",
        "Open the release record for a fictional 15:00 shift and use MM-51 and MM-52.",
      ],
      steps: [
        [
          "Ghi ba việc trước 15:00 và Phương có quyền mở.",
          "List three prerequisites before 15:00 and Phuong as release authority.",
        ],
        [
          "Giả lập hai lời hẹn trùng. Viết cách giữ mã và người đối chiếu.",
          "Simulate overlapping confirmations. Specify evidence and reconciliation owners.",
        ],
        [
          "Ghi lịch được lập trong lúc làm tạm, ca thử lại và điều kiện mở.",
          "Include fallback bookings, retests and reopening conditions.",
        ],
      ],
      check: [
        "Tại mỗi thời điểm chỉ có một bảng được dùng để hứa chỗ.",
        "At each stage, only one roster can authorize commitments.",
      ],
      references: ["azure-safe-deployments"],
      alternative: {
        route: "/documents?template=release-decision",
        label: [
          "Mở phiếu phát hành Mộc Miên",
          "Open the Mộc Miên release record",
        ],
      },
    },
  ],
  "project-10": [
    {
      tool: "Document Lab",
      title: [
        "Viết báo cáo khép dự án cho Phương",
        "Write Phuong’s closeout report",
      ],
      setup: [
        "Mở mẫu đánh giá sau phát hành. Dùng 48 yêu cầu mốc cũ và 52 yêu cầu sau mở.",
        "Open the post-release review. Use 48 baseline and 52 pilot requests.",
      ],
      steps: [
        [
          "Đặt 11/48 và 7/52 cạnh giới hạn 15%, kèm một sự cố.",
          "Compare 11/48 and 7/52 against 15% and report one incident.",
        ],
        [
          "Tách 4/18 lượt giữ hết hạn. Nêu khác biệt nhân sự ở hai ca.",
          "Report 4/18 expired holds separately and note staffing differences.",
        ],
        [
          "Ghi ai nhận các việc theo dõi, ngày rà và điều kiện xét nối móng.",
          "Assign monitoring, set the review date and define expansion conditions.",
        ],
      ],
      check: [
        "Báo cáo giữ đúng mẫu số và có mốc theo dõi sau khép dự án.",
        "The report retains correct denominators and post-closeout monitoring.",
      ],
      references: ["govuk-service-success", "ba-tasks"],
      alternative: {
        route: "/documents?template=post-release-review",
        label: [
          "Mở mẫu báo cáo khép dự án",
          "Open the closeout report template",
        ],
      },
    },
  ],
  "advanced-01": [
    {
      tool: "Document Lab",
      title: [
        "So ba bước thay đổi cho Mạch Sách",
        "Compare three changes for Mạch Sách",
      ],
      setup: [
        "Mở mẫu phân tích năng lực, dùng 31/40 và bốn hẹn đôi.",
        "Open the capability brief and use 31/40 and four duplicate promises.",
      ],
      steps: [
        [
          "Ghi khả năng giữ và tra một bản sách, cùng mục tiêu hai nơi nhìn thấy.",
          "State the ability to reserve and track a copy plus cross-branch visibility.",
        ],
        [
          "So đầu mối thủ công, danh sách chung và nền tảng mới theo cùng tiêu chí.",
          "Compare a manual owner, shared list and new platform on common criteria.",
        ],
        [
          "Ghi thử hai nơi, mốc dừng hẹn đôi và cách đối soát.",
          "Record a two-branch trial, duplicate stop condition and reconciliation.",
        ],
      ],
      check: [
        "Có cùng thước đo, người quyết và dữ liệu để kiểm đường quay về.",
        "Includes comparable measures, authority and evidence for fallback.",
      ],
      references: ["ba-strategy", "ba-future-state"],
      alternative: {
        route: "/documents?template=capability-pilot",
        label: [
          "Mở bản phân tích năng lực",
          "Open the capability analysis brief",
        ],
      },
    },
  ],
  "advanced-02": [
    {
      tool: "FigJam",
      title: [
        "So lập trường và lý do của các bên",
        "Map stakeholder positions and interests",
      ],
      setup: [
        "Dùng bảng FigJam nháp hoặc mẫu đàm phán offline. Chuẩn bị Lan, Bảo, Minh và Hương.",
        "Use an editable FigJam board or the offline brief. Include Lan, Bao, Minh and Huong.",
      ],
      steps: [
        [
          "Dán ghi chú cho vai, điều họ đề xuất và nhu cầu đã hỏi lại.",
          "Add notes for each role, position and verified interest.",
        ],
        [
          "Nhóm nhu cầu phản hồi nhanh và giữ một lời hứa. Gắn câu hỏi có thể xác minh với ca tối.",
          "Group speed and single-commitment needs. Add an evidence question for night staff.",
        ],
        [
          "Ghi ai quyết người trực, gì còn chờ và cách làm nếu chưa chốt.",
          "Record staffing authority, open items and the fallback.",
        ],
      ],
      check: [
        "Bản đồ giữ tiếng nói của ca tối và BATNA không cần người chưa duyệt.",
        "The map includes night evidence and a BATNA within approved staffing.",
      ],
      references: ["figjam-sticky", "pon-seven-elements"],
      alternative: {
        route: "/documents?template=negotiation-brief",
        label: ["Mở bản chuẩn bị đàm phán", "Open the negotiation brief"],
      },
    },
  ],
  "advanced-03": [
    {
      tool: "Document Lab",
      title: [
        "Kiểm độ nhạy của bảng so phương án",
        "Check decision scoring sensitivity",
      ],
      setup: [
        "Mở bảng có trọng số và dùng A, B, C trong bài.",
        "Open the weighted comparison using options A, B and C.",
      ],
      steps: [
        [
          "Ghi lý do loại A trước khi chấm điểm.",
          "Record why A fails before scoring.",
        ],
        [
          "Tính B và C theo 60/40, 70/30 và 40/60. Giữ bảng kết quả gốc.",
          "Score B and C at 60/40, 70/30 and 40/60. Preserve the original.",
        ],
        [
          "Ghi điểm cần xác minh về ca tối và tên người có quyền chọn bước thử.",
          "Log the night coverage question and pilot authority.",
        ],
      ],
      check: [
        "Thấy được trọng số nào làm đổi thứ tự và quan ngại nào còn mở.",
        "The ranking changes and residual objection are visible.",
      ],
      references: ["ba-workshops", "pon-principled-negotiation"],
      alternative: {
        route: "/documents?template=weighted-decision",
        label: ["Mở bảng so có trọng số", "Open the weighted comparison"],
      },
    },
  ],
  "advanced-04": [
    {
      tool: "Document Lab",
      title: [
        "Ghi MS-R01 với hai mức phản ứng",
        "Record MS-R01 with two response levels",
      ],
      setup: [
        "Mở sổ theo dõi rủi ro. Dùng phiếu T-11 và hai trạng thái bị lệch.",
        "Open the risk register. Use receipt T-11 and two divergent statuses.",
      ],
      steps: [
        [
          "Ghi nguyên nhân, sự kiện có thể xảy ra và hậu quả theo mục tiêu.",
          "Record cause, uncertain event and consequence for the objective.",
        ],
        [
          "Viết riêng tín hiệu lệch hai phút và một sự cố hẹn đôi đã xác minh.",
          "Separate a two-minute mismatch from one verified duplicate.",
        ],
        [
          "Ghi ai dừng từng mức, ai đối soát và ai xem lại việc mở.",
          "Name the pause, reconciliation and review owners.",
        ],
      ],
      check: [
        "Hai dấu hiệu kích hoạt khác nhau và có cách diễn tập trước thử thật.",
        "Both triggers lead to distinct and rehearsable actions.",
      ],
      references: ["govuk-orange-book", "ba-strategy"],
      alternative: {
        route: "/documents?template=risk-register",
        label: ["Mở sổ theo dõi rủi ro", "Open the risk register"],
      },
    },
  ],
  "advanced-05": [
    {
      tool: "Document Lab",
      title: [
        "Tính lại thời gian hoàn vốn khi lợi ích giảm",
        "Recalculate payback when benefits fall",
      ],
      setup: [
        "Mở mẫu đề xuất đầu tư và dùng dữ liệu giả tính theo triệu đồng.",
        "Open the investment case template and use the fictional VND million figures.",
      ],
      steps: [
        [
          "Ghi A, B, C theo 12 tháng. Trừ chi đầu kỳ và chi duy trì.",
          "Compare A, B and C over twelve months after upfront and operating costs.",
        ],
        [
          "Đổi lợi ích B thành 2,5/tháng, tính lại ròng, hoàn vốn và số dư sau 12 tháng.",
          "Reduce B benefits to 2.5 per month and recalculate net, payback and twelve-month balance.",
        ],
        [
          "Viết điều kiện ròng ít nhất 2 triệu/tháng và ngưỡng không hẹn đôi.",
          "Write the minimum two million net per month and zero-duplicate gate.",
        ],
      ],
      check: [
        "Bảng dùng 8 và 16 tháng cho hai kịch bản, giữ ràng buộc vận hành riêng.",
        "Uses eight and sixteen months for the two scenarios and keeps operational gates separate.",
      ],
      references: ["ba-case", "green-book-appraisal"],
      alternative: {
        route: "/documents?template=investment-case",
        label: ["Mở mẫu đề xuất đầu tư", "Open the investment case template"],
      },
    },
  ],
  "advanced-06": [
    {
      tool: "Jira",
      title: [
        "Nối MS-CR02 với công việc phải xác minh",
        "Link MS-CR02 to impacted work",
      ],
      setup: [
        "Dùng Jira nháp có quyền tạo và nối, hoặc mở bảng tác động offline.",
        "Use a Jira practice project with link permission, or open the offline impact map.",
      ],
      steps: [
        [
          "Tạo đề nghị MS-CR02 và các việc xác minh nhãn in, đối soát và báo cáo.",
          "Create MS-CR02 and verification work for print, reconciliation and reporting.",
        ],
        [
          "Gắn liên kết hoặc chép mã chéo giữa các việc. Ghi ai kiểm phiếu cũ qua 9:00.",
          "Link work items or cross-reference IDs. Name who verifies open legacy slips across 09:00.",
        ],
        [
          "Viết điều kiện dừng mẫu mới và cách tra phiếu phát sinh.",
          "Record the stop condition and reconciliation of issued slips.",
        ],
      ],
      check: [
        "Từ đề nghị tìm được việc chịu ảnh hưởng, chủ việc và ca qua mốc.",
        "From the request, locate affected work, owner and boundary case.",
      ],
      references: ["jira-link", "ba-assess-change", "ba-trace-requirements"],
      alternative: {
        route: "/documents?template=cross-system-impact",
        label: [
          "Mở bảng tác động liên hệ thống",
          "Open the cross-system impact map",
        ],
      },
    },
  ],
  "advanced-07": [
    {
      tool: "Document Lab",
      title: [
        "Ghi quyền dữ liệu và thử bản cập nhật đến trễ",
        "Specify authority and test late events",
      ],
      setup: [
        "Mở bảng quyền dữ liệu. Dùng Hủy 7, Giữ 6 và một lượt giả.",
        "Open the data authority template with Cancelled 7, Held 6 and one fictional hold.",
      ],
      steps: [
        [
          "Ghi nơi có quyền ghi trạng thái, giờ nhận và bên chỉ đọc.",
          "Assign status and receipt-time writers and the read-only consumer.",
        ],
        [
          "Mô phỏng ghi Hủy 7, nhận Giữ 6 rồi nhận lại Hủy 7. Ghi trạng thái sau mỗi bước và số lượt.",
          "Simulate Cancelled 7, late Held 6 and replayed Cancelled 7. Record state and count after each step.",
        ],
        [
          "Thêm một bản thiếu mã; đặt người xử lý và ngưỡng dừng chốt bản sách.",
          "Add a missing-ID case, name the owner and set the affected-copy pause threshold.",
        ],
      ],
      check: [
        "Kết quả cuối là Hủy, một lượt đếm và có dấu đối soát.",
        "Final status is Cancelled with one counted outcome and reconciliation evidence.",
      ],
      references: ["govuk-data-ownership", "ba-verify"],
      alternative: {
        route: "/documents?template=data-authority",
        label: ["Mở bảng quyền dữ liệu", "Open the data authority template"],
      },
    },
  ],
  "advanced-08": [
    {
      tool: "Document Lab",
      title: [
        "So kết quả thử Mạch Sách và giao việc tiếp",
        "Review Mạch Sách outcomes and follow-up",
      ],
      setup: [
        "Mở báo cáo sau phát hành. Dùng 31/40, 38/40 và T-17, T-18.",
        "Open post-release review with 31/40, 38/40 and T-17/T-18.",
      ],
      steps: [
        [
          "Tính tỷ lệ trên từng mẫu và chênh lệch theo điểm phần trăm. Ghi số hẹn đôi đã xác minh.",
          "Compute the rates on the stated samples and the percentage-point difference. Record verified duplicates.",
        ],
        [
          "Tách thiếu tên chủ việc khỏi ca không có người xử lý. Đặt hành động cho mỗi việc.",
          "Separate absent owner visibility from unavailable staff. Assign an action to each.",
        ],
        [
          "Nêu vì sao giữ hai chi nhánh và dữ liệu cần trước khi mở tiếp.",
          "Justify retaining two branches and state the evidence required before expansion.",
        ],
      ],
      check: [
        "Báo cáo ghi độ giới hạn của mẫu và điều kiện theo dõi mới.",
        "The report states sample limitations and follow-up criteria.",
      ],
      references: ["govuk-service-success", "ba-tasks"],
      alternative: {
        route: "/documents?template=post-release-review",
        label: [
          "Mở báo cáo đánh giá Mạch Sách",
          "Open the Mạch Sách evaluation",
        ],
      },
    },
  ],
  "advanced-09": [
    {
      tool: "Document Lab",
      title: [
        "Ghi kết quả rà và bài tự luyện R-07",
        "Record R-07 review findings and coaching",
      ],
      setup: [
        "Mở biên bản họp. Dùng R-07 bản 1.2, An, Bảo và QA Linh.",
        "Open the meeting minutes. Use R-07 revision 1.2, An, Bao and QA Linh.",
      ],
      steps: [
        [
          "Ghi điều đang mơ hồ về trường phiên bản, tác động và kết quả của Hủy 7 rồi Giữ 6.",
          "Capture the revision ambiguity, impact and outcome of Cancelled 7 then Held 6.",
        ],
        [
          "Giao An sửa và thêm ca lặp, Linh đọc lại và kiểm, Bảo xác nhận nguồn dữ liệu.",
          "Assign An to revise and add the repeat case, Linh to verify, and Bao to confirm source authority.",
        ],
        [
          "Viết ca thiếu mã cho An tự làm rồi ghi điều kiện đóng mục rà.",
          "Give An an independent missing-ID case and record closure evidence.",
        ],
      ],
      check: [
        "Biên bản có mã, bằng chứng, người sửa và ca kiểm lại.",
        "Minutes give an artifact ID, evidence, correction owner and retest.",
      ],
      references: ["ba-verify", "iiba-mentorship"],
      alternative: {
        route: "/documents?template=minutes",
        label: ["Mở biên bản rà yêu cầu", "Open the peer review minutes"],
      },
    },
  ],
  "advanced-10": [
    {
      tool: "Document Lab",
      title: [
        "Đánh giá mức sẵn sàng của chi nhánh C",
        "Assess branch C readiness",
      ],
      setup: [
        "Mở bảng chuyển đổi. Dùng ba trạng thái 2 nơi, thêm C, rồi 6 nơi.",
        "Open the transition readiness template for two sites, C and the six-site target.",
      ],
      steps: [
        [
          "Ghi 7/7 phiếu cũ, ca tối và diễn tập quay về cùng chủ việc.",
          "List the seven legacy slips, evening coverage and fallback rehearsal with owners.",
        ],
        [
          "Giả lập mới đối soát 6/7. Nêu điều chưa đạt, cách giữ phạm vi và mốc kiểm lại.",
          "Simulate six of seven slips reconciled. Record the gap, scoped hold and verification date.",
        ],
        [
          "Đặt cách đo thao tác xác nhận đúng trên hàng chờ mới sau khi mở.",
          "Define how to count valid confirmations on the new queue after opening.",
        ],
      ],
      check: [
        "Có điều kiện với bằng chứng trước khi chuyển đợt, và số đo áp dụng sau khi mở.",
        "Evidence gates the transition and adoption is measured through real work.",
      ],
      references: ["ba-change-strategy", "azure-safe-deployments"],
      alternative: {
        route: "/documents?template=transition-readiness",
        label: [
          "Mở bảng sẵn sàng chuyển đổi",
          "Open the transition readiness template",
        ],
      },
    },
  ],
  "career-01": [
    {
      tool: "Document Lab",
      title: [
        "Lập kế hoạch luyện theo một tin tuyển giả",
        "Build a practice plan from a sample posting",
      ],
      setup: [
        "Mở bản luyện năng lực và chọn yêu cầu ghi biên bản, viết ca, phối hợp QA.",
        "Open the practice plan and use minutes, tests and QA collaboration.",
      ],
      steps: [
        [
          "Viết đầu ra có thể xem cùng mức hỗ trợ cho từng việc.",
          "State an observable artifact and support level per task.",
        ],
        [
          "Gắn đầu ra đã có với bối cảnh thật, mô phỏng hoặc còn thiếu.",
          "Map each requirement to real, simulated or missing evidence.",
        ],
        [
          "Chọn một khoảng trống, đặt hạn, người góp ý và ca luyện lại.",
          "Select one gap and define a deadline, reviewer and repeat case.",
        ],
      ],
      check: [
        "Có ba cặp bằng chứng và một bước luyện không dựa vào chức danh.",
        "Includes three evidence mappings and one behavior-based practice task.",
      ],
      references: ["iiba-competency-model", "sfia-business-analysis"],
      alternative: {
        route: "/documents?template=career-evidence",
        label: [
          "Mở kế hoạch luyện năng lực",
          "Open the competency practice plan",
        ],
      },
    },
  ],
  "career-02": [
    {
      tool: "Document Lab",
      title: [
        "Viết và rà một CV BA giả",
        "Write and check a fictional BA résumé",
      ],
      setup: [
        "Dùng tên Gia Hân và tin giả trong bài. Mở mẫu CV.",
        "Use the fictional Gia Han and the sample posting. Open the résumé template.",
      ],
      steps: [
        [
          "Viết ba gạch cho phân tích quy trình, ca hết hạn và lượt bạn góp ý.",
          "Write three bullets for workflow, expiry cases and peer review.",
        ],
        [
          "Ghi Mộc Miên là mô phỏng, bỏ phần trăm chưa đo và đánh dấu việc mình làm.",
          "Label Mộc Miên a simulation, remove unsupported percentages and identify personal contribution.",
        ],
        [
          "Tải Markdown, xem lại tệp và nhờ bạn trỏ hai đầu ra trong 30 giây.",
          "Export Markdown, inspect the file and ask a peer to locate two artifacts in thirty seconds.",
        ],
      ],
      check: [
        "Mỗi gạch có việc làm và bằng chứng, không chứa liên hệ thật.",
        "Each bullet has an action and evidence, with no real contact details.",
      ],
      references: ["harvard-resumes", "iiba-show-skills"],
      alternative: {
        route: "/documents?template=career-resume",
        label: ["Mở mẫu CV BA", "Open the BA résumé template"],
      },
    },
  ],
  "career-03": [
    {
      tool: "Document Lab",
      title: [
        "Viết một trang hồ sơ từ bài làm Mộc Miên",
        "Build a portfolio page from Mộc Miên",
      ],
      setup: [
        "Mở mẫu portfolio. Dùng bài làm Mộc Miên của bạn hoặc ví dụ dữ liệu giả.",
        "Open the portfolio template with your Mộc Miên work or synthetic examples.",
      ],
      steps: [
        [
          "Tóm bối cảnh, giới hạn vai và lý do chọn quy tắc hết hạn.",
          "Summarize context, your role and the expiry decision.",
        ],
        [
          "Gắn sơ đồ, MM-B3 và U2. Ghi bản sửa sau góp ý và phần chưa thử.",
          "Link the flow, MM-B3 and U2. Record feedback changes and untested scope.",
        ],
        [
          "Xuất bản nháp cục bộ, mở lại tệp và rà thông tin đã che.",
          "Export a local draft, open it and check redactions.",
        ],
      ],
      check: [
        "Người xem đi được từ quyết định tới bằng chứng và hiểu đây là mô phỏng.",
        "The reader can trace the decision to evidence and identify it as a simulation.",
      ],
      references: ["iiba-portfolio", "uva-portfolio"],
      alternative: {
        route: "/documents?template=career-portfolio",
        label: [
          "Mở mẫu tình huống portfolio",
          "Open the portfolio case template",
        ],
      },
    },
  ],
  "career-04": [
    {
      tool: "Interview Center",
      title: [
        "Luyện STAR và một câu hỏi nối tiếp",
        "Practice STAR and one follow-up",
      ],
      setup: [
        "Mở câu hỏi hành vi trong khu phỏng vấn. Chọn một câu chuyện có thể kiểm, hoặc dùng ca phòng 18 giờ.",
        "Open the behavioral question in the Interview Center. Use a defensible story or the 18:00 room case.",
      ],
      steps: [
        [
          "Viết bốn phần, cho phần hành động có việc mình làm và lý do.",
          "Draft four parts with personal actions and reasoning.",
        ],
        [
          "Đọc thành lời rồi trả lời nếu người duyệt vắng. Ghi điểm thiếu.",
          "Say the answer aloud and respond to the absent-approver follow-up. Note a gap.",
        ],
        [
          "Mở bài mẫu sau khi viết, đối chiếu kết quả và sửa một câu dài.",
          "Open the model answer after drafting, verify outcome claims and shorten one sentence.",
        ],
      ],
      check: [
        "Bản luyện nêu việc mình làm, bằng chứng và điều chưa xác minh.",
        "The draft identifies contribution, evidence and remaining uncertainty.",
      ],
      references: ["ncs-star", "harvard-interviewing"],
      alternative: {
        route: "/interview?lesson=career-04",
        label: ["Luyện câu hỏi STAR", "Practice the STAR question"],
      },
    },
  ],
  "career-05": [
    {
      tool: "API Lab",
      title: [
        "Đọc hai phản hồi API và luyện giải thích",
        "Compare two API responses and explain them",
      ],
      setup: [
        "Dùng dữ liệu trà sữa có sẵn trong Phòng API. Sau đó áp dụng cách giải thích cho tình huống đặt phòng Gió Sân.",
        "Use the built-in milk tea data in the API Lab, then apply the reasoning to the Gio San booking case.",
      ],
      steps: [
        [
          "Gửi POST /orders với dữ liệu mẫu và Authorization là Bearer demo-tea. Ghi mã trạng thái và mã đơn trả về.",
          "Send POST /orders with the default body and Authorization set to Bearer demo-tea. Record the status and returned order ID.",
        ],
        [
          "Đổi quantity thành 0, gửi lại và đọc lý do từ chối. Viết một câu để khách biết chỉnh số lượng thế nào.",
          "Set quantity to 0, send again and read the rejection reason. Write a sentence helping the customer fix their quantity.",
        ],
        [
          "Với Gió Sân, tự viết phản hồi giả định 409 nếu phòng đã có lịch. Giải thích cho người phỏng vấn khi nào khách chọn giờ khác.",
          "For Gio San, draft a hypothetical 409 if the room is taken. Explain when you would offer a different time.",
        ],
      ],
      check: [
        "Phòng API cho quan sát 201 và 422. Phản hồi 409 cho phòng đã có lịch là phần bạn tự thiết kế.",
        "The lab demonstrates 201 and 422. The 409 response for an occupied room is a design exercise.",
      ],
      references: ["mdn-created", "mdn-conflict"],
      alternative: { route: "/api", label: ["Mở Phòng API", "Open API Lab"] },
    },
  ],
  "career-06": [
    {
      tool: "Diagram Lab",
      title: [
        "Vẽ luồng trả máy cho thư viện Bờ Hiên",
        "Diagram the Bo Hien device return flow",
      ],
      setup: [
        "Mở trình vẽ lưu đồ. Dùng dữ liệu giả của thư viện và giữ một bản xem lại trước buổi phỏng vấn.",
        "Open the flowchart editor. Use fictional library data and keep a copy for interview review.",
      ],
      steps: [
        [
          "Thêm điểm bắt đầu là khách giao máy, sau đó đến bước tìm khoản mượn.",
          "Start with device handover, then find the loan record.",
        ],
        [
          "Thêm điểm quyết định “Đủ phụ kiện?”. Vẽ đường đủ đến ghi trả, đường thiếu đến biên nhận chờ đối soát.",
          "Add an “Accessories complete?” decision. Link the complete path to closing the return and the incomplete path to a pending receipt.",
        ],
        [
          "Đánh dấu hai mốc đo chờ ở hàng chính và ghi chú người phụ trách ca thiếu. Đọc thử sơ đồ thành lời trong 90 giây.",
          "Mark queue measurement timestamps and note the exception owner. Describe the diagram aloud in 90 seconds.",
        ],
      ],
      check: [
        "Hai nhánh có nhãn và giữ được thông tin ai đang giữ máy, ai chốt trả.",
        "Both paths are labeled and preserve who has the device and who closes the return.",
      ],
      references: ["harvard-interviewing"],
      alternative: {
        route: "/diagram",
        label: ["Mở trình vẽ lưu đồ", "Open the flowchart editor"],
      },
    },
  ],
  "career-07": [
    {
      tool: "Document Lab",
      title: [
        "Soạn thư xin xác nhận bằng tiếng Anh",
        "Draft a decision request in English",
      ],
      setup: [
        "Mở sổ câu hỏi làm rõ. Tạo bản nháp cho ca hoàn tiền của rạp Gió Đèn và dùng dữ liệu giả.",
        "Open the clarification log. Start a draft about Gio Den refunds with fictional data.",
      ],
      steps: [
        [
          "Ghi câu hỏi, người có quyền xác nhận và thời hạn có ngày, giờ, múi giờ.",
          "Record the question, decision owner and deadline with date, time and time zone.",
        ],
        [
          "Soạn ngay dưới mục câu hỏi một email tiếng Anh gồm tiêu đề, lý do và hai phương án. Đọc lại như người nhận.",
          "Draft an English email in the question section, with a subject, reason and two options. Read it as the recipient.",
        ],
        [
          "Tự viết phản hồi xác nhận một phương án và thêm quy tắc vào phần kết quả. Ghi rõ đây là phản hồi giả lập.",
          "Write a fictional reply confirming one option and record its rule in the outcome. Label the reply as simulated.",
        ],
      ],
      check: [
        "Người đọc nêu lại được ca nào cần chốt, ai chốt và hồ sơ nào cần cập nhật.",
        "A reader can restate the decision scope, owner and document to update.",
      ],
      references: ["bc-email-order"],
      alternative: {
        route: "/documents?template=clarification-log",
        label: ["Mở sổ câu hỏi làm rõ", "Open the clarification log"],
      },
    },
  ],
  "career-08": [
    {
      tool: "Interview Center",
      title: [
        "Giữ bản luyện đầu và thử một đề mới",
        "Keep a first attempt and try a new prompt",
      ],
      setup: [
        "Mở đề Sa Mộc và chuẩn bị 60 giây cho lượt đầu. Chỉ dùng dữ liệu hư cấu.",
        "Open the Sa Moc prompt and give yourself 60 seconds for the first pass. Use fictional data.",
      ],
      steps: [
        [
          "Viết hoặc nói thử trước khi mở mẫu. Chép lại một câu thiếu bằng chứng hoặc người quyết định.",
          "Draft or speak before revealing the model. Capture one phrase missing evidence or a decision owner.",
        ],
        [
          "Mở mẫu và sửa một câu. Tự hỏi lúc kết thúc ca cần kiểm được gì.",
          "Reveal the model and revise one sentence. Ask what should be verifiable at shift end.",
        ],
        [
          "Dùng đề quầy vé ở bài luyện độc lập và lưu lại điều cải thiện trong bản nháp.",
          "Try the independent ticket counter prompt and record one improvement in the draft.",
        ],
      ],
      check: [
        "Bản nháp cho thấy điểm đã sửa và cách dùng lại với ca khác.",
        "The draft identifies the improvement and applies it to another case.",
      ],
      references: ["harvard-interviewing", "ncs-star"],
      alternative: {
        route: "/interview?lesson=career-08",
        label: ["Mở đề Sa Mộc", "Open the Sa Moc prompt"],
      },
    },
  ],
  "career-09": [
    {
      tool: "Capstone",
      title: [
        "Mở hồ sơ Đèn Giấy và lưu đề bài",
        "Open the Đèn Giấy brief and save your discovery draft",
      ],
      setup: [
        "Mở dự án Đèn Giấy, đọc E01–E04 và giữ câu hỏi mở trong lúc đối chiếu dữ kiện.",
        "Open Đèn Giấy, read E01–E04 and keep open questions as you reconcile evidence.",
      ],
      steps: [
        [
          "Mở phỏng vấn theo kịch bản. Hỏi thời điểm quầy sửa bảng và cách nối khoản thu với lượt giữ.",
          "Run the scripted interview. Ask when the counter updates its sheet and how to match payment to a hold.",
        ],
        [
          "Trở lại hồ sơ. Viết mục 1, dẫn ít nhất hai mã bằng chứng, rồi đối chiếu lời giải và tiêu chí.",
          "Return to the brief. Write assignment 1 with at least two evidence references, then compare the model and rubric.",
        ],
      ],
      check: [
        "Bản nháp lưu mục tiêu, điều đã biết, điều cần hỏi và người chốt.",
        "Your saved draft contains targets, observations, open questions and owners.",
      ],
      references: ["ba-task-cards", "ba-preparing"],
      alternative: {
        route: "/cases?project=den-giay",
        label: ["Mở dự án Đèn Giấy", "Open the Đèn Giấy capstone"],
      },
    },
  ],
  "career-10": [
    {
      tool: "BPMN Lab",
      title: [
        "Vẽ luồng giữ ghế và tiền về muộn",
        "Model seat holds and late payments",
      ],
      setup: [
        "Đọc E02, E03 và E05 trong hồ sơ Đèn Giấy. Mở Phòng BPMN; nếu có sơ đồ đang làm, xuất bản SVG trước khi sửa để giữ bản cũ.",
        "Read E02, E03 and E05. Open the BPMN Lab and export the current model first if you need to retain a previous drawing.",
      ],
      steps: [
        [
          "Vẽ nhánh quầy và web cùng xin giữ. Dùng nút rẽ nhánh để tách nhận được mã giữ khỏi hết chỗ hoặc mất nguồn.",
          "Connect counter and web to the hold request. Use a gateway to distinguish a successful hold from unavailable seats or an outage.",
        ],
        [
          "Tách ca nhận tiền trước hạn và từ đúng hạn trở đi. Nối ca sau tới việc đối soát; giữ mã lượt và mã khoản thu.",
          "Separate payment before expiry from receipt at or after expiry. Route the latter to reconciliation and preserve the references.",
        ],
        [
          "Xuất sơ đồ và thêm dòng FR-01, FR-02, FR-03 vào mục 2 của dự án Đèn Giấy.",
          "Export your diagram and record FR-01, FR-02 and FR-03 in assignment 2 of the Đèn Giấy case.",
        ],
      ],
      check: [
        "Sơ đồ có điểm kết thúc cho thành công, từ chối, đối soát và tạm dừng bán.",
        "The diagram shows exit states for success, rejection, reconciliation and paused sales.",
      ],
      references: ["ba-specify-model", "ba-verify", "ba-trace-requirements"],
      alternative: {
        route: "/bpmn",
        label: ["Mở Phòng BPMN", "Open the BPMN Lab"],
      },
    },
    {
      tool: "Capstone",
      title: [
        "Nộp mô hình và yêu cầu Đèn Giấy",
        "Save the Đèn Giấy model and requirements",
      ],
      setup: [
        "Dùng mục 2 của hồ sơ dự án. Giữ bản sơ đồ đã xuất và mô tả ngắn từng nhánh ngay trong bài làm.",
        "Use assignment 2. Keep your exported diagram and summarize each path in the draft.",
      ],
      steps: [
        [
          "Ghi ba yêu cầu chức năng, một yêu cầu chất lượng và người duyệt.",
          "Record three functional requirements, one quality requirement and the decision owner.",
        ],
        [
          "Nối ít nhất hai dòng từ mã bằng chứng và mục tiêu tới tiêu chí. Kiểm riêng ca đúng hạn.",
          "Connect at least two evidence and objective references to acceptance criteria. Check the exact expiry case.",
        ],
      ],
      check: [
        "Người đọc chỉ ra được yêu cầu nào ngăn trùng ghế và yêu cầu nào xử lý tiền về muộn.",
        "A reader can identify which requirement prevents duplicate sales and which handles late payments.",
      ],
      references: ["ba-trace-requirements", "istqb-test-traceability"],
      alternative: {
        route: "/cases?project=den-giay&assignment=model",
        label: ["Mở mục 2 dự án Đèn Giấy", "Open Đèn Giấy assignment 2"],
      },
    },
  ],
  "career-11": [
    {
      tool: "Document Lab",
      title: [
        "Soạn kế hoạch nghiệm thu Đèn Giấy",
        "Draft the Đèn Giấy acceptance test plan",
      ],
      setup: [
        "Mở mẫu UAT và lấy dữ liệu giả ở hồ sơ E05–E06. Dùng mã suất, ghế, lượt giữ và khoản thu thay cho thông tin cá nhân.",
        "Open the UAT template and use E05–E06 synthetic data. Use screening, seat, hold and payment references instead of personal information.",
      ],
      steps: [
        [
          "Gắn bốn ca U01–U04 với yêu cầu, người chạy và các trạng thái cần kiểm.",
          "Link U01–U04 to requirements, the tester and the expected states.",
        ],
        [
          "Ghi bằng chứng cần lưu, điều kiện dừng, người rà lại và người duyệt mở lại. Đưa CR-01 vào mục quyết định đang chờ.",
          "Record evidence, stop conditions, remediation ownership and reopening authority. List CR-01 as a pending decision.",
        ],
      ],
      check: [
        "Mỗi ca đều có kết quả đối chiếu được và ghi rõ ca chưa thực hiện nếu bạn chỉ soạn kế hoạch.",
        "Each case has checkable expected outcomes. Mark unexecuted cases when you are only drafting the plan.",
      ],
      references: ["istqb-acceptance-testing", "ba-assess-change"],
      alternative: {
        route: "/documents?template=uat",
        label: ["Mở mẫu kế hoạch UAT", "Open the UAT plan template"],
      },
    },
    {
      tool: "Capstone",
      title: [
        "Lưu hồ sơ nghiệm thu và bàn giao",
        "Save the acceptance and handover evidence",
      ],
      setup: [
        "Dùng mục 3 của dự án Đèn Giấy sau khi soạn kế hoạch UAT.",
        "Use assignment 3 of the Đèn Giấy case after drafting the UAT plan.",
      ],
      steps: [
        [
          "Tóm tắt kết quả mong đợi cho tranh ghế, đúng hạn, báo lặp và mất mạng.",
          "Summarize expected outcomes for contention, exact expiry, repeated events and outages.",
        ],
        [
          "Mô tả quyết định về CR-01 và việc bàn giao cho An, Huy, Lam và trưởng ca.",
          "Record the CR-01 decision and handover actions for An, Huy, Lam and the shift lead.",
        ],
      ],
      check: [
        "Tìm được bằng chứng, người chịu trách nhiệm và dấu hiệu cần dừng bán.",
        "The draft identifies evidence, ownership and when to pause sales.",
      ],
      references: [
        "istqb-acceptance-testing",
        "ba-assess-change",
        "ba-trace-requirements",
      ],
      alternative: {
        route: "/cases?project=den-giay&assignment=delivery",
        label: ["Mở mục 3 dự án Đèn Giấy", "Open Đèn Giấy assignment 3"],
      },
    },
  ],
  "career-12": [
    {
      tool: "Capstone",
      title: [
        "Hoàn thiện và tải portfolio Đèn Giấy",
        "Finish and export the Đèn Giấy portfolio",
      ],
      setup: [
        "Mở mục 4 của dự án. Xem lại ba bản nháp trước và dùng đúng số liệu giả định của đề bài.",
        "Open assignment 4. Review the previous three drafts and use the fictional figures in the prompt.",
      ],
      steps: [
        [
          "Viết phần kết quả, một giới hạn và một quyết định có thể dẫn đến yêu cầu và ca kiểm.",
          "Record the results, one limitation and a decision traceable to a requirement and test.",
        ],
        [
          "Tự rà bốn tiêu chí, ghi một điểm sẽ sửa rồi bấm tải bài làm Markdown. Mở tệp để kiểm các bản nháp đã viết.",
          "Review the four criteria, note one improvement and export the Markdown portfolio. Open the file to check your written drafts.",
        ],
      ],
      check: [
        "Hồ sơ ghi rõ là mô phỏng, tách con số theo mẫu và có việc luyện tiếp.",
        "The portfolio identifies the simulation, distinguishes populations and lists a next practice goal.",
      ],
      references: [
        "iiba-competency-model",
        "iiba-show-skills",
        "uva-portfolio",
      ],
      alternative: {
        route: "/cases?project=den-giay&assignment=defense",
        label: ["Mở mục 4 dự án Đèn Giấy", "Open Đèn Giấy assignment 4"],
      },
    },
    {
      tool: "Interview Center",
      title: [
        "Luyện bảo vệ quyết định chưa mở rộng",
        "Rehearse defending a pilot expansion decision",
      ],
      setup: [
        "Mở câu hỏi Đèn Giấy, dựa vào bản nháp và nói trong hai phút.",
        "Open the Đèn Giấy prompt, use your draft and aim for two minutes.",
      ],
      steps: [
        [
          "Nêu một việc mình trực tiếp làm và dẫn tài liệu có thể kiểm.",
          "Describe one personal contribution and cite a checkable artifact.",
        ],
        [
          "Giải thích ba tập số liệu và đề xuất bước đo tiếp. So với mẫu sau khi đã trả lời.",
          "Distinguish the three populations and recommend the next measurement. Reveal the model after answering.",
        ],
      ],
      check: [
        "Người nghe nêu lại được lý do trì hoãn mở rộng và phần bằng chứng còn thiếu.",
        "A listener can restate why expansion was deferred and what evidence is still missing.",
      ],
      references: ["harvard-interviewing", "iiba-show-skills"],
      alternative: {
        route: "/interview?lesson=career-12",
        label: ["Luyện bảo vệ portfolio", "Practice the portfolio defense"],
      },
    },
  ],
  "process-11": [
    {
      tool: "Case study",
      title: [
        "Diễn lại luồng quầy và bếp của Bếp Mùa",
        "Walk the Bếp Mùa counter and kitchen flow",
      ],
      setup: [
        "Mở mục 3 của Bếp Mùa. Dùng B02 và B04 làm đầu vào để vẽ luồng hiện tại và luồng thử.",
        "Use B02 and B04 to map current and pilot workflows in assignment 3.",
      ],
      steps: [
        [
          "Tách vai phục vụ, quầy, bếp. Gắn mã R17 vào chỗ phiên bản bị lệch và đánh dấu bước giữ phần chung trên luồng mới.",
          "Separate the server, counter and kitchen. Mark the R17 version mismatch and the shared reservation step in the proposed process.",
        ],
        [
          "Diễn thử một ca đúng và một ca mất mạng, rồi ghi nhận ai giữ trách nhiệm ở điểm bàn giao.",
          "Walk one ordinary case and an outage case and record ownership at each handoff.",
        ],
      ],
      check: [
        "Chỉ được điểm xác nhận, đường rẽ và cách dùng bằng chứng để kiểm luồng.",
        "Identifies acknowledgment, branches and the evidence used to verify paths.",
      ],
      references: ["bpmn", "ba-observation"],
      alternative: {
        route: "/cases?project=bep-mua&assignment=model",
        label: ["Lưu mô hình Bếp Mùa", "Save the Bếp Mùa model"],
      },
    },
  ],
  "requirements-10": [
    {
      tool: "Case study",
      title: [
        "Đối soát quyền trước khi mở hệ mới",
        "Reconcile permissions before cutover",
      ],
      setup: [
        "Dùng B-01 và quyết định X-29 có hiệu lực sau mốc ảnh chụp dữ liệu gốc.",
        "Use B-01 and exit decision X-29 with an effective time after the snapshot.",
      ],
      steps: [
        [
          "Viết cách áp dụng thay đổi đúng giờ, so quyền hai hệ và giữ lịch sử P-81.",
          "Apply the decision at effect, compare actual access in both systems and retain P-81 history.",
        ],
        [
          "Ghi bằng chứng còn thiếu, người theo dõi và yêu cầu chạy lại trước mở quyền.",
          "Record missing evidence, ownership and retest requirements before activation.",
        ],
      ],
      check: [
        "Không dùng 69/70 để bỏ qua trường hợp nghỉ chưa đối soát.",
        "The 69/70 result does not clear the unresolved exit.",
      ],
      references: ["ba-life-cycle", "istqb-acceptance-testing"],
      alternative: {
        route: "/cases?project=xuong-son-tra&assignment=delivery",
        label: [
          "Mở bài bàn giao Xưởng Sơn Trà",
          "Open the Sơn Trà handover assignment",
        ],
      },
    },
  ],
};
