import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const pages = [
  { path: '/', heading: /Aminul Islam/ },
  { path: '/work/', heading: /\d+ systems/ },
  { path: '/work/intellireview/', heading: /IntelliReview/ },
  { path: '/experience/', heading: /Work, education, evidence/ },
  { path: '/about/', heading: /whether the system works/ },
  { path: '/writing/', heading: /Notes from the work/ },
  { path: '/writing/routing-between-retrieval/', heading: /Routing between retrieval/ },
  { path: '/writing/thirteen-pipelines/', heading: /Thirteen pipelines/ },
  { path: '/writing/social-cards-at-build-time/', heading: /Every page gets its own social card/ },
  { path: '/writing/rag-no-benchmark/', heading: /Your RAG system has no benchmark/ },
  { path: '/contact/', heading: /Tell me what needs to work/ },
  { path: '/accessibility/', heading: /Built to be read/ },
];

test.describe('pages and metadata', () => {
  for (const item of pages) {
    test(`${item.path} renders with metadata`, async ({ page }) => {
      const response = await page.goto(item.path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toHaveText(item.heading);
      await expect(page).toHaveTitle(/.+/);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        /^https:\/\/aminul01-g\.github\.io\//
      );
    });
  }
});

test.describe('accessibility', () => {
  for (const path of ['/', '/work/', '/work/intellireview/', '/contact/']) {
    test(`${path} has no axe violations`, async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(results.violations).toEqual([]);
    });
  }
});

test.describe('dark theme accessibility', () => {
  for (const path of ['/', '/work/intellireview/']) {
    test(`${path} has no axe violations in dark theme`, async ({ page }) => {
      await page.addInitScript(() => localStorage.setItem('theme', 'dark'));
      await page.goto(path);
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(results.violations).toEqual([]);
    });
  }
});

