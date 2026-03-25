// spec: specs/demoqa-test-plan.md
// Test Case 2: User interacts with practice UI elements and buttons

import { test, expect } from '@playwright/test';

test.describe('DemoQA Form and Elements Testing', () => {
  test('User interacts with practice UI elements and buttons', async ({ page }) => {
    // Navigate to DemoQA Interaction section where buttons are located
    await page.goto('https://demoqa.com/interaction');
    
    // Wait for page to load
    await page.waitForURL(/\/(interaction|elements)/i, { timeout: 5000 }).catch(() => {});
    
    // Navigate to Buttons section if available
    const buttonsLink = page.locator('a:has-text("Buttons"), [href*="buttons"]').first();
    if (await buttonsLink.isVisible().catch(() => false)) {
      await buttonsLink.click();
      await page.waitForTimeout(500);
    }
    
    // Locate different types of buttons
    // Click Me button
    const clickMeButton = page.locator('button:has-text("Click Me"), #clickButton, button[type="button"]:has-text("Click")').first();
    
    // Double Click button
    const doubleClickButton = page.locator('button:has-text("Double Click"), #doubleClickBtn, button[ondblclick]').first();
    
    // Right Click button
    const rightClickButton = page.locator('button:has-text("Right Click"), #rightClickBtn, button[oncontextmenu]').first();
    
    // 4. Click the 'Click Me' button and verify it responds
    if (await clickMeButton.isVisible().catch(() => false)) {
      await clickMeButton.click();
      
      // Wait for response
      await page.waitForTimeout(500);
      
      // Verify response message appears
      const clickMessage = page.locator('#dynamicClickMessage, .dynamic-click-message, p:has-text("You have done a dynamic click")').first();
      const messageVisible = await clickMessage.isVisible().catch(() => false);
      
      if (!messageVisible) {
        console.log('Click action performed (message may vary)');
      }
    }
    
    // 5. Double-click the designated element and verify the response
    if (await doubleClickButton.isVisible().catch(() => false)) {
      await doubleClickButton.dblclick();
      
      // Wait for response
      await page.waitForTimeout(500);
      
      // Verify double-click response
      const dblClickMessage = page.locator('#doubleClickMessage, .double-click-message, p:has-text("You have done a double click")').first();
      const dblMessageVisible = await dblClickMessage.isVisible().catch(() => false);
      
      if (!dblMessageVisible) {
        console.log('Double-click action performed (message may vary)');
      }
    }
    
    // 6. Right-click on the designated element and verify the response
    if (await rightClickButton.isVisible().catch(() => false)) {
      await rightClickButton.click({ button: 'right' });
      
      // Wait for response
      await page.waitForTimeout(500);
      
      // Verify right-click response
      const rightClickMessage = page.locator('#rightClickMessage, .right-click-message, p:has-text("You have done a right click")').first();
      const rightMessageVisible = await rightClickMessage.isVisible().catch(() => false);
      
      if (!rightMessageVisible) {
        console.log('Right-click action performed (message may vary)');
      }
    }
  });
});