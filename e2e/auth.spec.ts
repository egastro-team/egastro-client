import { expect, test } from '@playwright/test'

import { ADMIN, loginViaUi, registerViaUi, TEST_PASSWORD, uniqueEmail } from './support.ts'

test('wrong credentials show one generic message', async ({ page }) => {
  await page.goto('/login')
  await loginViaUi(page, uniqueEmail('nobody'), 'Wrong-password1')
  await expect(page.getByText('Невірний email або пароль')).toBeVisible()
  await expect(page).toHaveURL(/\/login/)
})

test('a guest is sent to login and returned to the protected page', async ({ page }) => {
  const email = await registerViaUi(page)
  await page.getByRole('button', { name: 'Меню акаунта' }).click()
  await page.getByRole('menuitem', { name: 'Вийти' }).click()

  await page.goto('/cart')
  await expect(page).toHaveURL(/\/login\?redirect=%2Fcart/)

  await loginViaUi(page, email, TEST_PASSWORD)
  await expect(page).toHaveURL(/\/cart$/)
  await expect(page.getByRole('heading', { level: 1, name: 'Ваш кошик' })).toBeVisible()
})

test('a customer cannot open the admin panel', async ({ page }) => {
  await registerViaUi(page)
  await page.goto('/admin')
  await expect(page.getByRole('heading', { name: 'Доступ заборонено' })).toBeVisible()
})

test('an admin lands on the admin panel and sees products', async ({ page }) => {
  await page.goto('/login')
  await loginViaUi(page, ADMIN.email, ADMIN.password)
  await expect(page).toHaveURL(/\/admin/)
  await expect(page.getByText('Адмін-панель').first()).toBeVisible()

  await page.goto('/admin/products')
  await expect(page.getByRole('heading', { level: 1, name: 'Товари' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Новий товар' })).toBeVisible()
})
