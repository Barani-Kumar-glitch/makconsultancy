// Playwright E2E smoke test specification (run with: npx playwright test)
import { test, expect } from "@playwright/test";

test("home, services, case studies, and contact navigation work", async ({ page }) => {
  await page.goto("http://localhost:5173/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Engineering");

  await page.getByRole("link", { name: "Case Studies" }).first().click();
  await expect(page).toHaveURL(/\/case-studies/);
  await expect(page.getByText("MSlotus Resorts & Inn")).toBeVisible();
  await expect(page.getByText("Pepper Cloude Restaurant")).toBeVisible();

  await page.getByRole("link", { name: "Book a Consultation" }).first().click();
  await expect(page).toHaveURL(/\/contact/);
  await expect(page.getByText("ArunKumar Manimaran")).toBeVisible();
});
