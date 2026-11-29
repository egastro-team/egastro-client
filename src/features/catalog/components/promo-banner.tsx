import { AppleIcon, ArrowRightIcon, CarrotIcon, CroissantIcon, MilkIcon } from 'lucide-react'
import { Link } from 'react-router'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const DECOR_ICONS = [
  { key: 'apple', Icon: AppleIcon },
  { key: 'carrot', Icon: CarrotIcon },
  { key: 'milk', Icon: MilkIcon },
  { key: 'croissant', Icon: CroissantIcon },
]

/**
 * Catalog banner (Figma «Каталог товарів»: peach card, orange pill, picture on the right).
 * The backend has no promotions, so it promotes the smart-cart feature instead of a discount.
 */
export function PromoBanner() {
  return (
    <section
      aria-label="Розумний кошик"
      className="flex items-center justify-between gap-6 rounded-2xl border border-primary/20 bg-accent p-5 sm:p-6"
    >
      <div className="flex max-w-xl flex-col items-start gap-2">
        <Badge className="rounded-full px-2.5">Розумний кошик</Badge>
        <h2 className="font-heading text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          Додайте товари — ми підкажемо, що до них пасує
        </h2>
        <p className="text-sm text-muted-foreground">
          Рекомендації будуються на основі того, що інші покупці часто купують разом.
        </p>
        <Button asChild size="sm" className="mt-1">
          <Link to="/recommendations">
            Мої рекомендації
            <ArrowRightIcon />
          </Link>
        </Button>
      </div>
      <div
        aria-hidden
        className="hidden shrink-0 grid-cols-2 gap-2 rounded-xl border-2 border-dashed border-primary/30 bg-card/70 p-3 sm:grid"
      >
        {DECOR_ICONS.map(({ key, Icon }) => (
          <span
            key={key}
            className="flex size-12 items-center justify-center rounded-lg bg-accent text-primary"
          >
            <Icon className="size-6" />
          </span>
        ))}
      </div>
    </section>
  )
}
