import { screen } from '@testing-library/react'

import { apiClient } from '@/lib/api-client'
import { renderWithProviders, signIn } from '@/test/render'

import { OrderConfirmation } from './order-confirmation'

describe('OrderConfirmation', () => {
  beforeEach(() => signIn())

  it('thanks the customer and links to the order status', async () => {
    vi.spyOn(apiClient, 'get').mockResolvedValue({
      data: {
        id: 49,
        status: 'NEW',
        totalAmount: 515,
        deliveryAddress: 'вул. Головна, 120, кв. 45',
        contactPhone: '+380951234542',
        createdAt: '2026-11-24T10:00:00Z',
        items: [
          { productId: 1, productName: 'Салат', unitPrice: 145, quantity: 1, lineTotal: 145 },
          { productId: 2, productName: 'Набір', unitPrice: 370, quantity: 1, lineTotal: 370 },
        ],
      },
    })
    renderWithProviders(<OrderConfirmation orderId={49} />)

    expect(
      await screen.findByRole('heading', { name: 'Дякуємо за замовлення!' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Замовлення №49')).toBeInTheDocument()
    expect(screen.getByText('Склад: Салат (1), Набір (1)')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Відстежити статус замовлення' })).toHaveAttribute(
      'href',
      '/orders/49',
    )
  })
})
