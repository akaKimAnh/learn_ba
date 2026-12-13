import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test("classroom remembers the section and switches its teaching language", async ({
  page,
}) => {
  await page.goto("/#/classroom/it-01");
  await expect(
    page.getByRole("heading", { name: "Phần mềm là gì?" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Phần tiếp theo" }).click();
  await expect(
    page.getByRole("heading", { name: "Mục tiêu", exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Mục tiêu", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(
    page.getByRole("heading", { name: "Objectives", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "Distinguish hardware, software, and data using an everyday example.",
    ),
  ).toBeVisible();
});

test("the production classroom reloads offline after precaching", async ({
  page,
  context,
}) => {
  await page.goto("/#/classroom/it-01");
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller)
      await new Promise<void>((resolve) =>
        navigator.serviceWorker.addEventListener(
          "controllerchange",
          () => resolve(),
          { once: true },
        ),
      );
  });
  await context.setOffline(true);
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Phần mềm là gì?" }),
  ).toBeVisible();
});

test("the roadmap fits a mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/#/roadmap");
  await expect(
    page.getByRole("heading", { name: "Hành trình học BA" }),
  ).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(375);
});

test("an older backup restores progress and keeps the current interface language", async ({
  page,
}) => {
  await page.goto("/#/backup");
  await expect(
    page.getByRole("heading", { name: "Sao lưu và khôi phục" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Switch to English" }).click();
  page.once("dialog", (dialog) => dialog.accept());
  const file = {
    version: 1,
    name: "Mây",
    welcome: "",
    theme: "light",
    textSize: 18,
    last: "it-01",
    browse: false,
    reviews: {},
    customCards: [],
    favorites: [],
    drafts: {},
    activity: [],
    progress: {
      "it-01": {
        step: 2,
        visited: [0, 1, 2],
        note: "Read this again",
        bookmark: true,
        highlight: false,
        best: 0,
        drafts: {},
        answers: [],
      },
    },
  };
  await page.getByLabel("Choose a backup file to restore").setInputFiles({
    name: "older-backup.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(file)),
  });
  await expect(page.getByRole("status")).toHaveText("Backup restored.");
  await page.goto("/#/classroom/it-01");
  await expect(
    page.getByRole("heading", { name: "Lecture", exact: true }),
  ).toBeVisible();
  await expect(page.getByLabel("My notes")).toHaveValue("Read this again");
});

test("the mock API creates a valid order without talking to an external service", async ({
  page,
}) => {
  await page.goto("/#/api");
  await expect(
    page.getByRole("heading", { name: "Phòng thực hành API" }),
  ).toBeVisible();
  await page.getByLabel("Cách gửi (method)").selectOption("POST");
  await page.getByLabel("Đường dẫn").fill("/orders");
  await page.getByRole("button", { name: "Gửi thử" }).click();
  await expect(
    page.getByRole("heading", { name: "Phản hồi · 401" }),
  ).toBeVisible();
  await page.getByLabel("Authorization").fill("Bearer demo-tea");
  await page.getByRole("button", { name: "Gửi thử" }).click();
  await expect(
    page.getByRole("heading", { name: "Phản hồi · 201" }),
  ).toBeVisible();
  await expect(page.getByText(/MOCK-1/)).toBeVisible();
});

test("the guide explains where sources are, and the course opens a lesson", async ({
  page,
}) => {
  await page.goto("/#/guide");
  await expect(page.getByText(/Link tài liệu gốc nằm ngay dưới/)).toBeVisible();
  await page.getByRole("link", { name: "Xem lộ trình" }).click();
  await page
    .locator(".journey-card summary")
    .filter({ hasText: "Nền tảng BA" })
    .click();
  await page
    .getByRole("link", {
      name: "Xem trước · Phân tích nghiệp vụ là làm gì?",
      exact: true,
    })
    .click();
  await expect(
    page.getByRole("link", { name: "IIBA · Defining Business Analysis" }),
  ).toHaveAttribute("href", /iiba\.org/);
});

test("the Level 11 boundary exercise creates only the two accepted orders", async ({
  page,
}) => {
  await page.goto("/#/classroom/test-04?preview=1");
  await page.getByRole("link", { name: "Mở Phòng API", exact: true }).click();
  await page.getByLabel("Cách gửi (method)").selectOption("POST");
  await page.getByLabel("Đường dẫn").fill("/orders");
  await page.getByLabel("Authorization").fill("Bearer demo-tea");

  for (const [quantity, status] of [
    [0, 422],
    [1, 201],
    [10, 201],
    [11, 422],
  ]) {
    await page
      .getByLabel("Nội dung gửi đi · JSON")
      .fill(JSON.stringify({ itemId: "tea-01", quantity }));
    await page.getByRole("button", { name: "Gửi thử" }).click();
    await expect(
      page.getByRole("heading", { name: `Phản hồi · ${status}` }),
    ).toBeVisible();
  }

  await page.getByLabel("Cách gửi (method)").selectOption("GET");
  await page.getByRole("button", { name: "Gửi thử" }).click();
  const response = await page.locator("pre").innerText();
  const orders = JSON.parse(
    response.replace(/^Content-Type: application\/json\s+/, ""),
  );
  expect(orders).toEqual([
    { id: "MOCK-1", itemId: "tea-01", quantity: 1 },
    { id: "MOCK-2", itemId: "tea-01", quantity: 10 },
  ]);
});

test("the Level 11 defect lesson opens a bilingual editable report", async ({
  page,
}) => {
  await page.goto("/#/classroom/test-06?preview=1");
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(
    page.getByRole("link", { name: /Defect Management/ }).first(),
  ).toHaveAttribute("href", /istqb\.org.*#page=56/);
  await page
    .getByRole("link", { name: "Open the defect report template" })
    .click();
  await expect(
    page.getByRole("combobox", { name: "Document template" }),
  ).toHaveValue("defect-report");
  await expect(page.getByText(/G11 becomes Collected/)).toBeVisible();
  await page.getByRole("button", { name: "Insert template headings" }).click();
  await expect(
    page.getByRole("textbox", { name: "Your document · autosaved" }),
  ).toHaveValue(/Expected result, actual result and evidence/);
});

test("lesson sources remain visible across lesson sections and languages", async ({
  page,
}) => {
  await page.goto("/#/classroom/ba-01?preview=1");
  const source = page.getByRole("link", {
    name: "IIBA · Defining Business Analysis",
  });
  await expect(source).toBeVisible();
  await page.getByRole("button", { name: "Phần tiếp theo" }).click();
  await expect(
    page.getByRole("heading", { name: "Mục tiêu", exact: true }),
  ).toBeVisible();
  await expect(source).toBeVisible();
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(
    page.getByRole("heading", { name: "Lesson sources" }),
  ).toBeVisible();
  await expect(source).toBeVisible();
});

test("Figma and Jira exercises show steps and official sources inside lessons", async ({
  page,
}) => {
  await page.goto("/#/classroom/thinking-04?preview=1");
  await expect(
    page.getByRole("heading", { name: "Thực hành bằng công cụ" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: /Figma ·/ })).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Frames in Figma Design/ }),
  ).toHaveAttribute(
    "href",
    "https://help.figma.com/hc/en-us/articles/360041539473-Frames-in-Figma-Design",
  );
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(
    page.getByRole("heading", { name: "Tool practice" }),
  ).toBeVisible();
  await page.goto("/#/classroom/elicitation-08?preview=1");
  await expect(
    page.getByRole("heading", { name: /Jira · Track an open action/ }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", {
      name: /Track open actions in the meeting minutes template/,
    }),
  ).toBeVisible();
});

