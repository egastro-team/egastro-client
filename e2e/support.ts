import { expect, type APIRequestContext, type Page } from '@playwright/test'

/** Backend defaults from egastro-server application.yml; override in CI via env. */
export const ADMIN = {
  email: process.env.E2E_ADMIN_EMAIL ?? 'admin@egastro.local',
  password: process.env.E2E_ADMIN_PASSWORD ?? 'Admin12345',
}

/** Password that passes both client and server rules (8–72 chars, a digit). */
export const TEST_PASSWORD = 'E2eSecret123'

/** A fresh customer per test, so runs never collide on the shared database. */
export function uniqueEmail(prefix = 'e2e') {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1e6)}@egastro.test`
}

type Product = { id: number; name: string; available: boolean; categoryName: string }
type Category = { id: number; name: string }

export async function fetchCategories(request: APIRequestContext): Promise<Category[]> {
  const response = await request.get('/api/categories')
  expect(response.ok()).toBeTruthy()
  return (await response.json()) as Category[]
}

export async function fetchAvailableProduct(request: APIRequestContext): Promise<Product> {
  const response = await request.get('/api/products?size=50&sort=name_asc')
  expect(response.ok()).toBeTruthy()
  const page = (await response.json()) as { content: Product[] }
  const product = page.content.find((item) => item.available)
  if (!product) throw new Error('The seed has no available products')
  return product
}

export async function registerViaUi(page: Page, email = uniqueEmail()) {
  await page.goto('/register')
  await page.getByLabel('Електронна пошта').fill(email)
  await page.getByLabel('Пароль', { exact: true }).fill(TEST_PASSWORD)
  await page.getByLabel('Повторіть пароль').fill(TEST_PASSWORD)
  await page.getByRole('button', { name: 'Зареєструватись' }).click()
  await expect(page).not.toHaveURL(/\/register/)
  return email
}

export async function loginViaUi(page: Page, email: string, password: string) {
  await page.getByLabel('Електронна пошта').fill(email)
  await page.getByLabel('Пароль', { exact: true }).fill(password)
  await page.getByRole('button', { name: 'Увійти' }).click()
}
