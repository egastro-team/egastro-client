import { Trash2Icon } from 'lucide-react'
import { Link } from 'react-router'
import { toast } from 'sonner'

import { ProductImage } from '@/features/catalog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getErrorMessage } from '@/lib/api-error'
import { formatPrice, formatUnitPrice } from '@/lib/format'

import { useRemoveCartItem, useSetCartItemQuantity } from '../api/cart-api'
import type { CartItem } from '../schemas'
import { QuantityStepper } from './quantity-stepper'

type CartItemRowProps = {
  item: CartItem
}

/** Figma «Ваш кошик» row: photo, name, orange line total, quantity stepper. */
export function CartItemRow({ item }: CartItemRowProps) {
  const setQuantity = useSetCartItemQuantity()
  const remove = useRemoveCartItem()

  return (
    <li className="flex items-center gap-3 rounded-2xl border bg-card p-3 sm:gap-4">
      <Link to={`/products/${item.productId}`} className="shrink-0" tabIndex={-1} aria-hidden>
        <ProductImage src={item.imageUrl} alt="" className="size-16 rounded-xl sm:size-20" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <Link
          to={`/products/${item.productId}`}
          className="line-clamp-2 font-semibold underline-offset-4 hover:underline"
        >
          {item.name}
        </Link>
        <p className="font-semibold text-primary tabular-nums">{formatPrice(item.lineTotal)}</p>
        <p className="text-xs text-muted-foreground">
          {formatUnitPrice(item.unitPrice, item.unitOfMeasure)}
        </p>
        {!item.available && (
          <Badge variant="destructive" className="mt-1">
            Немає в наявності
          </Badge>
        )}
      </div>
      <div className="flex shrink-0 flex-col items-end gap-2 sm:flex-row sm:items-center">
        <QuantityStepper
          label={`Кількість «${item.name}»`}
          value={item.quantity}
          className="rounded-full [&_button]:rounded-full [&_button]:text-primary"
          onChange={(quantity) =>
            setQuantity.mutate(
              { productId: item.productId, quantity },
              { onError: (error) => toast.error(getErrorMessage(error)) },
            )
          }
        />
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Видалити «${item.name}» з кошика`}
          className="text-muted-foreground hover:text-destructive"
          disabled={remove.isPending}
          onClick={() =>
            remove.mutate(item.productId, {
              onError: (error) => toast.error(getErrorMessage(error)),
            })
          }
        >
          <Trash2Icon />
        </Button>
      </div>
    </li>
  )
}
