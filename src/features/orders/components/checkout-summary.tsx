import type { ReactNode } from 'react'

import { ProductImage } from '@/features/catalog'
import type { Cart } from '@/features/cart'
import { Separator } from '@/components/ui/separator'
import { formatPrice, pluralize, UNIT_LABELS } from '@/lib/format'

type CheckoutSummaryProps = {
  cart: Cart
  /** Submit button and errors, placed under the total. */
  children?: ReactNode
}

/** Figma «Ваше замовлення» card. No delivery fee or promo codes exist in the API. */
export function CheckoutSummary({ cart, children }: CheckoutSummaryProps) {
  const positions = cart.items.length
  return (
    <section
      aria-labelledby="checkout-summary-title"
      className="flex flex-col gap-4 rounded-2xl border bg-muted/60 p-4 sm:p-5"
    >
      <div className="flex items-baseline justify-between gap-2">
        <h2 id="checkout-summary-title" className="font-heading text-lg font-semibold">
          Ваше замовлення
        </h2>
        <span className="text-sm font-semibold text-primary">
          {positions} {pluralize(positions, 'товар', 'товари', 'товарів')}
        </span>
      </div>
      <ul className="flex flex-col gap-3">
        {cart.items.map((item) => (
          <li key={item.productId} className="flex items-center gap-3">
            <ProductImage src={item.imageUrl} alt="" className="size-11 shrink-0 rounded-lg" />
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-sm font-semibold">{item.name}</span>
              <span className="text-xs text-muted-foreground">
                {item.quantity} {UNIT_LABELS[item.unitOfMeasure]} × {formatPrice(item.unitPrice)}
              </span>
            </div>
            <span className="shrink-0 text-sm font-semibold tabular-nums">
              {formatPrice(item.lineTotal)}
            </span>
          </li>
        ))}
      </ul>
      <Separator />
      <dl className="flex flex-col gap-1.5 text-sm">
        <div className="flex justify-between gap-2">
          <dt className="text-muted-foreground">Вартість товарів</dt>
          <dd className="font-medium tabular-nums">{formatPrice(cart.totalAmount)}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-muted-foreground">Оплата</dt>
          <dd className="font-medium">При отриманні</dd>
        </div>
      </dl>
      <Separator />
      <p className="flex items-baseline justify-between gap-2">
        <span className="font-semibold">До сплати</span>
        <span className="text-xl font-bold text-primary tabular-nums">
          {formatPrice(cart.totalAmount)}
        </span>
      </p>
      {children}
    </section>
  )
}
