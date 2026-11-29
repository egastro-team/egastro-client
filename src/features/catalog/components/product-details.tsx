import type { ReactNode } from 'react'

import { formatPrice, UNIT_LABELS } from '@/lib/format'

import type { Product } from '../schemas'
import { AvailabilityBadge } from './availability-badge'
import { ProductImage } from './product-image'

type ProductDetailsProps = {
  product: Product
  action?: ReactNode
}

/**
 * Figma «Картка товару»: photo, availability pill, name, category, price, description, button,
 * then «Характеристики». Composition, nutrition and reviews are not in the API, so only the
 * known attributes are listed.
 */
export function ProductDetails({ product, action }: ProductDetailsProps) {
  const specs = [
    { label: 'Категорія', value: product.categoryName },
    { label: 'Одиниця продажу', value: UNIT_LABELS[product.unitOfMeasure] },
    { label: 'Наявність', value: product.available ? 'В наявності' : 'Немає в наявності' },
  ]

  return (
    <article className="flex flex-col gap-6 rounded-2xl border bg-card p-4 sm:p-6">
      <div className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8">
        <ProductImage
          src={product.imageUrl}
          alt={product.name}
          className="aspect-square w-full rounded-2xl"
        />
        <div className="flex flex-col gap-3">
          <div className="flex flex-col items-start gap-1.5">
            <AvailabilityBadge available={product.available} />
            <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              {product.name}
            </h1>
            <p className="text-muted-foreground">{product.categoryName}</p>
          </div>
          <p className="flex items-baseline gap-1.5">
            <span className="text-3xl font-bold tabular-nums">{formatPrice(product.price)}</span>
            <span className="text-muted-foreground">/ {UNIT_LABELS[product.unitOfMeasure]}</span>
          </p>
          <p className="leading-relaxed whitespace-pre-line text-muted-foreground">
            {product.description || 'Опис відсутній.'}
          </p>
          {action && <div className="mt-1 md:max-w-sm">{action}</div>}
        </div>
      </div>
      <section aria-labelledby="product-specs-title" className="flex flex-col gap-3">
        <h2
          id="product-specs-title"
          className="self-start rounded-lg bg-muted px-3 py-1.5 text-sm font-semibold"
        >
          Характеристики
        </h2>
        <dl className="divide-y rounded-xl border">
          {specs.map((spec) => (
            <div key={spec.label} className="flex justify-between gap-4 px-4 py-3 text-sm">
              <dt className="text-muted-foreground">{spec.label}</dt>
              <dd className="text-right font-semibold">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  )
}
