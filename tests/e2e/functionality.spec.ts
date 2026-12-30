import { test, expect } from "@playwright/test";
import { availability, DESKTOP, MOBILE } from "./utils";

test.describe("homepage interactions", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize(DESKTOP);
  });

  test("stats count up and finish on the real numbers", async ({ page }) => {
    await page.goto("/");
    const values = page.locator(".stat-value");
    await page.locator(".stats").scrollIntoViewIfNeeded();
    await expect(values).toHaveText(["5+", "9", "5+", "100K+"], { timeout: 5_000 });
  });

  test("stats show final numbers straight away for reduced-motion users", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce", viewport: DESKTOP });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator(".stat-value")).toHaveText(["5+", "9", "5+", "100K+"], { timeout: 1_000 });
    await context.close();
  });

  test("stats never get stuck at 0 when the visitor jumps past them", async ({ page }) => {
    await page.setViewportSize(MOBILE);
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(600);
    await expect(page.locator(".stat-value")).toHaveText(["5+", "9", "5+", "100K+"]);
  });

  test("server HTML already contains the real stats (no-JS visitors and crawlers)", async ({ request }) => {
    const html = await (await request.get("/")).text();
    for (const label of ['aria-label="5+"', 'aria-label="9"', 'aria-label="5+"', 'aria-label="100K+"']) {
      expect(html).toContain(label);
    }
  });

  test("hero AI draft card writes the follow-up through to 'Ready'", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".ticket-state")).toHaveText("Writing", { timeout: 8_000 });
    await expect(page.locator(".ticket-state")).toHaveText("Ready", { timeout: 12_000 });
    await expect(page.locator(".draft-text")).toContainText("Would Thursday at 4 work");
    await expect(page.locator(".ticker-tag")).toHaveText(/example/i);
  });

  test("experience timeline lists the roles and lights up as you scroll", async ({ page }) => {
    await page.goto("/");
    const items = page.locator(".timeline-item");
    await expect(items).toHaveCount(6);
    await expect(items.first()).toContainText("HDFC Securities");
    await expect(page.locator(".timeline-now")).toHaveCount(1);
    await items.last().scrollIntoViewIfNeeded();
    await expect(items.last()).toHaveClass(/reached/, { timeout: 5_000 });
  });

  test("stack tabs switch areas and show where a tool was used", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("tab", { name: /Payments/ }).click();
    await expect(page.locator(".stack-tool")).toHaveCount(2);
    await page.locator(".stack-tool", { hasText: "Stripe" }).hover();
    await expect(page.locator(".stack-used")).toContainText("Right Hands");
  });

  test("stack radar plots each tool by how many projects used it", async ({ page }) => {
    await page.goto("/");
    const dots = page.locator(".radar-dot");
    await expect(dots).toHaveCount(25);
    await page.locator(".radar-dot", { hasText: "Stripe" }).click();
    await expect(page.getByRole("tab", { name: /Payments/ })).toHaveAttribute("aria-selected", "true");
    await expect(page.locator(".stack-used")).toContainText("Right Hands");
  });

  test("stack radar dots can be picked with the keyboard", async ({ page }) => {
    await page.goto("/");
    const dart = page.locator(".radar-dot.in-group", { hasText: "Dart" });
    await dart.focus();
    await page.keyboard.press("Enter");
    await expect(dart).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".stack-used")).toContainText("flutter_doctor_ai");
  });

  test("stack areas switch when the mouse points at a tab, and with arrow keys", async ({ page }) => {
    await page.goto("/");
    const ai = page.getByRole("tab", { name: /^AI/ });
    await ai.hover();
    await expect(ai).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#stack-panel h3")).toHaveText("AI");
    await ai.press("ArrowRight");
    await expect(page.getByRole("tab", { name: /Data & servers/ })).toHaveAttribute("aria-selected", "true");
  });

  test("services: picking a service shows it in the panel", async ({ page }) => {
    await page.goto("/");
    const tab = page.getByRole("tab", { name: /Payments & checkout/ });
    await tab.click();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#svc-panel h3")).toHaveText("Payments & checkout");
    await tab.press("ArrowDown");
    await expect(page.locator("#svc-panel h3")).toHaveText("Live data & trading screens");
  });

  test("clients: a region filter dims the other clients", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /^US/ }).click();
    await expect(page.locator(".client-cell.dim")).toHaveCount(7);
    await page.getByRole("button", { name: /^All clients/ }).click();
    await expect(page.locator(".client-cell.dim")).toHaveCount(0);
  });

  test("Medium posts show as cards that open on medium.com", async ({ page }) => {
    await page.goto("/");
    const cards = page.locator(".medium-card");
    await expect(cards.first()).toBeVisible();
    expect(await cards.count()).toBeGreaterThan(0);
    await expect(cards.first()).toHaveAttribute("href", /^https:\/\/medium\.com\/@ashwanisng\//);
  });

  test("home shows the three latest blog posts", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".writing-card")).toHaveCount(3);
    await expect(page.locator(".writing-card").first()).toHaveAttribute("href", /^\/blog\//);
  });

  test("hero shows the time in India", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".hero-status-muted")).toContainText(/\d{1,2}:\d{2} (AM|PM) IST/);
  });

  test("project cards show one result line each, except HDFC Securities", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".work-row .work-result")).toHaveCount(4);
  });

  test("flutter_doctor_ai terminal types out the full sample run", async ({ page }) => {
    await page.goto("/");
    await page.locator(".oss").scrollIntoViewIfNeeded();
    const lastLine = page.locator(".terminal-body .line").last();
    await expect(lastLine).toBeVisible({ timeout: 5_000 });
    await expect(page.locator(".terminal-body")).toContainText("85/100 (Grade: B)");
    await expect(page.locator(".terminal-tag")).toHaveText(/sample run/i);
  });

  test("copy button copies the install command", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/");
    await page.getByRole("button", { name: "Copy install command" }).click();
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    expect(copied).toBe("dart pub global activate flutter_doctor_ai");
  });

  test("FAQ accordion opens one answer at a time", async ({ page }) => {
    await page.goto("/");
    const questions = page.locator(".faq-q");
    await expect(questions).toHaveCount(6);
    await expect(questions.nth(0)).toHaveAttribute("aria-expanded", "true");

    await questions.nth(2).click();
    await expect(questions.nth(2)).toHaveAttribute("aria-expanded", "true");
    await expect(questions.nth(0)).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator(".faq-item.open .faq-a p")).toBeVisible();

    await questions.nth(2).click();
    await expect(questions.nth(2)).toHaveAttribute("aria-expanded", "false");
  });

  test("FAQ answers are reachable and toggled with the keyboard", async ({ page }) => {
    await page.goto("/");
    const q = page.locator(".faq-q").nth(1);
    await q.focus();
    await page.keyboard.press("Enter");
    await expect(q).toHaveAttribute("aria-expanded", "true");
  });

  test("unattributed testimonials stay hidden", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".quotes")).toHaveCount(0);
  });
});

