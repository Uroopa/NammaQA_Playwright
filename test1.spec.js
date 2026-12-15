import {test,expect} from '@playwright/test';
test('Test Case 1', async ({page}) => {
await test.step('Step 1', async () => {
    await page.goto('https://nammaqa-landing.vercel.app/');
});
    
await test.step('Step 2', async () => {
    await expect(page.getByText('Software Testing')).toBeVisible();
  });
});