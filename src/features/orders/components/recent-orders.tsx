import { ArrowRightIcon, PackageIcon } from 'lucide-react'
import { Link } from 'react-router'

import { EmptyState } from '@/components/feedback/empty-state'
import { ErrorState } from '@/components/feedback/error-state'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { formatDate, formatPrice, pluralize } from '@/lib/format'

import { useOrders } from '../api/orders-api'
import { OrderStatusBadge } from './order-status-badge'
import { RepeatOrderButton } from './repeat-order-button'

const RECENT_LIMIT = 3

/** «Останні замовлення» block of the personal account (Figma «Особистий кабінет»). */
export function RecentOrders() {
  const { data, isPending, isError, error, refetch } = useOrders(0)

  return (
    <section aria-labelledby="recent-orders-title" className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h2 id="recent-orders-title" className="font-heading text-lg font-semibold">
          Останні замовлення
        </h2>
        <Button variant="link" asChild className="h-auto p-0">
          <Link to="/orders">
            Усі замовлення
            <ArrowRightIcon />
          </Link>
        </Button>
      </div>
      {isPending ? (
        <div className="flex flex-col gap-3" aria-busy="true">
          <Skeleton className="h-20 w-full rounded-2xl" />
          <Skeleton className="h-20 w-full rounded-2xl" />
        </div>
      ) : isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : data.totalElements === 0 ? (
        <EmptyState
          icon={PackageIcon}
          title="Замовлень поки немає"
          description="Оформлені замовлення зʼявляться тут."
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {data.content.slice(0, RECENT_LIMIT).map((order) => (
            <li
              key={order.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card p-4"
            >
              <div className="flex min-w-0 flex-col gap-1">
                <p className="flex flex-wrap items-baseline gap-x-2">
                  <Link
                    to={`/orders/${order.id}`}
                    className="font-semibold underline-offset-4 hover:underline"
                  >
                    Замовлення №{order.id}
                  </Link>
                  <span className="text-xs text-muted-foreground">
                    від {formatDate(order.createdAt)}
                  </span>
                </p>
                <span className="text-sm text-muted-foreground">
                  {order.itemsCount} {pluralize(order.itemsCount, 'товар', 'товари', 'товарів')}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <OrderStatusBadge status={order.status} />
                <span className="font-semibold tabular-nums">{formatPrice(order.totalAmount)}</span>
                <RepeatOrderButton orderId={order.id} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
