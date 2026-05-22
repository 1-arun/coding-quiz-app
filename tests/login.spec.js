import { test, expect } from "@playwright/test";

test("login flow", async ({ page }) => {
  // Visit the login page
  await page.goto("http://localhost:5173/login");
  await expect(page).toHaveURL(/\/login/);

  // Fill name and submit
  await page.fill("#name", "PlaywrightUser");
  // Click the Enter button (use button selector for reliability)
  await page.click('button:has-text("Enter")');

  // Wait for navigation to dashboard (allow extra time on CI/dev machines)
  await expect(page).toHaveURL(/\/dashboard/, { timeout: 60000 });

  // Verify welcome message includes the user name
  await expect(page.locator("text=Welcome back, PlaywrightUser."), {
    timeout: 60000,
  }).toBeVisible();
});
