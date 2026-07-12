import { test, expect } from '@playwright/test';

test('test to-do app @sanity', async ({ page }) => {

    test.setTimeout(60000);

    await page.goto('https://todomvc.com/examples/react/dist/');

    const input = page.getByTestId('text-input');

    // Add Todo 1
    await input.fill('Buy Grocery');
    await input.press('Enter');
    await expect(page.getByText('Buy Grocery')).toBeVisible();

    // Add Todo 2
    await input.fill('Go for walk');
    await input.press('Enter');
    await expect(page.getByText('Go for walk')).toBeVisible();

    // Add Todo 3
    await input.fill('Rest');
    await input.press('Enter');
    await expect(page.getByText('Rest')).toBeVisible();

    // Add Todo 4
    await input.fill('Play');
    await input.press('Enter');
    await expect(page.getByText('Play')).toBeVisible();

    // Complete Buy Grocery
    const buyCheckbox = page
        .getByRole('listitem')
        .filter({ hasText: 'Buy Grocery' })
        .getByRole('checkbox');

    await buyCheckbox.check();
    await expect(buyCheckbox).toBeChecked();

    // Complete Rest
    const restCheckbox = page
        .getByRole('listitem')
        .filter({ hasText: 'Rest' })
        .getByRole('checkbox');

    await restCheckbox.check();
    await expect(restCheckbox).toBeChecked();

    // Complete Play
    const playCheckbox = page
        .getByRole('listitem')
        .filter({ hasText: 'Play' })
        .getByRole('checkbox');

    await playCheckbox.check();
    await expect(playCheckbox).toBeChecked();

    // Uncheck Play
    await playCheckbox.uncheck();
    await expect(playCheckbox).not.toBeChecked();

    // Verify Go for walk exists
    await expect(page.getByTestId('todo-list'))
        .toContainText('Go for walk');
});