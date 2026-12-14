import { test, expect } from "@playwright/test";

test("desktop navigation, project filters, resume, and contact outcomes", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Thoughtful code.",
  );
  await expect(page.locator(".project-card")).toHaveCount(11);
  await expect(page.locator(".project-card h3")).toHaveText([
    "ShortJob",
    "ApexGrid",
    "Guardian Hub",
    "Navshra Kathakala",
    "Portfolio",
    "CWF",
    "Snippets Store",
    "SecureVault",
    "Fun Chat",
    "Web HUB",
    "Coder HUB",
  ]);
  const timestamps = await page
    .locator(".project-date time")
    .evaluateAll((elements) =>
      elements.map((element) => Date.parse(element.dateTime)),
    );
  expect(timestamps.every(Number.isFinite)).toBe(true);
  expect(timestamps).toEqual([...timestamps].sort((a, b) => b - a));
  await expect(
    page.getByRole("heading", { name: "Kaksha", exact: true }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Cake shop", exact: true }),
  ).toHaveCount(0);
  const expectedProjects = [
    [
      "Family safety",
      "Guardian Hub",
      "guardian-hub",
      "https://guardian-hub-eight.vercel.app/",
    ],
    ["Real-time", "ShortJob", "short-job-3", "https://short-job-3.vercel.app/"],
    [
      "Agency website",
      "ApexGrid",
      "apexgrid",
      "https://apexgrid-beta.vercel.app/",
    ],
    [
      "E-commerce",
      "Navshra Kathakala",
      "navshra-kathakala",
      "https://navshra-kathakala.vercel.app/",
    ],
  ];
  for (const [category, title, repo, live] of expectedProjects) {
    await page.getByRole("button", { name: category, exact: true }).click();
    const card = page.locator(".project-card").filter({
      has: page.locator("h3").filter({ hasText: new RegExp(`^${title}$`) }),
    });
    await expect(page.locator(".project-card")).toHaveCount(
      category === "Real-time" ? 4 : 1,
    );
    await expect(card).toHaveCount(1);
    await expect(card.locator("h3")).toHaveText(title);
    await page
      .getByRole("group", { name: "Depth carousel" })
      .getByRole("button", { name: `Open ${title} details`, exact: true })
      .click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole("heading", { name: `${title}.`, exact: true }),
    ).toBeVisible();
    await expect(
      dialog.getByRole("link", { name: "Visit live website" }),
    ).toHaveAttribute("href", live);
    await expect(
      dialog.getByRole("link", { name: "Source code" }),
    ).toHaveAttribute("href", `https://github.com/Ajay120503/${repo}`);
    await expect
      .poll(() =>
        dialog
          .locator(".dialog-project-preview img")
          .evaluate((image) => image.complete && image.naturalWidth > 0),
      )
      .toBe(true);
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
  }
  await page.getByRole("button", { name: /All projects/ }).click();
  await expect(page.locator(".project-card")).toHaveCount(11);
  await expect(page.getByRole("button", { name: /Explore all/ })).toHaveCount(
    0,
  );
  const resume = await page
    .getByRole("link", { name: "Download résumé" })
    .getAttribute("href");
  expect((await page.request.get(resume)).ok()).toBeTruthy();
  await page
    .locator(".navigation")
    .getByRole("link", { name: "Contact", exact: true })
    .click();
  await expect(page).toHaveURL(/#contact$/);
  await page.getByLabel("Your name").fill("Portfolio test");
  await page
    .getByLabel("Email address", { exact: true })
    .fill("test@example.com");
  await page
    .getByLabel("What are you thinking?")
    .fill("Testing the contact form without sending a real email.");
  await page.route("https://api.emailjs.com/**", (route) =>
    route.fulfill({ status: 500, body: "Test failure" }),
  );
  await page.getByRole("button", { name: "Send message", exact: true }).click();
  await expect(page.locator(".form-status")).toContainText("could not be sent");
  await expect(page.getByLabel("Your name")).toHaveValue("Portfolio test");
  await page.unroute("https://api.emailjs.com/**");
  await page.route("https://api.emailjs.com/**", (route) =>
    route.fulfill({ status: 200, body: "OK" }),
  );
  await page.getByRole("button", { name: "Send message", exact: true }).click();
  await expect(page.locator(".form-status")).toContainText("has been sent");
  await expect(page.getByLabel("Your name")).toHaveValue("");
  expect(errors).toEqual([]);
});

