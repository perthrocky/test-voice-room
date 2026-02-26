import { test, expect } from '@playwright/test';

test.describe('密码保护功能测试', () => {
  const BASE_URL = 'http://localhost:3000';
  const CORRECT_PASSWORD = 'water2026';
  const WRONG_PASSWORD = 'wrongpassword';

  test('应该显示密码输入页面', async ({ page }) => {
    await page.goto(BASE_URL);

    // 检查是否显示了标题
    await expect(page.getByText('Voice Room')).toBeVisible();
    await expect(page.getByText('请输入访问密码')).toBeVisible();

    // 检查输入框和按钮存在
    const passwordInput = page.getByPlaceholder('输入密码');
    const submitButton = page.getByRole('button', { name: '进入' });

    await expect(passwordInput).toBeVisible();
    await expect(submitButton).toBeVisible();
  });

  test('输入错误密码应该显示错误提示', async ({ page }) => {
    await page.goto(BASE_URL);

    const passwordInput = page.getByPlaceholder('输入密码');
    const submitButton = page.getByRole('button', { name: '进入' });

    // 输入错误密码
    await passwordInput.fill(WRONG_PASSWORD);
    await submitButton.click();

    // 检查错误提示
    await expect(page.getByText('密码错误，请重试')).toBeVisible();

    // 检查密码输入框已清空
    await expect(passwordInput).toHaveValue('');
  });

  test('输入正确密码应该进入应用', async ({ page }) => {
    await page.goto(BASE_URL);

    const passwordInput = page.getByPlaceholder('输入密码');
    const submitButton = page.getByRole('button', { name: '进入' });

    // 输入正确密码
    await passwordInput.fill(CORRECT_PASSWORD);
    await submitButton.click();

    // 等待一下，确保页面跳转
    await page.waitForTimeout(1000);

    // 检查是否进入了应用（密码页面应该消失）
    await expect(page.getByText('请输入访问密码')).not.toBeVisible();

    console.log('✅ 密码验证成功，已进入应用！');
  });

  test('验证后刷新页面应该保持登录状态', async ({ page }) => {
    await page.goto(BASE_URL);

    const passwordInput = page.getByPlaceholder('输入密码');
    const submitButton = page.getByRole('button', { name: '进入' });

    // 输入正确密码
    await passwordInput.fill(CORRECT_PASSWORD);
    await submitButton.click();

    // 等待进入应用
    await page.waitForTimeout(1000);

    // 刷新页面
    await page.reload();

    // 应该仍然保持登录状态（不显示密码页面）
    await expect(page.getByText('请输入访问密码')).not.toBeVisible();

    console.log('✅ Session 持久化测试通过！');
  });
});