test.describe('layout', () => {
  for (const width of [320, 390, 768, 1440]) {
    test(`no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const path of ['/', '/work/', '/work/intellireview/', '/contact/']) {
        await page.goto(path);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth
        );
        expect(overflow, `${path} overflows at ${width}px`).toBeLessThanOrEqual(1);
      }
    });
  }
});

test('work filter updates the visible case studies', async ({ page }) => {
  await page.goto('/work/');
  const cards = page.locator('[data-project]');
  await expect(cards).toHaveCount(6);

  await page.getByRole('button', { name: /^Applied ML/ }).click();
  await expect(page.locator('[data-project]:visible')).toHaveCount(1);
  await expect(page.locator('#filter-count')).toHaveText('1 case study');
  await expect(page.locator('[data-project]:visible')).toHaveAttribute(
    'data-category',
    'Applied ML'
  );

  await page.getByRole('button', { name: /^All/ }).click();
  await expect(page.locator('[data-project]:visible')).toHaveCount(6);
  await expect(page.locator('#filter-count')).toHaveText('6 case studies');
});

test('capabilities stay readable at mobile width', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const rows = await page.locator('.capability').evaluateAll((rows) =>
    rows.map((row) => {
      const paragraph = row.querySelector('p')?.getBoundingClientRect();
      const proof = row.querySelector('.capability__proof')?.getBoundingClientRect();
      return {
        paragraphWidth: paragraph?.width ?? 0,
        stacked: paragraph && proof ? paragraph.bottom <= proof.top + 1 : false,
      };
    })
  );
  expect(rows).toHaveLength(4);
  for (const row of rows) {
    expect(row.paragraphWidth).toBeGreaterThan(200);
    expect(row.stacked).toBe(true);
  }
});

test('scroll-reveal content is never transparent', async ({ page }) => {
  await page.goto('/');
  const opacities = await page
    .locator('.reveal')
    .evaluateAll((elements) => elements.map((el) => getComputedStyle(el).opacity));
  expect(opacities.length).toBeGreaterThan(0);
  expect(opacities.every((opacity) => opacity === '1')).toBe(true);
});

test('theme preference toggles and persists', async ({ page }) => {
  await page.goto('/');
  const html = page.locator('html');
  const toggle = page.locator('[data-theme-toggle]');
  const initial = await html.getAttribute('data-theme');
  const next = initial === 'dark' ? 'light' : 'dark';

  await toggle.click();
  await expect(html).toHaveAttribute('data-theme', next);
  await page.reload();
  await expect(html).toHaveAttribute('data-theme', next);
});

test('mobile menu opens, traps nothing and closes with Escape', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile-chromium', 'mobile viewport only');
  await page.goto('/');

  const toggle = page.locator('[data-menu-toggle]');
  const menu = page.locator('#mobile-nav');
  await expect(toggle).toBeVisible();
  await expect(menu).toBeHidden();

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(menu).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(menu).toBeHidden();
  await expect(toggle).toBeFocused();
});

test('CV download is a real PDF', async ({ page }) => {
  const response = await page.request.get('/resume.pdf');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/pdf');
});

test('contact form validates and reports success through a mocked provider', async ({ page }) => {
  await page.route('https://formspree.io/**', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' })
  );

  await page.goto('/contact/');
  const form = page.locator('[data-contact-form]');
  await expect(form).toHaveAttribute('action', /formspree\.io/);

  await page.getByLabel('Name').fill('Test Person');
  await page.getByLabel('Email').fill('test@example.com');
  await page.getByLabel('Message').fill('A short test message.');
  await page.getByRole('button', { name: /Send message/ }).click();

  await expect(page.locator('[data-form-status]')).toHaveText(/Message sent/);
});

test('contact form reports a provider failure and keeps the message', async ({ page }) => {
  await page.route('https://formspree.io/**', (route) =>
    route.fulfill({ status: 500, contentType: 'application/json', body: '{}' })
  );

  await page.goto('/contact/');
  await page.getByLabel('Name').fill('Test Person');
  await page.getByLabel('Email').fill('test@example.com');
  await page.getByLabel('Message').fill('A message worth keeping.');
  await page.getByRole('button', { name: /Send message/ }).click();

  await expect(page.locator('[data-form-status]')).toHaveText(/could not be sent/);
  await expect(page.getByLabel('Message')).toHaveValue('A message worth keeping.');
});

test('unknown routes return the 404 page', async ({ page }) => {
  const response = await page.goto('/this-page-does-not-exist/');
  expect(response?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText(/not in the index/);
});

test('RSS feed lists every post', async ({ request }) => {
  const response = await request.get('/rss.xml');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('xml');

  const body = await response.text();
  expect(body.match(/<item>/g)?.length).toBe(4);
  expect(body).toContain('https://aminul01-g.github.io/writing/social-cards-at-build-time/');
  expect(body).toContain('https://aminul01-g.github.io/writing/routing-between-retrieval/');
  expect(body).toContain('https://aminul01-g.github.io/writing/thirteen-pipelines/');
  expect(body).toContain('https://aminul01-g.github.io/writing/rag-no-benchmark/');
});

test('writing pages advertise the RSS feed', async ({ page }) => {
  await page.goto('/writing/');
  await expect(page.locator('link[rel="alternate"][type="application/rss+xml"]')).toHaveAttribute(
    'href',
    '/rss.xml'
  );
  await expect(page.getByRole('link', { name: 'Subscribe via RSS' })).toBeVisible();
});

test('static pages contain no client framework bundle', async ({ page }) => {
  await page.goto('/');
  const scripts = await page
    .locator('script[src]')
    .evaluateAll((nodes) => nodes.map((node) => node.getAttribute('src') ?? ''));
  expect(scripts.filter((src) => src.includes('/_astro/'))).toEqual([]);
});

test.describe('generated social cards', () => {
  const cards = [
    '/og/home.png',
    '/og/work.png',
    '/og/work/intellireview.png',
    '/og/work/careerlens.png',
    '/og/writing.png',
    '/og/writing/thirteen-pipelines.png',
    '/og/accessibility.png',
  ];

  for (const card of cards) {
    test(`${card} is served as a PNG`, async ({ request }) => {
      const response = await request.get(card);
      expect(response.status()).toBe(200);
      expect(response.headers()['content-type']).toContain('image/png');
    });
  }

  test('case study pages advertise their generated card', async ({ page }) => {
    await page.goto('/work/careerlens/');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      /\/og\/work\/careerlens\.png$/
    );
    await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute(
      'content',
      '1200'
    );
  });

  test('accessibility page advertises its generated card', async ({ page }) => {
    await page.goto('/accessibility/');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      /\/og\/accessibility\.png$/
    );
  });
});

test('command palette searches the built Pagefind index', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Control+k');

  const dialog = page.locator('#cmdk');
  await expect(dialog).toBeVisible();

  await dialog.locator('input').fill('careerlens');
  const results = dialog.locator('[data-cmdk-results] a');
  await expect(results.first()).toBeVisible();
  await expect(results.first()).toHaveAttribute('href', /\/work\/careerlens\/$/);
  await expect(dialog.locator('.cmdk__result-excerpt mark').first()).toBeVisible();
  await expect(dialog.locator('[data-cmdk-status]')).toContainText(/result/);
});
