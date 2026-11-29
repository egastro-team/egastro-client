import { expect, test } from '@playwright/test'

import { fetchAvailableProduct, fetchCategories } from './support.ts'

// Guest flows on the public catalog. Runs on desktop and mobile viewports.

test('catalog shows products from the API', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'Каталог' })).toBeVisible()
  await expect(page.getByRole('article').first()).toBeVisible()
  // Every card shows a price in «грн».
  await expect(page.getByRole('article').first()).toContainText('грн')
})

test('category chips filter the catalog and live in the URL', async ({ page, request }) => {
  const [category] = await fetchCategories(request)

  await page.goto('/')
  await expect(page.getByRole('article').first()).toBeVisible()
  const nav = page.getByRole('navigation', { name: 'Категорії' })
  await nav.getByRole('link', { name: category.name, exact: true }).click()

  await expect(page).toHaveURL(new RegExp(`category=${category.id}`))
  await expect(
    page.getByRole('heading', { level: 1, name: `Каталог: ${category.name}` }),
  ).toBeVisible()
  await expect(nav.getByRole('link', { name: category.name, exact: true })).toHaveAttribute(
    'aria-current',
    'page',
  )
  // The previous page stays on screen while the filtered one loads, so poll until it swaps.
  await expect
    .poll(async () => {
      const cards = await page.getByRole('article').allTextContents()
      return cards.length > 0 && cards.every((text) => text.includes(category.name))
    })
    .toBe(true)
})

test('header search finds a product and opens its page', async ({ page, request }) => {
  const product = await fetchAvailableProduct(request)

  await page.goto('/')
  const search = page.getByRole('searchbox', { name: 'Пошук товарів' })
  await search.fill(product.name)
  await search.press('Enter')

  await expect(page).toHaveURL(/q=/)
  await page.getByRole('link', { name: product.name, exact: true }).first().click()

  await expect(page).toHaveURL(new RegExp(`/products/${product.id}$`))
  await expect(page.getByRole('heading', { level: 1, name: product.name })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Додати у кошик' })).toBeEnabled()
})

test('unknown routes show the 404 page', async ({ page }) => {
  await page.goto('/no-such-page')
  await expect(page.getByRole('heading', { level: 1, name: 'Сторінку не знайдено' })).toBeVisible()
  await page.getByRole('link', { name: 'На головну', exact: true }).click()
  await expect(page).toHaveURL(/\/$/)
})