test("BPMN drafts and exports are separate from the existing flowchart", async ({
  page,
}) => {
  await page.goto("/#/classroom/process-05?preview=1");
  await page
    .getByRole("link", { name: "Mở phòng vẽ BPMN", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Phòng vẽ BPMN" }),
  ).toBeVisible();
  await page
    .locator("summary")
    .filter({ hasText: /^Tra đơn$/ })
    .click();
  await page
    .getByRole("textbox", { name: "Tên bước" })
    .fill("Đọc phiếu lấy cây");
  await page.getByRole("heading", { name: "Các bước" }).click();
  await expect(
    page.getByText("Đọc phiếu lấy cây", { exact: true }).first(),
  ).toBeVisible();

  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Xuất SVG" }).click();
  expect((await download).suggestedFilename()).toBe("bpmn.svg");
  await page.getByRole("link", { name: "Sang phòng vẽ lưu đồ" }).click();
  await expect(
    page.getByRole("heading", { name: "Phòng vẽ lưu đồ" }),
  ).toBeVisible();
  await expect(
    page.getByText("Đọc phiếu lấy cây", { exact: true }),
  ).toHaveCount(0);

  await page.getByRole("link", { name: "Sang phòng vẽ BPMN" }).click();
  await page.reload();
  await expect(
    page.getByText("Đọc phiếu lấy cây", { exact: true }).first(),
  ).toBeVisible();
});

test("BPMN messages persist and require separate participants", async ({
  page,
}) => {
  await page.goto("/#/bpmn");
  await page.getByRole("button", { name: "Nạp mẫu phối hợp giao cây" }).click();
  await expect(
    page.locator("summary").filter({ hasText: /^Nhà vườn Trúc Mộc$/ }),
  ).toBeVisible();
  await expect(
    page.locator("summary").filter({ hasText: /^Bên giao cây$/ }),
  ).toBeVisible();
  await page.getByLabel("Loại luồng").selectOption("message");
  await page.getByLabel("Từ bước").selectOption("lookup");
  await page.getByLabel("Đến bước").selectOption("send");
  await page.getByLabel("Tên thông điệp").fill("Nối nhầm");
  await page.getByRole("button", { name: "Thêm đường nối" }).click();
  await expect(
    page.getByText("Luồng thông điệp phải nối hai pool khác nhau.", {
      exact: false,
    }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByText("Luồng thông điệp phải nối hai pool khác nhau.", {
      exact: false,
    }),
  ).toBeVisible();
});

test("switching languages updates titles and explanations without moving the lesson", async ({
  page,
}) => {
  await page.goto("/#/classroom/it-01");
  await page.getByRole("button", { name: "Bài giảng", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Phần mềm là gì?" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "What is software?" }),
  ).toHaveCount(0);

  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(
    page.getByRole("heading", { name: "Lecture", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Physical parts of a computing device that you can touch."),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Phần mềm là gì?" }),
  ).toHaveCount(0);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Lecture", exact: true }),
  ).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("the sequence correction orders payment before the ticket and persists", async ({
  page,
}) => {
  await page.goto("/#/classroom/system-07?preview=1");
  await page
    .getByRole("link", { name: "Mở phòng vẽ trình tự", exact: true })
    .click();
  await page.getByRole("button", { name: "Nạp bài sửa sơ đồ" }).click();
  const warning = page.getByText(
    "Trong mẫu đặt vé, cần kết quả thanh toán trước khi gửi vé.",
  );
  await expect(warning).toBeVisible();
  const ticket = page
    .locator("details")
    .filter({ has: page.locator("summary").filter({ hasText: /Vé M24/ }) });
  await ticket.locator("summary").click();
  await ticket.getByRole("button", { name: "Đưa xuống" }).click();
  await expect(warning).toHaveCount(0);
  await page.reload();
  await expect(
    page.locator("summary").filter({ hasText: /^4\. Vé M24/ }),
  ).toBeVisible();
});

test("the ERD lab restores a corrected composite reference after reload", async ({
  page,
}) => {
  await page.goto("/#/classroom/system-10?preview=1");
  await page
    .getByRole("link", { name: "Mở phòng thực hành ERD", exact: true })
    .click();
  await page.getByRole("button", { name: "Nạp bài sửa sơ đồ" }).click();
  const warning = page.getByText(/Vé cần trỏ bắt buộc tới đúng cặp suất–ghế/);
  await expect(warning).toBeVisible();
  await page
    .getByRole("listitem")
    .filter({ hasText: /^Vé \(0\.\.\*\) → Ghế \(1\)/ })
    .getByRole("button", { name: "Xóa tham chiếu" })
    .click();
  await page.getByLabel("Thực thể chứa khóa ngoại").selectOption("ticket");
  await page
    .getByLabel("Thực thể được tham chiếu")
    .selectOption("screening-seat");
  await page
    .getByLabel(/Cột nguồn cho khóa đích: .*\.screening_id/)
    .selectOption("ticket-screening");
  await page
    .getByLabel(/Cột nguồn cho khóa đích: .*\.seat_id/)
    .selectOption("ticket-seat");
  await page.getByRole("button", { name: "Thêm tham chiếu" }).click();
  await expect(warning).toHaveCount(0);
  await page.reload();
  await expect(
    page.getByText("Vé (0..*) → Ghế theo suất (1)", { exact: true }),
  ).toBeVisible();
});

test("a Level 8 lesson opens its editable template and keeps the draft offline", async ({
  page,
  context,
}) => {
  await page.goto("/#/classroom/doc-04?preview=1");
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(
    page.getByRole("link", { name: /Decision Table Testing/ }),
  ).toHaveAttribute("href", /istqb\.org/);
  await page
    .getByRole("link", { name: "Open the decision-table template" })
    .click();
  await expect(page).toHaveURL(/#\/documents\?template=decision-table$/);
  await expect(
    page.getByRole("combobox", { name: "Document template" }),
  ).toHaveValue("decision-table");
  await expect(page.getByRole("table").getByRole("row")).toHaveCount(5);
  await page.getByRole("button", { name: "Insert template headings" }).click();
  const draft = page.getByRole("textbox", {
    name: "Your document · autosaved",
  });
  await expect(draft).toHaveValue(/Condition rows/);
  await draft.fill("BR-R04: Unknown validity stays Pending pickup.");
  await draft.blur();
  await page.reload();
  await expect(draft).toHaveValue(
    "BR-R04: Unknown validity stays Pending pickup.",
  );
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await context.setOffline(true);
  await page.reload();
  await expect(draft).toHaveValue(
    "BR-R04: Unknown validity stays Pending pickup.",
  );
});

test("the documentation exam retries with a different scenario set", async ({
  page,
}) => {
  await page.goto("/#/exams");
  await page.getByRole("button", { name: "Switch to English" }).click();
  await page
    .getByRole("combobox", { name: "Choose an exam" })
    .selectOption("8");
  await expect(page.getByText(/Form A · 7 questions/)).toBeVisible();
  for (const question of await page.locator("fieldset").all()) {
    await question.getByRole("radio").first().check();
  }
  await page.getByRole("button", { name: "Submit answers" }).click();
  await expect(page.getByRole("heading", { name: /42%/ })).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Review · Compare SRS and FRD/ }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Try the other form" }).click();
  await expect(page.getByText(/Form B · 7 questions/)).toBeVisible();
  await expect(
    page.getByText(/A cinema pilots showtime reminders/),
  ).toBeVisible();
});

test("the API lab downloads an offline documentation sample", async ({
  page,
}) => {
  await page.goto("/#/classroom/tech-05?preview=1");
  await page.getByRole("link", { name: "Tải đặc tả trong phòng API" }).click();
  await page
    .locator("summary")
    .filter({ hasText: /^Tải mẫu OpenAPI$/ })
    .click();
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Tải mẫu OpenAPI" }).click();
  expect((await download).suggestedFilename()).toBe(
    "ba-with-love-openapi.json",
  );
  await page.getByLabel("Cách gửi (method)").selectOption("POST");
  await page.getByLabel("Đường dẫn").fill("/orders");
  await page.getByLabel("Authorization").fill("Bearer demo-tea");
  const body = page.locator("textarea");
  await body.fill('{"itemId":"tea-01","quantity":10}');
  await page.getByRole("button", { name: "Gửi thử" }).click();
  await expect(
    page.getByRole("heading", { name: "Phản hồi · 201" }),
  ).toBeVisible();
  await body.fill('{"itemId":"tea-01","quantity":11}');
  await page.getByRole("button", { name: "Gửi thử" }).click();
  await expect(
    page.getByRole("heading", { name: "Phản hồi · 422" }),
  ).toBeVisible();
});

test("the SQL lab runs SQLite offline and checks the pending exercise", async ({
  page,
  context,
}) => {
  await page.goto("/#/classroom/tech-09?preview=1");
  await page.getByRole("link", { name: "Mở phòng SQL" }).click();
  await expect(
    page.getByRole("heading", { name: "Phòng thực hành SQL" }),
  ).toBeVisible();
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller)
      await new Promise<void>((resolve) =>
        navigator.serviceWorker.addEventListener(
          "controllerchange",
          () => resolve(),
          { once: true },
        ),
      );
  });
  await context.setOffline(true);
  const editor = page.getByRole("textbox", { name: "Câu truy vấn SQL" });
  const run = page.getByRole("button", { name: "Chạy câu truy vấn" });
  await editor.fill(
    "SELECT booking_id, starts_at FROM bookings WHERE status = 'pending'",
  );
  await run.click();
  await expect(page.getByText("Kết quả khớp với bài luyện.")).toBeVisible();
  const table = page.getByRole("table", { name: "Kết quả truy vấn" });
  await expect(table.getByText("B017")).toBeVisible();
  await expect(table.getByText("B019")).toBeVisible();
  await expect(table.getByText("B018")).toHaveCount(0);
  await editor.fill(
    "SELECT booking_id FROM bookings WHERE status = 'pending' AND customer_id = 'C001'",
  );
  await run.click();
  await expect(table.getByText("B017")).toBeVisible();
  await expect(table.getByText("B019")).toHaveCount(0);
  await editor.fill("DELETE FROM bookings");
  await run.click();
  await expect(
    page.getByText(/Hãy nhập một câu truy vấn đọc dữ liệu/),
  ).toBeVisible();
  await page.getByRole("button", { name: "Đặt lại bài SQL" }).click();
  await run.click();
  await expect(table.getByText("B018")).toBeVisible();
  await page
    .getByRole("combobox", { name: "Chọn bài SQL" })
    .selectOption("totals");
  const grouping =
    "SELECT status, COUNT(*) AS total FROM bookings GROUP BY status ORDER BY total";
  await editor.fill(grouping + " ASC, status ASC");
  await run.click();
  await expect(page.getByText(/Kết quả chưa khớp/)).toBeVisible();
  await editor.fill(grouping + " DESC, status ASC");
  await run.click();
  await expect(page.getByText("Kết quả khớp với bài luyện.")).toBeVisible();
  await expect(table.getByRole("row").nth(1)).toHaveText("pending2");
  await page
    .getByRole("combobox", { name: "Chọn bài SQL" })
    .selectOption("join");
  const join =
    "SELECT c.name, b.booking_id FROM customers c LEFT JOIN bookings b ON c.customer_id = b.customer_id";
  await editor.fill(join + " WHERE b.status = 'pending'");
  await run.click();
  await expect(page.getByText(/Kết quả chưa khớp/)).toBeVisible();
  await expect(table.getByText("Hà")).toHaveCount(0);
  await editor.fill(join + " AND b.status = 'pending'");
  await run.click();
  await expect(page.getByText("Kết quả khớp với bài luyện.")).toBeVisible();
  await expect(
    table.getByRole("row").filter({ hasText: "Hà" }).getByText("NULL"),
  ).toBeVisible();
});

test("the UX prototype practice links to a lab and the UX exam offers two forms", async ({
  page,
}) => {
  await page.goto("/#/classroom/ux-07?preview=1");
  await expect(
    page.getByRole("link", { name: /Connect your prototype/ }).first(),
  ).toHaveAttribute("href", /help\.figma\.com/);
  await page
    .getByRole("link", { name: "Vẽ luồng thay thế trong phòng lưu đồ" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Phòng vẽ lưu đồ" }),
  ).toBeVisible();
  await page.goto("/#/exams");
  await page.getByRole("button", { name: "Switch to English" }).click();
  await page
    .getByRole("combobox", { name: "Choose an exam" })
    .selectOption("10");
  await expect(page.getByText("Form A · 6 questions")).toBeVisible();
  for (const question of await page.locator("fieldset").all()) {
    await question.getByRole("radio").first().check();
  }
  await page.getByRole("button", { name: "Submit answers" }).click();
  await expect(page.getByRole("heading", { name: /33%/ })).toBeVisible();
  await page.getByRole("button", { name: "Try the other form" }).click();
  await expect(page.getByText("Form B · 6 questions")).toBeVisible();
  await expect(
    page.getByText(/first-time users of a pickup locker/),
  ).toBeVisible();
});

test("Level 11 connects release notes to two distinct exam forms", async ({
  page,
}) => {
  await page.goto("/#/classroom/test-09?preview=1");
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(
    page.getByRole("link", { name: /Safe Deployment Practices/ }).first(),
  ).toHaveAttribute("href", /learn\.microsoft\.com/);
  await page
    .getByRole("link", { name: "Open the release decision template" })
    .click();
  await expect(
    page.getByRole("combobox", { name: "Document template" }),
  ).toHaveValue("release-decision");

  await page.goto("/#/exams");
  await page
    .getByRole("combobox", { name: "Choose an exam" })
    .selectOption("11");
  await expect(page.getByText("Form A · 8 questions")).toBeVisible();
  await expect(
    page.getByText(/A cinema clerk says seats are held/),
  ).toBeVisible();
  for (const [index, question] of (
    await page.locator("fieldset").all()
  ).entries()) {
    await question
      .getByRole("radio")
      .nth(index % 3)
      .check();
  }
  await page.getByRole("button", { name: "Submit answers" }).click();
  await expect(page.getByRole("heading", { name: /100%/ })).toBeVisible();
  await page.getByRole("button", { name: "Try the other form" }).click();
  await expect(page.getByText("Form B · 8 questions")).toBeVisible();
  await expect(
    page.getByText(/A pickup locker loses its connection/),
  ).toBeVisible();
});

test("the Mộc Miên lesson opens a branching interview and retains the Trà Mây scenario", async ({
  page,
}) => {
  await page.goto("/#/classroom/project-03?preview=1");
  await page.getByRole("link", { name: "Thử phỏng vấn ở Mộc Miên" }).click();
  await expect(page.getByLabel("Tình huống phỏng vấn")).toHaveValue("moc-mien");
  await page
    .getByRole("button", { name: /Đề nghị xác nhận mọi lịch ngay/ })
    .click();
  await expect(page.getByText(/không còn thợ làm nối móng/)).toBeVisible();
  await page.getByRole("button", { name: "Bắt đầu lại", exact: true }).click();
  await page.getByRole("button", { name: /Hỏi Hà về lần nhận/ }).click();
  await page.getByRole("button", { name: "Switch to English" }).click();
  await page.getByRole("button", { name: "Continue interviewing" }).click();
  await page.getByRole("button", { name: /Ask Mai who owns requests/ }).click();
  await page.getByRole("button", { name: "Continue interviewing" }).click();
  await expect(
    page.getByRole("heading", { name: "Mai · Reception" }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: /Have the next shift accept ownership/ })
    .click();
  await page.getByRole("button", { name: "Continue interviewing" }).click();
  await page.getByRole("button", { name: /Draft distinct messages/ }).click();
  await expect(page.getByText(/Record MM-Q03 as pending/)).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Return to the conflict analysis lesson" }),
  ).toHaveAttribute("href", /classroom\/project-03/);
  await page.getByLabel("Interview scenario").selectOption("tra-may");
  await expect(
    page.getByRole("heading", { name: "Hương · Shop owner" }),
  ).toBeVisible();
});

test("the Mộc Miên handoff opens a bilingual clarification log and saves its draft", async ({
  page,
}) => {
  await page.goto("/#/classroom/project-06?preview=1");
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(
    page.getByRole("link", { name: /Link Jira work items/ }).first(),
  ).toHaveAttribute("href", /support\.atlassian\.com/);
  await page.getByRole("link", { name: "Open the clarification log" }).click();
  await expect(
    page.getByRole("combobox", { name: "Document template" }),
  ).toHaveValue("clarification-log");
  await expect(page.getByText(/processing time counts/)).toBeVisible();
  await page.getByRole("button", { name: "Insert template headings" }).click();
  const draft = page.getByRole("textbox", {
    name: "Your document · autosaved",
  });
  await expect(draft).toHaveValue(/Resolution, decision basis and authority/);
  const entry = "MM-Q04: 17:50:01 exceeds the cutoff; release capacity.";
  await draft.fill(entry);
  await draft.blur();
  await page.reload();
  await expect(draft).toHaveValue(entry);
});

test("Mộc Miên project drafts remain separate from Trà Mây and export as a portfolio", async ({
  page,
}) => {
  await page.goto("/#/cases");
  const project = page.getByLabel("Chọn dự án");
  await expect(project).toHaveValue("tra-may");
  await page
    .locator("section")
    .filter({ has: page.getByRole("heading", { name: "Bài tập dự án" }) })
    .locator("summary")
    .first()
    .click();
  const draft = page.getByRole("textbox", { name: "Bài làm của bạn" });
  await draft.fill("Trà Mây · bản nháp cũ");
  await draft.blur();
  await project.selectOption("moc-mien");
  await page.getByText(/Bản khởi động và bằng chứng/).click();
  await expect(draft).toHaveValue("");
  const content = "MM-D01: khảo sát trong hai buổi.";
  await draft.fill(content);
  await draft.blur();
  await page.reload();
  await page.getByText(/Bản khởi động và bằng chứng/).click();
  await expect(draft).toHaveValue(content);
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Tải bài làm .md" }).click();
  const portfolio = await downloadPromise;
  expect(portfolio.suggestedFilename()).toBe("moc-mien-portfolio.md");
  const markdown = await readFile(await portfolio.path(), "utf8");
  expect(markdown).toContain(content);
  expect(markdown).not.toContain("Trà Mây · bản nháp cũ");
  await project.selectOption("tra-may");
  await page
    .locator("section")
    .filter({ has: page.getByRole("heading", { name: "Bài tập dự án" }) })
    .locator("summary")
    .first()
    .click();
  await expect(draft).toHaveValue("Trà Mây · bản nháp cũ");
});

test("Level 12 scores a project exam and offers different evidence scenarios on retry", async ({
  page,
}) => {
  await page.goto("/#/exams");
  await page.getByRole("button", { name: "Switch to English" }).click();
  await page
    .getByRole("combobox", { name: "Choose an exam" })
    .selectOption("12");
  await expect(page.getByText("Form A · 8 questions")).toBeVisible();
  const answers = [1, 0, 2, 0, 1, 2, 1, 0];
  for (const [index, question] of (
    await page.locator("fieldset").all()
  ).entries()) {
    await question.getByRole("radio").nth(answers[index]).check();
  }
  await page.getByRole("button", { name: "Submit answers" }).click();
  await expect(page.getByRole("heading", { name: /100%/ })).toBeVisible();
  await page.getByRole("button", { name: "Try the other form" }).click();
  await expect(page.getByText("Form B · 8 questions")).toBeVisible();
  await expect(page.getByText(/warehouse stock is unverified/)).toBeVisible();
});

test("the advanced risk lesson opens its cited template and saves a draft offline", async ({
  page,
  context,
}) => {
  await page.goto("/#/classroom/advanced-04?preview=1");
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(
    page.getByRole("link", { name: /The Orange Book/ }).first(),
  ).toHaveAttribute("href", /gov\.uk\/government\/publications\/orange-book/);
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
  await context.setOffline(true);
  await page.reload();
  await page.getByRole("link", { name: "Open the risk register" }).click();
  await expect(
    page.getByRole("combobox", { name: "Document template" }),
  ).toHaveValue("risk-register");
  await page.getByRole("button", { name: "Insert template headings" }).click();
  const draft = page.getByRole("textbox", {
    name: "Your document · autosaved",
  });
  await expect(draft).toHaveValue(/Indicator, thresholds and monitoring owner/);
  await draft.fill("MS-R01: pause the affected copy after two minutes.");
  await draft.blur();
  await page.reload();
  await expect(draft).toHaveValue(
    "MS-R01: pause the affected copy after two minutes.",
  );
});

test("the advanced investment lesson opens the bilingual sensitivity example", async ({
  page,
}) => {
  await page.goto("/#/classroom/advanced-05?preview=1");
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(
    page.getByRole("link", { name: /The Green Book 2026/ }).first(),
  ).toHaveAttribute(
    "href",
    /gov\.uk\/government\/publications\/the-green-book/,
  );
  await page
    .getByRole("link", { name: "Open the investment case template" })
    .click();
  await expect(
    page.getByRole("combobox", { name: "Document template" }),
  ).toHaveValue("investment-case");
  const downside = page.getByRole("row", { name: /B · Downside/ });
  await expect(
    downside.getByRole("cell", { name: "−6", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Chuyển sang tiếng Việt" }).click();
  await expect(
    page
      .getByRole("row", { name: /B · Kịch bản thấp/ })
      .getByRole("cell", { name: "1,5", exact: true }),
  ).toBeVisible();
});

test("Level 13 offers advanced metadata, a readiness template and two exam forms", async ({
  page,
}) => {
  await page.goto("/#/classroom/advanced-10?preview=1");
  await expect(page.getByText(/32 phút · Nâng cao/)).toBeVisible();
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(page.getByText(/32 min · Advanced/)).toBeVisible();
  await page
    .getByRole("link", { name: "Open the transition readiness template" })
    .click();
  await expect(
    page.getByRole("combobox", { name: "Document template" }),
  ).toHaveValue("transition-readiness");
  await page.goto("/#/exams");
  await page
    .getByRole("combobox", { name: "Choose an exam" })
    .selectOption("13");
  await expect(page.getByText("Form A · 8 questions")).toBeVisible();
  const answers = [1, 0, 2, 0, 1, 2, 1, 0];
  for (const [index, question] of (
    await page.locator("fieldset").all()
  ).entries()) {
    await question.getByRole("radio").nth(answers[index]).check();
  }
  await page.getByRole("button", { name: "Submit answers" }).click();
  await expect(page.getByRole("heading", { name: /100%/ })).toBeVisible();
  await page.getByRole("button", { name: "Try the other form" }).click();
  await expect(page.getByText("Form B · 8 questions")).toBeVisible();
  await expect(
    page.getByText(/Two teams cannot agree on night coverage/),
  ).toBeVisible();
});

test("the STAR lesson opens its interview topic and restores the learner's draft", async ({
  page,
}) => {
  await page.goto("/#/classroom/career-04?preview=1");
  await page.getByRole("button", { name: "Switch to English" }).click();
  await page.getByRole("link", { name: "Practice the STAR question" }).click();
  await expect(page.getByRole("combobox", { name: "Topic" })).toHaveValue(
    "career-04",
  );
  await expect(
    page.getByRole("heading", { name: /Tell me about a time you clarified/ }),
  ).toBeVisible();
  const answer = page.getByRole("textbox", { name: "Your answer" });
  await expect(page.getByText("Read the model answer")).toHaveCount(0);
  await answer.fill("I reconciled the two messages against the room roster.");
  await answer.blur();
  await page.reload();
  await expect(answer).toHaveValue(
    "I reconciled the two messages against the room roster.",
  );
  await page.getByText("Read the model answer").click();
  await expect(
    page.getByText(/two peers distinguished the messages/),
  ).toBeVisible();
});

test("English email lesson links its source and opens the editable clarification log", async ({
  page,
}) => {
  await page.goto("/#/classroom/career-07?preview=1");
  const source = page.getByRole("link", {
    name: /British Council LearnEnglish · Unit 7/,
  });
  await expect(source).toBeVisible();
  await expect(source).toHaveAttribute(
    "href",
    "https://learnenglish.britishcouncil.org/free-resources/business/english-emails/unit-7-organising-your-writing",
  );
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(source).toBeVisible();
  await page.getByRole("link", { name: "Open the clarification log" }).click();
  await expect(page).toHaveURL(/\/documents\?template=clarification-log$/);
  await expect(page.getByRole("textbox").first()).toBeEditable();
});

test("the Đèn Giấy capstone connects discovery evidence, interview and offline portfolio", async ({
  page,
  context,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#/classroom/career-09?preview=1");
  await page.getByRole("link", { name: "Mở dự án Đèn Giấy" }).click();
  await expect(
    page.getByRole("heading", { name: /Đặt vé rạp Đèn Giấy/ }),
  ).toBeVisible();
  await page.getByText("E02 và E03 · Mẩu bằng chứng").click();
  await expect(page.getByText(/T071-W/)).toBeVisible();
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(page.getByText("E02 and E03 · Evidence samples")).toBeVisible();
  await page.getByRole("link", { name: "Interview the capstone team" }).click();
  await expect(page.getByRole("combobox")).toHaveValue("den-giay");
  await page.getByRole("button", { name: /reconcile one collision/ }).click();
  await page.getByRole("button", { name: "Continue interviewing" }).click();
  await page
    .getByRole("button", { name: /When do you update the sheet/ })
    .click();
  await page.getByRole("button", { name: "Continue interviewing" }).click();
  await page.getByRole("button", { name: /Confirm customer wording/ }).click();
  await page
    .getByRole("link", { name: "Return to the capstone brief" })
    .click();
  await page.getByText("1. Collect evidence and frame the project").click();
  await expect(page.getByText("Model answer and rubric")).toHaveCount(0);
  const draft = page.getByRole("textbox", { name: "Your draft" });
  await draft.fill(
    "E02: verify one screening-seat group with two issued tickets.",
  );
  await draft.blur();
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await context.setOffline(true);
  await page.reload();
  await page.getByText("1. Collect evidence and frame the project").click();
  await expect(draft).toHaveValue(/E02: verify/);
  const exported = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Export portfolio drafts (.md)" })
    .click();
  const portfolio = await exported;
  expect(portfolio.suggestedFilename()).toBe("den-giay-portfolio.md");
  expect(await readFile(await portfolio.path(), "utf8")).toContain(
    "E02: verify",
  );
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390);
});

test("the capstone modeling lesson links the cited BPMN practice and the project draft", async ({
  page,
}) => {
  await page.goto("/#/classroom/career-10?preview=1");
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(
    page.getByRole("link", { name: /IIBA · .*Specify and Model/ }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Open the BPMN Lab", exact: true })
    .click();
  await expect(page).toHaveURL(/#\/bpmn$/);
  await expect(
    page.getByRole("heading", { level: 1, name: /BPMN/ }),
  ).toBeVisible();
  await page.goBack();
  await page.getByRole("link", { name: "Open Đèn Giấy assignment 2" }).click();
  await expect(page).toHaveURL(/assignment=model$/);
  await expect(
    page.getByRole("textbox", { name: "Your draft" }),
  ).toBeEditable();
});

test("the final capstone lessons open delivery and defense drafts and the career exam retries with a fresh form", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#/classroom/career-11?preview=1");
  await page.getByRole("link", { name: "Mở mục 3 dự án Đèn Giấy" }).click();
  await expect(page).toHaveURL(/assignment=delivery$/);
  await expect(
    page.getByRole("textbox", { name: "Bài làm của bạn" }),
  ).toBeVisible();
  await page.goto("/#/classroom/career-12?preview=1");
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(
    page.getByRole("heading", { name: "Lesson sources" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Open Đèn Giấy assignment 4" }).click();
  await expect(page).toHaveURL(/assignment=defense$/);
  await expect(page.getByRole("textbox", { name: "Your draft" })).toBeVisible();
  await page.goto("/#/exams");
  await page.getByRole("combobox").selectOption("14");
  await expect(page.getByText("Form A · 8 questions")).toBeVisible();
  const answers = [1, 0, 2, 0, 1, 2, 0, 1];
  const items = page.locator("fieldset");
  await expect(items).toHaveCount(8);
  for (const [index, choice] of answers.entries())
    await items.nth(index).getByRole("radio").nth(choice).check();
  await page.getByRole("button", { name: "Submit answers" }).click();
  await expect(page.getByRole("heading", { name: /100%/ })).toBeVisible();
  await page.getByRole("button", { name: "Try the other form" }).click();
  await expect(page.getByText("Form B · 8 questions")).toBeVisible();
  await expect(
    page.getByText(/A candidate writes about a fictional tour-booking project/),
  ).toBeVisible();
});

test("the final exam covers a new attempt, offers remediation and records only eligible scores", async ({
  page,
  context,
}) => {
  await page.goto("/#/exams?exam=final");
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(
    page.getByRole("heading", { name: "Comprehensive final exam" }),
  ).toBeVisible();
  await expect(
    page.getByRole("combobox", { name: "Choose an exam" }),
  ).toHaveValue("final");
  await expect(page.getByText("Form A · 15 questions")).toBeVisible();
  const items = page.locator("fieldset");
  const submit = page.getByRole("button", { name: "Submit answers" });
  const firstCorrect = [0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2];
  for (const [index, choice] of firstCorrect.entries())
    await items
      .nth(index)
      .getByRole("radio")
      .nth((choice + 1) % 3)
      .check();
  await submit.click();
  await expect(
    page.getByRole("heading", { name: /0% · Review recommended/ }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /Review · APIs/ })).toBeVisible();
  await expect(page.getByText(/Best verified score/)).toHaveCount(0);
  await page.getByRole("button", { name: "Try the other form" }).click();
  await expect(page.getByText("Form B · 15 questions")).toBeVisible();
  await expect(
    page.getByText(/five computers show loan schedules/),
  ).toBeVisible();

  const catalog = JSON.parse(
    await readFile("src/content/lessons.vi.json", "utf8"),
  ) as { id: string }[];
  const progress = Object.fromEntries(
    catalog.map(({ id }) => [
      id,
      {
        step: 9,
        visited: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
        note: "",
        bookmark: false,
        highlight: false,
        best: 80,
        drafts: {},
        answers: [],
      },
    ]),
  );
  await page.goto("/#/backup");
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByLabel("Choose a backup file to restore").setInputFiles({
    name: "mastered-lessons.json",
    mimeType: "application/json",
    buffer: Buffer.from(
      JSON.stringify({
        version: 1,
        name: "QA",
        welcome: "",
        theme: "light",
        textSize: 18,
        last: "career-12",
        browse: false,
        reviews: {},
        customCards: [],
        favorites: [],
        drafts: {},
        activity: [],
        progress,
      }),
    ),
  });
  await expect(page.getByRole("status")).toHaveText("Backup restored.");
  await page.goto("/#/exams?exam=final");
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await context.setOffline(true);
  await page.reload();
  for (const [index, choice] of firstCorrect.entries())
    await items.nth(index).getByRole("radio").nth(choice).check();
  await submit.click();
  await expect(page.getByRole("heading", { name: /100%/ })).toBeVisible();
  await expect(page.getByText("Best verified score · 100%")).toBeVisible();
  await page.reload();
  await expect(page.getByText("Best verified score · 100%")).toBeVisible();
});

test("the mint journey shows fifteen stops, supports keyboard preview, and keeps the resume point", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#/roadmap");
  await expect(page.locator(".journey-stage")).toHaveCount(15);
  await expect(page.locator(".journey-rabbit")).toBeVisible();
  await page.getByRole("button", { name: "Switch to English" }).click();
  const current = page.locator('.journey-card[aria-current="step"]');
  await expect(current).toHaveCount(1);
  await expect(current).toContainText("You are here");
  await current.locator("summary").focus();
  await page.keyboard.press("Enter");
  const preview = current.getByRole("link", {
    name: "Preview · Websites and mobile applications",
  });
  await expect(preview).toBeVisible();
  await preview.click();
  await expect(page).toHaveURL(/classroom\/it-02\?preview=1$/);
  await expect(page.getByText(/Preview mode/)).toBeVisible();
  await page.goto("/#/roadmap");
  await page.getByRole("link", { name: "Continue learning" }).click();
  await expect(page).toHaveURL(/classroom\/it-01$/);
});

test("Bếp Mùa connects bilingual evidence, three simulations and an isolated offline portfolio", async ({
  page,
  context,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/#/classroom/doc-06?preview=1");
  await page.getByRole("link", { name: "Viết tiêu chí tại Bếp Mùa" }).click();
  await expect(page).toHaveURL(/project=bep-mua&assignment=model$/);
  await expect(
    page.getByRole("heading", { name: "Gọi món tại nhà hàng Bếp Mùa" }),
  ).toBeVisible();
  await expect(
    page.getByRole("textbox", { name: "Bài làm của bạn" }),
  ).toBeVisible();
  await page.getByText("B02 · Bằng chứng từ quầy và bếp").click();
  await expect(page.getByText(/18:47:43/)).toContainText("bỏ hành");
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(page.getByText(/18:47:43/)).toContainText("no onion");
  await page.getByText("Project sources").click();
  await expect(page.getByRole("link", { name: /OMG · BPMN/ })).toHaveAttribute(
    "href",
    /omg\.org/,
  );
  await expect(
    page.getByRole("navigation", { name: "Related lessons" }).getByRole("link"),
  ).toHaveCount(3);

  await page
    .getByRole("link", { name: /Trace an incorrect kitchen ticket/ })
    .click();
  await page
    .getByRole("button", { name: /Show me the kitchen ticket/ })
    .click();
  await page.getByRole("button", { name: "Continue interviewing" }).click();
  await page.getByRole("button", { name: /who can accept an edit/ }).click();
  await expect(page.getByText(/approves a remake/)).toBeVisible();
  await page.getByRole("button", { name: "Continue interviewing" }).click();
  await page
    .getByRole("button", { name: /Separate the guest-reported concern/ })
    .click();
  await page.getByRole("link", { name: "Write the discovery brief" }).click();

  await page.getByRole("link", { name: /Cancel an accepted dish/ }).click();
  await page.getByRole("button", { name: /Check line state/ }).click();
  await page.getByRole("button", { name: "Continue interviewing" }).click();
  await page
    .getByRole("button", { name: /Write both cooking-state tests/ })
    .click();
  await expect(page.getByText(/one waste record/)).toBeVisible();
  await page
    .getByRole("link", { name: "Return to the rules assignment" })
    .click();

  await page.getByRole("link", { name: /Request for instant edits/ }).click();
  await page.getByRole("button", { name: /Keep it pending/ }).click();
  await page.getByRole("button", { name: "Continue interviewing" }).click();
  await page.getByRole("button", { name: /Pilot only pre-cook edits/ }).click();
  await page
    .getByRole("link", { name: "Return to the trial handover" })
    .click();
  await expect(page).toHaveURL(/project=bep-mua&assignment=delivery$/);
  const draft = page.getByRole("textbox", { name: "Your draft" });
  const answer =
    "UT-03: replay AC-46 and reconcile one waste entry before reopening.";
  await draft.fill(answer);
  await draft.blur();
  await expect(page.getByText("Model answer and rubric")).toBeVisible();
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await context.setOffline(true);
  await page.reload();
  await expect(draft).toHaveValue(answer);
  const exported = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Export portfolio drafts (.md)" })
    .click();
  const portfolio = await exported;
  expect(portfolio.suggestedFilename()).toBe("bep-mua-portfolio.md");
  expect(await readFile(await portfolio.path(), "utf8")).toContain(answer);
  await page
    .getByRole("combobox", { name: "Choose a project" })
    .selectOption("den-giay");
  await expect(
    page.getByRole("button", { name: "Export portfolio drafts (.md)" }),
  ).toBeDisabled();
  await page.goto("/#/cases?project=bep-mua&assignment=delivery");
  await expect(draft).toHaveValue(answer);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(375);
});

test("Lụa Hè connects the ERD lesson to parcel-level return rules and exports an isolated offline draft", async ({
  page,
  context,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#/classroom/system-10?preview=1");
  await page.getByRole("link", { name: "Mở bài mô hình Lụa Hè" }).click();
  await expect(page).toHaveURL(/project=lua-he&assignment=model$/);
  await page.getByText(/L01–L04 · Bằng chứng/).click();
  await expect(page.getByText(/09:12 ngày 03\/06/)).toContainText("P21A");
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(page.getByText(/09:12 on 3 June/)).toContainText("P21A");
  await page.getByRole("link", { name: /One order, two parcels/ }).click();
  await page.getByRole("button", { name: /Match parcel records/ }).click();
  await page.getByRole("button", { name: "Continue interviewing" }).click();
  await page.getByRole("button", { name: /Use line-level delivery/ }).click();
  await expect(page.getByText(/23:59:59 on the last day/)).toBeVisible();
  await page
    .getByRole("link", { name: "Return to the state-modeling assignment" })
    .click();
  const draft = page.getByRole("textbox", { name: "Your draft" });
  await draft.fill(
    "L02 / 21A and 21B require separate delivery and return dates.",
  );
  await draft.blur();
  await page.getByText("Model answer and rubric").click();
  await expect(page.getByText(/Deadlines are 10 June for 21A/)).toBeVisible();
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await context.setOffline(true);
  await page.reload();
  await expect(draft).toHaveValue(/L02 \/ 21A and 21B/);
  const download = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Export portfolio drafts (.md)" })
    .click();
  const portfolio = await download;
  expect(portfolio.suggestedFilename()).toBe("lua-he-portfolio.md");
  expect(await readFile(await portfolio.path(), "utf8")).toContain(
    "21A and 21B",
  );
  await page
    .getByRole("combobox", { name: "Choose a project" })
    .selectOption("bep-mua");
  await expect(
    page.getByRole("button", { name: "Export portfolio drafts (.md)" }),
  ).toBeDisabled();
});

test("Mây Dốc links lessons and reservations evidence to a separate offline portfolio", async ({
  page,
  context,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#/classroom/system-08?preview=1");
  await page.getByRole("link", { name: "Mở bài mô hình Mây Dốc" }).click();
  await expect(page).toHaveURL(/project=may-doc&assignment=model$/);
  await page.getByText("H01–H04 · Sổ phòng, đặt chỗ và dấu giờ").click();
  await expect(page.getByText(/Khách H30 xin nhận/)).toContainText(
    "206 ngừng bán",
  );
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(page.getByText(/H30 requests check-in/)).toContainText(
    "206 out of service",
  );
  await page
    .getByRole("link", { name: /Is there a room for both nights/ })
    .click();
  await page
    .getByRole("button", { name: /Compare available room IDs/ })
    .click();
  await page.getByRole("button", { name: "Continue interviewing" }).click();
  await page.getByRole("button", { name: /Intersect room sets/ }).click();
  await expect(
    page.getByText(/An empty intersection creates no partial hold/),
  ).toBeVisible();
  await page.getByRole("link", { name: "Model the stay dates" }).click();
  const draft = page.getByRole("textbox", { name: "Your draft" });
  await draft.fill("H30: empty intersection between {205} and {204,206}.");
  await draft.blur();
  await page.getByText("Model answer and rubric").click();
  await expect(
    page.getByText(/Free sets are \{205\} and \{204,206\}/),
  ).toBeVisible();
  await page.getByRole("link", { name: /Exact cancellation cutoff/ }).click();
  await page
    .getByRole("button", { name: /Verify the approved policy/ })
    .click();
  await page.getByRole("button", { name: "Continue interviewing" }).click();
  await page
    .getByRole("button", { name: /Check the approved extension/ })
    .click();
  await expect(page.getByText(/H51 stays allocated at 22:00/)).toBeVisible();
  await page
    .getByRole("link", { name: "Return to the cancellation rules" })
    .click();
  await expect(page).toHaveURL(/project=may-doc&assignment=rules$/);
  await page.goto("/#/cases?project=may-doc&assignment=model");
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await context.setOffline(true);
  await page.reload();
  await expect(draft).toHaveValue(/H30: empty intersection/);
  const download = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Export portfolio drafts (.md)" })
    .click();
  const portfolio = await download;
  expect(portfolio.suggestedFilename()).toBe("may-doc-portfolio.md");
  expect(await readFile(await portfolio.path(), "utf8")).toContain(
    "H30: empty intersection",
  );
  await page
    .getByRole("combobox", { name: "Choose a project" })
    .selectOption("lua-he");
  await expect(
    page.getByRole("button", { name: "Export portfolio drafts (.md)" }),
  ).toBeDisabled();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390);
});

test("Sơn Trà connects authorization lessons, delegation evidence and an isolated offline draft", async ({
  page,
  context,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#/classroom/tech-13?preview=1");
  await page
    .getByRole("link", { name: "Mở bài mô hình Xưởng Sơn Trà" })
    .click();
  await expect(page).toHaveURL(/project=xuong-son-tra&assignment=model$/);
  await page.getByText("E01–E04 · Hộp hồ sơ mẫu").click();
  await expect(page.getByText(/Quyết định M-17 ký/)).toContainText("08:00");
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(page.getByText(/M-17 was approved/)).toContainText("08:00");
  await page.getByText("Project sources").click();
  await expect(
    page.getByRole("link", { name: "OWASP · Authorization Cheat Sheet" }),
  ).toHaveAttribute("href", /Authorization_Cheat_Sheet/);
  await page
    .getByRole("link", { name: /Approve within delegated scope/ })
    .click();
  await page.getByRole("button", { name: /Check the time window/ }).click();
  await page.getByRole("button", { name: "Continue interviewing" }).click();
  await page.getByRole("button", { name: /Assign P-72 to Mai/ }).click();
  await expect(
    page.getByText(/records the actual actor, delegator/),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Return to delegated approval rules" })
    .click();
  const draft = page.getByRole("textbox", { name: "Your draft" });
  await draft.fill("D-08: deny at 17:00; route P-72 to Mai.");
  await draft.blur();
  await page.getByText("Model answer and rubric").click();
  await expect(page.getByText(/permit at 16:59:59/)).toBeVisible();
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await context.setOffline(true);
  await page.reload();
  await expect(draft).toHaveValue(/deny at 17:00/);
  const downloaded = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Export portfolio drafts (.md)" })
    .click();
  const portfolio = await downloaded;
  expect(portfolio.suggestedFilename()).toBe("xuong-son-tra-portfolio.md");
  expect(await readFile(await portfolio.path(), "utf8")).toContain(
    "route P-72 to Mai",
  );
  await page
    .getByRole("combobox", { name: "Choose a project" })
    .selectOption("may-doc");
  await expect(
    page.getByRole("button", { name: "Export portfolio drafts (.md)" }),
  ).toBeDisabled();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390);
});

test("Gió Khơi connects supplier events to bilingual evidence and an isolated offline portfolio", async ({
  page,
  context,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#/classroom/tech-15?preview=1");
  await page
    .getByRole("link", { name: "Mở bài xử lý bản tin Gió Khơi" })
    .click();
  await expect(page).toHaveURL(/project=gio-khoi&assignment=rules$/);
  await page.getByText("G01–G04 · Vé, sự kiện và lịch liên quan").click();
  await expect(page.getByText(/Bản 43 báo đến/)).toContainText("12:02");
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(page.getByText(/revision 43 changes arrival/)).toContainText(
    "12:02",
  );
  await page
    .getByRole("link", { name: /Supplier updates arrive out of order/ })
    .click();
  await page.getByRole("button", { name: /Compare service ID/ }).click();
  await page.getByRole("button", { name: "Continue interviewing" }).click();
  await page.getByRole("button", { name: /Reuse the incident/ }).click();
  await expect(
    page.getByText(/One revision creates one incident/),
  ).toBeVisible();
  await page.getByRole("link", { name: "Return to update rules" }).click();
  const draft = page.getByRole("textbox", { name: "Your draft" });
  await draft.fill("EVT-43 creates one D21; ignore late revision 42.");
  await draft.blur();
  await page.getByText("Model answer and rubric").click();
  await expect(
    page.getByText(/At exactly 15:00:00 S77 is expired/),
  ).toBeVisible();
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await context.setOffline(true);
  await page.reload();
  await expect(draft).toHaveValue(/ignore late revision 42/);
  const downloaded = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Export portfolio drafts (.md)" })
    .click();
  const portfolio = await downloaded;
  expect(portfolio.suggestedFilename()).toBe("gio-khoi-portfolio.md");
  expect(await readFile(await portfolio.path(), "utf8")).toContain(
    "EVT-43 creates one D21",
  );
  await page
    .getByRole("combobox", { name: "Choose a project" })
    .selectOption("xuong-son-tra");
  await expect(
    page.getByRole("button", { name: "Export portfolio drafts (.md)" }),
  ).toBeDisabled();
});

test("Hạt Dẻ links retry rules to synthetic payment evidence and preserves the project draft offline", async ({
  page,
  context,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#/classroom/tech-15?preview=1");
  await page.getByRole("link", { name: "Mở bài gửi lặp Hạt Dẻ" }).click();
  await expect(page).toHaveURL(/project=vi-hat-de&assignment=rules$/);
  await page.getByText("W01–W04 · Sổ và phản hồi mẫu").click();
  await expect(page.getByText(/K-17 gửi 09:10/)).toContainText("130.000");
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(page.getByText(/K-17 is received/)).toContainText("130,000");
  await page
    .getByRole("link", { name: /Retry after a missing response/ })
    .click();
  await page.getByRole("button", { name: /Match the request ID/ }).click();
  await page.getByRole("button", { name: "Continue interviewing" }).click();
  await page.getByRole("button", { name: /Keep one financial effect/ }).click();
  await expect(page.getByText(/reject conflicting content/)).toBeVisible();
  await page.getByRole("link", { name: "Return to retry rules" }).click();
  const draft = page.getByRole("textbox", { name: "Your draft" });
  await draft.fill("K-17: one hold and one posting; deny a different amount.");
  await draft.blur();
  await page.getByText("Model answer and rubric").click();
  await expect(
    page.getByText(/Repeated EVT-17 yields one posting/),
  ).toBeVisible();
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await context.setOffline(true);
  await page.reload();
  await expect(draft).toHaveValue(/deny a different amount/);
  const downloaded = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Export portfolio drafts (.md)" })
    .click();
  const portfolio = await downloaded;
  expect(portfolio.suggestedFilename()).toBe("vi-hat-de-portfolio.md");
  expect(await readFile(await portfolio.path(), "utf8")).toContain(
    "K-17: one hold",
  );
  await page
    .getByRole("combobox", { name: "Choose a project" })
    .selectOption("gio-khoi");
  await expect(
    page.getByRole("button", { name: "Export portfolio drafts (.md)" }),
  ).toBeDisabled();
});

test("Mạch Nước traces settlement and returns without rewriting the original, and exports offline", async ({
  page,
  context,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#/classroom/system-08?preview=1");
  await page.getByRole("link", { name: "Mở bài mô hình Mạch Nước" }).click();
  await expect(page).toHaveURL(/project=mach-nuoc&assignment=model$/);
  await page.getByText("N01–N04 · Chứng từ và nhật ký giả lập").click();
  await expect(page.getByText(/Đồi Mơ nhận MB-42/)).toContainText("09:06");
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(page.getByText(/Đồi Mơ accepts MB-42/)).toContainText("09:06");
  await page.getByRole("link", { name: /Return after settlement/ }).click();
  await page
    .getByRole("button", { name: /Retain original settlement/ })
    .click();
  await page.getByRole("button", { name: "Continue interviewing" }).click();
  await page
    .getByRole("button", {
      name: /Report return settlement after matching evidence/,
    })
    .click();
  await expect(
    page.getByText(/Replay of RT-42 creates no second posting/),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Return to acceptance and reconciliation" })
    .click();
  const draft = page.getByRole("textbox", { name: "Your draft" });
  await draft.fill(
    "Keep ST-42 and link one RT-42; account credit is still pending.",
  );
  await draft.blur();
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await context.setOffline(true);
  await page.reload();
  await expect(draft).toHaveValue(/account credit is still pending/);
  const downloaded = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Export portfolio drafts (.md)" })
    .click();
  const portfolio = await downloaded;
  expect(portfolio.suggestedFilename()).toBe("mach-nuoc-portfolio.md");
  expect(await readFile(await portfolio.path(), "utf8")).toContain(
    "link one RT-42",
  );
  await page
    .getByRole("combobox", { name: "Choose a project" })
    .selectOption("vi-hat-de");
  await expect(
    page.getByRole("button", { name: "Export portfolio drafts (.md)" }),
  ).toBeDisabled();
});

test("company inbox, task evidence and v2 IndexedDB progress survive an offline reload", async ({
  page,
  context,
}) => {
  await page.route("**/seed-company-profile", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: "<!doctype html><title>Profile fixture</title>",
    }),
  );
  await page.goto("/seed-company-profile");
  await page.evaluate(
    () =>
      new Promise<void>((resolve, reject) => {
        const request = indexedDB.open("ba-with-love", 2);
        request.onupgradeneeded = () =>
          request.result.createObjectStore("learner");
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result;
          const tx = db.transaction("learner", "readwrite");
          tx.objectStore("learner").put(
            {
              version: 2,
              language: "en",
              name: "Intern",
              welcome: "",
              theme: "light",
              textSize: 16,
              last: "",
              browse: false,
              progress: {},
              reviews: {},
              customCards: [],
              favorites: [],
              drafts: { "moc-mien-discovery": "old draft" },
              activity: [],
            },
            "profile",
          );
          tx.onabort = () => reject(tx.error);
          tx.oncomplete = () => {
            db.close();
            resolve();
          };
        };
      }),
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#/company");
  await expect(page.getByText("Unread messages · 7/7")).toBeVisible();
  await page
    .getByRole("button", {
      name: "Hand over a shift with an unmatched payment",
    })
    .click();
  await expect(page.getByText("Unread messages · 6/7")).toBeVisible();
  await page.getByRole("link", { name: "Open task" }).click();
  const task = page.getByRole("article", {
    name: "Hand over and defend the decision",
  });
  await task
    .getByRole("link", { name: "Rehearse the handover decision" })
    .click();
  await page.getByRole("button", { name: /Check the pause criteria/ }).click();
  await page.getByRole("button", { name: "Continue interviewing" }).click();
  await page
    .getByRole("button", { name: /Require reconciliation and a retest/ })
    .click();
  await page.getByRole("link", { name: "Record the handover notes" }).click();
  await task.getByRole("button", { name: "Start", exact: true }).click();
  const finish = task.getByRole("button", { name: "Mark done" });
  await expect(finish).toBeDisabled();
  await task
    .getByRole("textbox", { name: "Evidence notes" })
    .fill("Pause P77. Huy verifies; Lam retests; An approves.");
  await finish.click();
  await expect(page.getByRole("status")).toHaveText("Tasks done · 1/7");
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await context.setOffline(true);
  await page.reload();
  await expect(task.getByRole("textbox")).toHaveValue(/Pause P77/);
  await expect(task.getByRole("button", { name: "Reopen task" })).toBeVisible();
  await page.getByRole("link", { name: "Inbox", exact: true }).click();
  await expect(page.getByText("Unread messages · 6/7")).toBeVisible();
  await page.goto("/#/backup");
  const backup = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download JSON backup" }).click();
  const data = JSON.parse(await readFile(await (await backup).path(), "utf8"));
  expect(data.version).toBe(3);
  expect(data.drafts["moc-mien-discovery"]).toBe("old draft");
  expect(data.companyWork.tasks["den-giay-pilot-handover"].status).toBe("done");
});

test("workplace drills are grouped, branch bilingually and link to methods offline", async ({
  page,
  context,
}) => {
  await page.goto("/#/company?view=interviews");
  const select = page.getByRole("combobox", { name: "Tình huống phỏng vấn" });
  await expect(
    select.locator(
      'optgroup[label="Khảo sát vấn đề"] option[value="work-sorting"]',
    ),
  ).toHaveCount(1);
  await select.selectOption("work-sorting");
  await page.getByRole("button", { name: /Xin xem thời điểm nhận/ }).click();
  await expect(page.getByText(/đứng ở bàn chờ nhãn/)).toBeVisible();
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(page.getByText(/waited at the label desk/)).toBeVisible();
  await page.getByRole("button", { name: "Continue interviewing" }).click();
  await page
    .getByRole("button", { name: /Observe comparable mornings/ })
    .click();
  await page.getByText("Sources and methods").click();
  await expect(page.getByRole("link", { name: /Observation/ })).toBeVisible();
  await page
    .getByRole("link", { name: "Open the lesson and practice" })
    .click();
  await expect(page).toHaveURL(/classroom\/thinking-02\?preview=1$/);
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await context.setOffline(true);
  await page.goto("/#/company?scenario=work-uat-proxy");
  await page.reload();
  await expect(
    page.getByRole("combobox", { name: "Interview scenario" }),
  ).toHaveValue("work-uat-proxy");
  await page.getByRole("button", { name: /Use the clicked buttons/ }).click();
  await expect(
    page.getByText(/does not prove business acceptance/),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Open the lesson and practice" })
    .click();
  await expect(page).toHaveURL(/classroom\/test-08\?preview=1$/);
});

test("the full scenario library has 50 entries and the keyboard case leads to sourced offline review", async ({
  page,
  context,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/#/company?scenario=work-keyboard-blocker");
  await expect(page.getByRole("combobox").locator("option")).toHaveCount(50);
  await page.getByRole("button", { name: /Ghi ca chỉ dùng bàn phím/ }).click();
  await page.getByRole("button", { name: "Hỏi tiếp" }).click();
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(
    page.getByText(/added the button to the Tab order/),
  ).toBeVisible();
  await page.getByRole("button", { name: /Start from page entry/ }).click();
  await expect(page.getByText(/The whole flow is tested/)).toBeVisible();
  await page.getByText("Sources and methods").click();
  await expect(
    page.getByRole("link", { name: /WCAG 2.2 Keyboard/ }),
  ).toHaveAttribute(
    "href",
    "https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html",
  );
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await context.setOffline(true);
  await page
    .getByRole("link", { name: "Open the lesson and practice" })
    .click();
  await expect(page).toHaveURL(/classroom\/ux-08\?preview=1$/);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(375);
});
