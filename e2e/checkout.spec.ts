import { expect, test } from '@playwright/test'

import { fetchAvailableProduct, registerViaUi } from './support.ts'

// The main customer journey on the real API: register → add to cart → see recommendations →
// check out → confirmation → order history.
test('a new customer places an order end to end', async ({ page, request }) => {
  const product = await fetchAvailableProduct(request)
  await registerViaUi(page)

  await page.goto(`/products/${product.id}`)
  await page.getByRole('button', { name: 'Додати у кошик' }).click()
  await expect(page.getByText(`«${product.name}» додано в кошик`)).toBeVisible()

  await page.goto('/cart')
  const items = page.getByRole('list', { name: 'Товари в кошику' })
  await expect(items.getByText(product.name, { exact: true })).toBeVisible()
  // Recommendations come from the ML model or, if it is down, the popular fallback.
  await expect(
    page.getByRole('heading', { name: /З цим товаром часто купують|Популярне/ }),
  ).toBeVisible()

  await page.getByRole('link', { name: 'Оформити' }).click()
  await expect(page).toHaveURL(/\/checkout$/)

  // Client-side validation blocks an empty form before any request.
  await page.getByRole('button', { name: 'Підтвердити замовлення' }).click()
  await expect(page.getByText('Вкажіть номер телефону')).toBeVisible()

  await page.getByLabel('Телефон').fill('+380 67 123 45 67')
  await page.getByLabel('Адреса доставки').fill('м. Київ, вул. Тестова, 1')
  await page.getByRole('button', { name: 'Підтвердити замовлення' }).click()

  await expect(page).toHaveURL(/\/orders\/\d+\/success$/)
  await expect(page.getByRole('heading', { name: 'Дякуємо за замовлення!' })).toBeVisible()
  const orderId = /\/orders\/(\d+)\/success/.exec(page.url())?.[1]
  await expect(page.getByText(`Замовлення №${orderId}`)).toBeVisible()

  await page.getByRole('link', { name: 'Відстежити статус замовлення' }).click()
  await expect(page).toHaveURL(new RegExp(`/orders/${orderId}$`))
  await expect(page.getByText(product.name).first()).toBeVisible()

  await page.goto('/orders')
  await expect(page.getByText(`Замовлення №${orderId}`)).toBeVisible()

  // The server empties the cart after checkout.
  await page.goto('/cart')
  await expect(page.getByText('Кошик порожній')).toBeVisible()
})
