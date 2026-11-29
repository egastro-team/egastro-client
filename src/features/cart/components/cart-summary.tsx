import type { ReactNode } from 'react'

import { Separator } from '@/components/ui/separator'
import { formatPrice, pluralize } from '@/lib/format'

import type { Cart } from '../schemas'

type CartSummaryProps = {
  cart: Cart
  children?: ReactNode
}

/** Figma «Підсумок». The API has no delivery fee, so only the goods total is shown. */
export function CartSummary({ cart, children }: CartSummaryProps) {
  return (
    <section
      aria-labelledby="cart-summary-title"
      className="flex flex-col gap-3 rounded-2xl border bg-card p-4 sm:p-5"
    >
      <h2 id="cart-summary-title" className="font-heading text-lg font-semibold">
        Підсумок
      </h2>
      <dl className="flex flex-col gap-1.5 text-sm">
        <div className="flex justify-between gap-2">
          <dt className="text-muted-foreground">
            Товари ({cart.totalQuantity}{' '}
            {pluralize(cart.totalQuantity, 'одиниця', 'одиниці', 'одиниць')}):
          </dt>
          <dd className="font-medium tabular-nums">{formatPrice(cart.totalAmount)}</dd>
        </div>
      </dl>
      <Separator />
      <p className="flex items-baseline justify-between gap-2">
        <span className="font-semibold">Разом:</span>
        <span className="text-xl font-bold text-primary tabular-nums">
          {formatPrice(cart.totalAmount)}
        </span>
      </p>
      {children}
    </section>
  )
}
