import { screen, waitFor } from '@testing-library/react'

import { apiClient } from '@/lib/api-client'
import { apiError } from '@/test/api-error'
import { renderWithProviders, signIn } from '@/test/render'

import { RepeatOrderButton } from './repeat-order-button'

const order = {
  id: 7,
  status: 'COMPLETED',
  totalAmount: 5.47,
  deliveryAddress: 'вул. Головна, 120',
  contactPhone: '+380951234542',
  createdAt: '2026-11-21T10:00:00Z',
  items: [
    { productId: 12, productName: 'Whole Milk', unitPrice: 1.49, quantity: 2, lineTotal: 2.98 },
    { productId: 30, productName: 'Cod Fillet', unitPrice: 2.49, quantity: 1, lineTotal: 2.49 },
  ],
}
const emptyCart = { items: [], totalQuantity: 0, totalAmount: 0 }

describe('RepeatOrderButton', () => {
  beforeEach(() => signIn())

  it('adds every item of the order and skips the ones that cannot be added', async () => {
    vi.spyOn(apiClient, 'get').mockImplementation(async (url: string) => {
      if (url === '/orders/7') return { data: order }
      return { data: emptyCart }
    })
    const post = vi
      .spyOn(apiClient, 'post')
      .mockResolvedValueOnce({ data: emptyCart })
      .mockRejectedValueOnce(apiError(409, 'Product is unavailable: Cod Fillet'))

    const { user } = renderWithProviders(<RepeatOrderButton orderId={7} />)
    await user.click(screen.getByRole('button', { name: 'Повторити замовлення №7' }))

    await waitFor(() => expect(post).toHaveBeenCalledTimes(2))
    expect(post).toHaveBeenNthCalledWith(1, '/cart/items', { productId: 12, quantity: 2 })
    expect(post).toHaveBeenNthCalledWith(2, '/cart/items', { productId: 30, quantity: 1 })
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Повторити замовлення №7' })).toBeEnabled(),
    )
  })
})
