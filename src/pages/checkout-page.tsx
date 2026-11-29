import { ArrowLeftIcon, ShoppingBasketIcon } from 'lucide-react'
import { Link } from 'react-router'

import { useCart } from '@/features/cart'
import { CheckoutForm } from '@/features/orders'
import { EmptyState } from '@/components/feedback/empty-state'
import { ErrorState } from '@/components/feedback/error-state'
import { PageContainer } from '@/components/layout/page-container'
import { PageHeading } from '@/components/layout/page-heading'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'

export function CheckoutPage() {
  const { data: cart, isPending, isError, error, refetch } = useCart()

  return (
    <PageContainer>
      <div>
        <Button variant="ghost" size="sm" asChild className="-ml-2 text-muted-foreground">
          <Link to="/cart">
            <ArrowLeftIcon />
            Повернутися до кошика
          </Link>
        </Button>
      </div>
      <PageHeading title="Оформлення замовлення" />
      {isPending ? (
        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_22rem]" aria-busy="true">
          <Skeleton className="h-96 w-full rounded-2xl" />
          <Skeleton className="h-72 w-full rounded-2xl" />
        </div>
      ) : isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : cart.items.length === 0 ? (
        <EmptyState
          icon={ShoppingBasketIcon}
          title="Кошик порожній"
          description="Додайте товари, щоб оформити замовлення."
          action={
            <Button asChild>
              <Link to="/">До каталогу</Link>
            </Button>
          }
        />
      ) : (
        <CheckoutForm cart={cart} />
      )}
    </PageContainer>
  )
}
