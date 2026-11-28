import { test, expect } from '@playwright/test';

test('HP-001 - Homepage loads successfully', async ({ page }) => {

  await page.goto('/');

  await expect(page).toHaveTitle(/SSP Motor Trading/i);

  await expect(
    page.getByRole('heading', {
      name: 'Featured vehicles',
    })
  ).toBeVisible();

});