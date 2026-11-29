import type { ReactNode } from 'react'
import { Link } from 'react-router'

import { Badge } from '@/components/ui/badge'
import { formatPrice, UNIT_LABELS } from '@/lib/format'
import { cn } from '@/lib/utils'

import type { Product } from '../schemas'
import { ProductImage } from './product-image'

type ProductCardProps = {
  product: Product
  /** Search string of the current catalog view, so "Back" on the product page restores it. */
  backSearch?: string
  /** Slot next to the price, e.g. the "+" add-to-cart button (provided by the cart feature). */
  action?: ReactNode
  /** Extra line under the price, e.g. recommendation reason. */
  footnote?: ReactNode
}

/** Figma card: inset photo, name, a muted meta line, then the price with a "+" button. */
export function ProductCard({ product, backSearch, action, footnote }: ProductCardProps) {
  return (
    <article
      className={cn(
        'group/card relative flex flex-col gap-2 rounded-2xl border bg-card p-2 text-card-foreground transition-shadow hover:shadow-md',
        !product.available && 'opacity-75',
      )}
    >
      <ProductImage
        src={product.imageUrl}
        alt={product.name}
        className="aspect-[5/4] w-full rounded-xl"
      />
      {!product.available && (
        <Badge variant="destructive" className="absolute top-4 left-4">
          Немає в наявності
        </Badge>
      )}
      <div className="flex flex-1 flex-col gap-2 px-1 pb-1">
        <div className="flex flex-1 flex-col gap-0.5">
          <h3 className="line-clamp-2 text-sm leading-snug font-semibold sm:text-base">
            <Link
              to={`/products/${product.id}`}
              state={backSearch !== undefined ? { backSearch } : undefined}
              className="outline-none after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:underline"
            >
              {product.name}
            </Link>
          </h3>
          <p className="truncate text-xs text-muted-foreground">
            <span>{product.categoryName}</span> •{' '}
            <span>за {UNIT_LABELS[product.unitOfMeasure]}</span>
          </p>
        </div>
        {footnote && <div className="relative z-10">{footnote}</div>}
        <div className="flex min-h-9 items-center justify-between gap-2">
          <p className="text-base font-bold tabular-nums sm:text-lg">
            {formatPrice(product.price)}
          </p>
          {/* Actions sit above the stretched link so they stay clickable. */}
          {action && <div className="relative z-10 shrink-0">{action}</div>}
        </div>
      </div>
    </article>
  )
}
