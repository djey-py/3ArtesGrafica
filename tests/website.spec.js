import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("renderização, navegação e recursos sem erros", async ({
  page,
}, testInfo) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  const bad = [];
  page.on("response", (r) => {
    if (r.url().includes("127.0.0.1") && r.status() >= 400) bad.push(r.url());
  });
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("h1")).toContainText("Ideias que");
  await expect(page).toHaveTitle(/HN InDesigner Creative/);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-AO");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Abrir menu", exact: true }).click();
    await page
      .locator("#main-menu")
      .getByRole("link", { name: "Academia HN", exact: true })
      .click();
    await expect(page).toHaveURL(/#academia/);
    await expect(
      page.getByRole("button", { name: "Abrir menu", exact: true }),
    ).toBeVisible();
  } else {
    await page
      .locator("#main-menu")
      .getByRole("link", { name: "Academia HN", exact: true })
      .click();
    await expect(page).toHaveURL(/#academia/);
  }
  const anchors = await page
    .locator('a[href^="#"]')
    .evaluateAll((nodes) =>
      nodes.map((n) => n.getAttribute("href")).filter((h) => h !== "#"),
    );
  for (const anchor of anchors)
    expect(await page.locator(anchor).count(), anchor).toBe(1);
  await page.evaluate(async () => {
    for (const img of document.querySelectorAll("img")) {
      img.loading = "eager";
    }
    await Promise.all(
      [...document.images].map((img) => img.decode().catch(() => {})),
    );
  });
  expect(
    await page
      .locator("img")
      .evaluateAll((imgs) =>
        imgs.every((i) => i.complete && i.naturalWidth > 0),
      ),
  ).toBe(true);
  expect(errors).toEqual([]);
  expect(bad).toEqual([]);
  await page.goto("/");
  await page.screenshot({
    path: `test-results/${testInfo.project.name}-home.png`,
    fullPage: false,
  });
});

test("serviços, preços e contactos WhatsApp separados", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".service-card")).toHaveCount(4);
  await page.getByRole("tab", { name: "Impressão e personalização" }).click();
  await expect(page.locator(".service-card")).toHaveCount(7);
  await page
    .getByRole("tab", { name: "Marketing e serviços digitais" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Criação de conta Visa", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".service-card")).toHaveCount(3);
  const offer = page.getByRole("link", { name: "Encomendar os meus cartões" });
  const url = new URL(await offer.getAttribute("href"));
  expect(url.pathname).toBe("/244931077852");
  expect(url.searchParams.get("text")).toBe(
    "Olá! Tenho interesse nos 50 cartões de visita laminados personalizados em PVC por 12.000 Kz. Gostaria de fazer uma encomenda.",
  );
  const prices = await page.locator(".course-price").allTextContents();
  expect(prices.map((p) => p.trim())).toEqual([
    "35.000 Kz",
    "25.000 Kz",
    "35.000 Kz",
    "35.000 Kz",
  ]);
  const links = await page
    .locator('a[href*="wa.me"]')
    .evaluateAll((ns) =>
      ns.map((n) => ({ href: n.href, text: n.textContent })),
    );
  for (const l of links) {
    const u = new URL(l.href);
    expect(["/" + "244931077852", "/" + "244974709400"]).toContain(u.pathname);
    expect(u.searchParams.get("text").length).toBeGreaterThan(12);
    if (
      l.text.includes("Academia") ||
      l.text.includes("Digital") ||
      l.text.includes("Secretariado")
    )
      expect(u.pathname).toBe("/244974709400");
  }
  const socials = await page
    .locator('a[href*="instagram.com"],a[href*="facebook.com"]')
    .evaluateAll((ns) => ns.map((n) => n.href));
  expect(socials).toContain("https://www.instagram.com/hananeel6602/");
  expect(socials).toContain("https://www.instagram.com/hn.academia/");
});

test("inscrição validada e enviada apenas ao WhatsApp da Academia", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator(".course-enroll").first().click();
  await expect(page.locator("#course")).toHaveValue("Designer Gráfico");
  let opened = null;
  await page.evaluate(() => {
    window.open = (url) => {
      window.__opened = url;
      return null;
    };
  });
  await page
    .getByRole("button", { name: "Enviar inscrição pelo WhatsApp" })
    .click();
  expect(await page.evaluate(() => window.__opened)).toBeUndefined();
  await page.locator("#fullName").fill("Maria da Silva");
  await page.locator("#phone").fill("123");
  await page
    .getByRole("button", { name: "Enviar inscrição pelo WhatsApp" })
    .click();
  expect(await page.evaluate(() => window.__opened)).toBeUndefined();
  await page.locator("#phone").fill("+244 931 234 567");
  await page.locator("#notes").fill("Gostaria de saber os horários.");
  await page
    .getByRole("button", { name: "Enviar inscrição pelo WhatsApp" })
    .click();
  opened = await page.evaluate(() => window.__opened);
  const u = new URL(opened);
  expect(u.pathname).toBe("/244974709400");
  expect(u.searchParams.get("text")).toContain("Maria da Silva");
  expect(u.searchParams.get("text")).toContain("Designer Gráfico");
  expect(u.searchParams.get("text")).toContain(
    "Gostaria de saber os horários.",
  );
  await expect(page.getByRole("status")).toContainText("Isto não confirma");
  await expect(
    page.getByText("Beneficiário: Fernando Evaristo Luis."),
  ).toHaveCount(0);
  await page
    .getByRole("button", { name: "Solicitar instruções de pagamento" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Instruções de pagamento", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".payment-instructions")).toContainText(
    "Solicite os dados atuais diretamente à equipa",
  );
});

test("portfólio com filtros, ampliação e fecho por Escape", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".portfolio-item")).toHaveCount(7);
  await page.getByRole("button", { name: "Flyers", exact: true }).click();
  await expect(page.locator(".portfolio-item")).toHaveCount(1);
  await page
    .getByRole("button", { name: "Ampliar Flyers — exemplo ilustrativo" })
    .click();
  await expect(page.locator("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).not.toBeVisible();
  await page.getByRole("button", { name: "Todos", exact: true }).click();
  await expect(page.locator(".portfolio-item")).toHaveCount(7);
});

test("carrossel funcional em mobile e sem overflow em larguras comuns", async ({
  page,
}, info) => {
  await page.goto("/");
  if (info.project.name === "mobile") {
    const first = page.locator(".course-swiper");
    const before = await first.evaluate((el) => el.swiper.activeIndex);
    await page.getByRole("button", { name: "Próxima formação" }).click();
    await expect
      .poll(() => first.evaluate((el) => el.swiper.activeIndex))
      .toBe(before + 1);
  }
  for (const width of [320, 375, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
      `largura ${width}`,
    ).toBe(true);
  }
});

test("acessibilidade WCAG 2 A/AA", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(async () => {
    for (const el of document.querySelectorAll("section")) {
      el.scrollIntoView();
      await new Promise((r) => setTimeout(r, 30));
    }
    window.scrollTo(0, 0);
  });
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(
    results.violations.map((v) => ({
      id: v.id,
      description: v.description,
      nodes: v.nodes.map((n) => ({
        target: n.target,
        summary: n.failureSummary,
      })),
    })),
  ).toEqual([]);
});
