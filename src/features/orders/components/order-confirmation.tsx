import { CheckIcon, PackageXIcon } from 'lucide-react'
import { Link } from 'react-router'

import { EmptyState } from '@/components/feedback/empty-state'
import { ErrorState } from '@/components/feedback/error-state'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { getApiStatus } from '@/lib/api-error'
import { formatPrice } from '@/lib/format'

import { useOrder } from '../api/orders-api'

type OrderConfirmationProps = {
  orderId: number | null
}

/** Figma «Успішне оформлення замовлення». Payment is on delivery: the API has no online payment. */
export function OrderConfirmation({ orderId }: OrderConfirmationProps) {
  const { data: order, isPending, isError, error, refetch } = useOrder(orderId)

  if (orderId === null || (isError && getApiStatus(error) === 404)) {
    return (
      <EmptyState
        icon={PackageXIcon}
        title="Замовлення не знайдено"
        action={
          <Button asChild variant="outline">
            <Link to="/orders">До моїх замовлень</Link>
          </Button>
        }
      />
    )
  }
  if (isPending) {
    return <Skeleton className="mx-auto h-96 w-full max-w-md rounded-2xl" aria-busy="true" />
  }
  if (isError) return <ErrorState error={error} onRetry={() => refetch()} />

  const composition = order.items.map((item) => `${item.productName} (${item.quantity})`).join(', ')

  return (
    <section
      aria-labelledby="order-confirmation-title"
      className="mx-auto flex w-full max-w-md flex-col items-center gap-4 rounded-2xl border bg-card p-6 text-center sm:p-8"
    >
      <title>{`Замовлення №${order.id} оформлено · єГастро`}</title>
      <span className="flex size-16 items-center justify-center rounded-full bg-success/10">
        <span className="flex size-11 items-center justify-center rounded-full bg-success text-primary-foreground">
          <CheckIcon className="size-6" strokeWidth={3} aria-hidden />
        </span>
      </span>
      <div className="flex flex-col items-center gap-2">
        <h1
          id="order-confirmation-title"
          className="font-heading text-2xl font-bold tracking-tight"
        >
          Дякуємо за замовлення!
        </h1>
        <span className="rounded-full border border-primary/30 bg-accent px-3 py-0.5 text-sm font-semibold text-accent-foreground">
          Замовлення №{order.id}
        </span>
        <p className="text-sm text-muted-foreground">
          Ми отримали ваше замовлення та скоро його підтвердимо.
        </p>
      </div>
      <dl className="w-full divide-y rounded-xl border bg-muted/50 text-left text-sm">
        <div className="flex justify-between gap-4 px-4 py-2.5">
          <dt className="text-muted-foreground">Адреса отримувача</dt>
          <dd className="text-right font-semibold">{order.deliveryAddress}</dd>
        </div>
        <div className="flex justify-between gap-4 px-4 py-2.5">
          <dt className="text-muted-foreground">Телефон</dt>
          <dd className="text-right font-semibold">{order.contactPhone}</dd>
        </div>
        <div className="flex flex-col gap-1 px-4 py-2.5">
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Оплата</dt>
            <dd className="text-right font-semibold text-success">
              При отриманні • {formatPrice(order.totalAmount)}
            </dd>
          </div>
          <p className="text-xs text-muted-foreground">Склад: {composition}</p>
        </div>
      </dl>
      <div className="flex w-full flex-col gap-2">
        <Button asChild size="lg" className="h-11 text-base">
          <Link to={`/orders/${order.id}`}>Відстежити статус замовлення</Link>
        </Button>
        <Button asChild variant="ghost" className="text-muted-foreground">
          <Link to="/">Повернутися до каталогу товарів</Link>
        </Button>
      </div>
    </section>
  )
}