test("mobile menu, reduced motion, and responsive overflow", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const width of [360, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect
      .poll(() =>
        page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      )
      .toBeTruthy();
  }
  await page.setViewportSize({ width: 390, height: 844 });
  const menu = page.getByRole("button", { name: /Open menu|Close menu/ });
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(menu).toBeFocused();
  await menu.click();
  await page
    .locator(".navigation")
    .getByRole("link", { name: "Work", exact: true })
    .click();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(page).toHaveURL(/#projects$/);
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
  ).toBe("auto");
});

test("React Bits galleries support keyboard exploration and full-width mobile cards", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const projects = page.getByRole("region", { name: "Project image carousel" });
  await projects.scrollIntoViewIfNeeded();
  await projects.focus();
  await expect(projects.locator("canvas")).toBeVisible();
  await expect(projects.locator(".flex-carousel__live")).toContainText(
    "ShortJob",
  );
  await page.keyboard.press("ArrowRight");
  await expect(projects.locator(".flex-carousel__live")).toContainText(
    "ApexGrid",
  );
  const toolkit = page.getByRole("region", {
    name: "Toolkit circular carousel",
  });
  await toolkit.scrollIntoViewIfNeeded();
  await toolkit.focus();
  await expect(toolkit.locator(".circular-carousel__live")).toContainText(
    "React",
  );
  await page.keyboard.press("ArrowRight");
  await expect(toolkit.locator(".circular-carousel__live")).toContainText(
    "Next.js",
  );
  const logosLoaded = await toolkit
    .locator(".circular-carousel__photo")
    .evaluateAll((images) =>
      images.every((image) => image.complete && image.naturalWidth > 0),
    );
  expect(logosLoaded).toBeTruthy();
  for (const width of [320, 390, 520]) {
    await page.setViewportSize({ width, height: 844 });
    await expect
      .poll(() =>
        page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      )
      .toBeTruthy();
    const card = await page.locator(".foundation-card").first().boundingBox();
    expect(card.width).toBeGreaterThanOrEqual(width - 34);
    const skill = await page.locator(".skill-card").first().boundingBox();
    expect(skill.width).toBeGreaterThanOrEqual(width - 34);
  }
});

test("hero lanyard loads the personal badge and supports dragging", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const badge = page.getByRole("img", {
    name: /Ajay Kandhare’s draggable developer lanyard/,
  });
  await expect(badge).toHaveAttribute("data-ready", "true", { timeout: 15000 });
  const canvas = page.locator(".lanyard-canvas--fullscreen");
  await expect(canvas).toBeVisible();
  const box = await badge.boundingBox();
  const viewport = page.viewportSize();
  await expect(canvas).toHaveCSS("pointer-events", "none");
  expect(await canvas.boundingBox()).toMatchObject({
    x: 0,
    y: 0,
    width: viewport.width,
    height: viewport.height,
  });
  await page.mouse.move(box.x + box.width / 2, box.y + box.height * 0.55);
  await page.mouse.down();
  await expect(canvas).toHaveCSS("cursor", "grabbing");
  // The pointer travels beyond the hero column while the badge stays grabbed.
  await page.mouse.move(100, 220, { steps: 20 });
  await expect(canvas).toHaveCSS("cursor", "grabbing");
  await page.mouse.up();
  await expect(canvas).not.toHaveCSS("cursor", "grabbing");
  await expect(page.locator(".lanyard-interaction-hint")).toBeVisible();
  await page
    .locator(".navigation")
    .getByRole("link", { name: "Contact", exact: true })
    .click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(canvas).toBeHidden();
  expect(errors).toEqual([]);
});