test.describe("availability is consistent everywhere", () => {
  const expected = [availability.text, availability.promise];

  for (const [route, selector] of [
    ["/", ".hero-status"],
    ["/", "footer .availability-banner"],
    ["/services", ".availability-panel"],
    ["/now", "main"],
  ] as const) {
    test(`${route} ${selector}`, async ({ page }) => {
      await page.goto(route);
      for (const text of expected) {
        await expect(page.locator(selector).first()).toContainText(text);
      }
    });
  }

  test("no stale 'next slot' dates are shown", async ({ page }) => {
    for (const route of ["/", "/services", "/now", "/about"]) {
      await page.goto(route);
      await expect(page.locator("body"), route).not.toContainText(/next slot/i);
      await expect(page.locator("body"), route).not.toContainText(/(August|September) 2026/);
    }
  });
});

test.describe("contact form", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/contact");
  });

  test("required fields block an empty submission", async ({ page }) => {
    await page.locator("form.contact-form button[type='submit']").click();
    await expect(page).toHaveURL("/contact");
    const valid = await page.locator("form.contact-form").evaluate((f: HTMLFormElement) => f.checkValidity());
    expect(valid).toBe(false);
    await expect(page.getByText(/i've got your message/i)).toHaveCount(0);
  });

  test("rejects an invalid email address", async ({ page }) => {
    await page.fill("#email", "not-an-email");
    const valid = await page.locator("#email").evaluate((el: HTMLInputElement) => el.checkValidity());
    expect(valid).toBe(false);
  });

  test("labels are connected to their inputs", async ({ page }) => {
    for (const label of ["Your Name", "Email Address", "Business or app name (optional)", "Tell me about your app"]) {
      await expect(page.getByLabel(label)).toBeVisible();
    }
  });

  test("project-need chips toggle on and off", async ({ page }) => {
    const chip = page.getByRole("button", { name: "Fix crashes or bugs" });
    const before = await chip.getAttribute("class");
    await chip.click();
    await expect(chip).not.toHaveAttribute("class", before ?? "");
    await chip.click();
    await expect(chip).toHaveAttribute("class", before ?? "");
  });

  test("a complete submission shows the thank-you screen", async ({ page }) => {
    await page.fill("#name", "E2E Test");
    await page.fill("#email", "e2e@example.com");
    await page.fill("#company", "Playwright");
    await page.getByRole("button", { name: "Fix crashes or bugs" }).click();
    await page.fill("#description", "Automated end-to-end test submission. Please ignore.");
    await page.locator("form.contact-form button[type='submit']").click();
    await expect(page.getByText(/i've got your message/i)).toBeVisible({ timeout: 10_000 });
  });
});

test.describe("projects page", () => {
  test("filters switch and always leave at least one project", async ({ page }) => {
    await page.goto("/projects");
    const filters = page.locator(".filter-chip");
    const count = await filters.count();
    expect(count).toBeGreaterThan(1);
    for (let i = 0; i < count; i++) {
      await filters.nth(i).click();
      await expect(filters.nth(i)).toHaveAttribute("aria-pressed", "true");
      expect(await page.locator(".proj-row").count(), `filter ${i}`).toBeGreaterThan(0);
    }
  });

  test("selecting a project updates the detail panel", async ({ page }) => {
    await page.goto("/projects");
    const items = page.locator(".proj-row");
    const total = await items.count();
    for (let i = 0; i < total; i++) {
      const title = (await items.nth(i).locator(".proj-title").textContent())?.trim() ?? "";
      await items.nth(i).click();
      await expect(items.nth(i)).toHaveAttribute("aria-selected", "true");
      await expect(page.locator("#case-panel h2")).toHaveText(title);
    }
  });

  test("arrow keys move between case studies", async ({ page }) => {
    await page.goto("/projects");
    const items = page.locator(".proj-row");
    await items.first().focus();
    await page.keyboard.press("ArrowDown");
    await expect(items.nth(1)).toHaveAttribute("aria-selected", "true");
    await expect(items.nth(1)).toBeFocused();
  });

  test("results count up to the real figures", async ({ page }) => {
    await page.goto("/projects");
    await page.locator(".proj-row", { hasText: "Hudle" }).click();
    await page.getByRole("button", { name: "Results" }).click();
    const cards = page.locator(".impact-badge-card");
    await expect(cards).toHaveCount(3);
    await expect(cards.first()).toContainText("+30%");
    await expect(cards.nth(1)).toContainText("40%");
  });
});

test("booking bar slides up after the hero with call, WhatsApp and email", async ({ page }) => {
  await page.goto("/");
  const bar = page.getByRole("complementary", { name: "Get in touch" });
  await expect(bar).not.toHaveClass(/shown/);
  await page.mouse.wheel(0, 1400);
  await expect(bar).toHaveClass(/shown/);
  await expect(bar.getByRole("link", { name: /Book a free call/ })).toHaveAttribute("href", /calendly\.com/);
  const chat = bar.getByRole("link", { name: "Chat on WhatsApp" });
  await expect(chat).toBeVisible();
  await expect(chat).toHaveAttribute("href", /wa\.me|whatsapp\.com/);
  await expect(chat).toHaveAttribute("target", "_blank");
});

test.describe("services page", () => {
  test("pointing at or arrowing to a service shows it in the panel", async ({ page }) => {
    await page.goto("/services");
    const payments = page.getByRole("tab", { name: /Payments & checkout/ });
    await payments.hover();
    await expect(payments).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#service-panel h3")).toHaveText("Payments & checkout");
    await payments.focus();
    await page.keyboard.press("ArrowDown");
    await expect(page.locator("#service-panel h3")).toHaveText("Live data & trading screens");
  });

  test("a question opens and closes its answer", async ({ page }) => {
    await page.goto("/services");
    const q = page.getByRole("button", { name: "Do you sign NDAs?" });
    await expect(q).toHaveAttribute("aria-expanded", "false");
    await q.click();
    await expect(q).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByText("We can sign an NDA")).toBeVisible();
    await q.click();
    await expect(q).toHaveAttribute("aria-expanded", "false");
  });
});

test("about page shows the profile card and the full timeline", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Who I am");
  await expect(page.getByRole("complementary", { name: "Profile" })).toContainText("Ashwani Kumar Singh");
  await expect(page.locator(".timeline-item")).toHaveCount(8);
  await expect(page.locator(".timeline-item").last()).toContainText("B.Tech");
});

test("blog: a topic shows only its articles", async ({ page }) => {
  await page.goto("/blog");
  await expect(page.locator(".featured h2")).toBeVisible();
  const chip = page.getByRole("button", { name: /^Mobile Architecture/ });
  await chip.click();
  await expect(chip).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".post-row")).toHaveCount(1);
  await expect(page.locator(".post-row h3")).toContainText("Flutter");
  await page.getByRole("button", { name: /^All/ }).click();
  await expect(page.locator(".post-row")).toHaveCount(4);
});

test("contact: the progress line counts the required fields", async ({ page }) => {
  await page.goto("/contact");
  const text = page.locator(".form-progress-text");
  await expect(text).toContainText("0 of 3");
  await page.fill("#name", "E2E Test");
  await page.fill("#email", "e2e@example.com");
  await expect(text).toContainText("2 of 3");
  await page.fill("#description", "Checking the progress line.");
  await expect(text).toContainText("Ready to send");
});