test("hero retains a portrait badge when WebGL is unavailable", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (
        type === "webgl" ||
        type === "webgl2" ||
        type === "experimental-webgl"
      )
        return null;
      return original.call(this, type, ...args);
    };
  });
  await page.goto("/");
  const badge = page.getByRole("img", {
    name: /Ajay Kandhare’s draggable developer lanyard/,
  });
  const fallback = badge.locator(".lanyard-fallback");
  await expect(fallback).toBeVisible();
  await expect
    .poll(() =>
      fallback.evaluate((image) => image.complete && image.naturalWidth > 0),
    )
    .toBeTruthy();
  await expect(badge.locator("canvas")).toHaveCount(0);
  await expect(page.locator(".lanyard-interaction-hint")).toBeHidden();
  const featuredFallback = page.locator(".flex-carousel-fallback");
  await expect(
    featuredFallback.getByRole("button", {
      name: "Open ShortJob details",
      exact: true,
    }),
  ).toBeVisible();
  await featuredFallback
    .getByRole("button", { name: "Open ShortJob details", exact: true })
    .click();
  await expect(
    page
      .getByRole("dialog")
      .getByRole("heading", { name: "ShortJob.", exact: true }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
});

test("featured and depth projects open full-screen details on desktop and phones", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const featured = page.getByRole("region", { name: "Project image carousel" });
  await featured.scrollIntoViewIfNeeded();
  await page.locator(".gallery-open").hover();
  await expect
    .poll(() =>
      page.locator(".target-cursor").evaluate((el) => Number(el.style.opacity)),
    )
    .toBeGreaterThan(0.5);
  await expect(page.locator(".target-cursor__label")).toHaveText(
    "OPEN CASE STUDY",
  );
  await expect(featured.locator(".flex-carousel__caption")).toBeVisible({
    timeout: 15000,
  });
  await featured.getByRole("button", { name: "Next featured project" }).click();
  await expect(featured.locator(".flex-carousel__live")).toContainText(
    "ApexGrid",
  );
  // Blank space and images both open the current/pointed project without a second click.
  await featured.click({ position: { x: 10, y: 10 } });
  let dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole("heading", { name: "ApexGrid.", exact: true }),
  ).toBeVisible();
  await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
  for (let i = 0; i < 6; i++) await page.keyboard.press("Tab");
  expect(
    await page.evaluate(() =>
      Boolean(document.activeElement.closest("dialog")),
    ),
  ).toBe(true);
  expect(await dialog.boundingBox()).toMatchObject({
    x: 0,
    y: 0,
    ...page.viewportSize(),
  });
  await dialog.getByRole("button", { name: "Next project details" }).click();
  await expect(
    dialog.getByRole("heading", { name: "Guardian Hub.", exact: true }),
  ).toBeVisible();
  await dialog.getByRole("button", { name: "Close project details" }).click();
  await expect(dialog).toHaveCount(0);
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
  await featured.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(featured).toBeFocused();
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const depth = page.getByRole("group", { name: "Depth carousel" });
    await depth.scrollIntoViewIfNeeded();
    await depth
      .getByRole("button", { name: "Open ShortJob details", exact: true })
      .click();
    dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    expect(await dialog.boundingBox()).toMatchObject({
      x: 0,
      y: 0,
      width,
      height: 900,
    });
    expect(
      await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth),
    ).toBe(true);
    await expect(
      dialog.getByRole("link", { name: "Visit live website" }),
    ).toHaveAttribute("href", "https://short-job-3.vercel.app/");
    await page.keyboard.press("Escape");
    await expect
      .poll(() =>
        page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      )
      .toBe(true);
  }
  await page.setViewportSize({ width: 1280, height: 900 });
  const depth = page.getByRole("group", { name: "Depth carousel" });
  await depth.scrollIntoViewIfNeeded();
  await depth.getByRole("button", { name: "Next slide" }).click();
  const activeCard = depth.getByRole("button", {
    name: "Open ApexGrid details",
    exact: true,
  });
  await expect(activeCard).toBeVisible();
  const bounds = await activeCard.boundingBox();
  await page.mouse.move(
    bounds.x + bounds.width * 0.6,
    bounds.y + bounds.height * 0.5,
  );
  await page.mouse.down();
  await page.mouse.move(
    bounds.x + bounds.width * 0.25,
    bounds.y + bounds.height * 0.5,
    { steps: 12 },
  );
  await page.mouse.up();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
