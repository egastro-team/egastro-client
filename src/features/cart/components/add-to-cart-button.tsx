import { CheckIcon, PlusIcon } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router'
import { toast } from 'sonner'

import { loginPathFor, useSession } from '@/features/auth'
import { Button } from '@/components/ui/button'
import { getErrorMessage } from '@/lib/api-error'

import { useAddToCart, useCart } from '../api/cart-api'
import { CART_MAX_QUANTITY } from '../schemas'

type AddToCartButtonProps = {
  productId: number
  productName: string
  available: boolean
  /** Full-width button (product page); a compact "+" icon button otherwise. */
  variant?: 'compact' | 'full'
}

export function AddToCartButton({
  productId,
  productName,
  available,
  variant = 'compact',
}: AddToCartButtonProps) {
  const { isAuthenticated } = useSession()
  const navigate = useNavigate()
  const location = useLocation()
  const addToCart = useAddToCart()
  const { data: cart } = useCart()

  const inCart = cart?.items.find((item) => item.productId === productId)?.quantity ?? 0
  const maxToAdd = Math.max(0, CART_MAX_QUANTITY - inCart)

  function handleAdd() {
    if (!isAuthenticated) {
      toast.info('Увійдіть, щоб додавати товари в кошик')
      navigate(loginPathFor(location))
      return
    }
    addToCart.mutate(
      { productId, quantity: 1 },
      {
        onSuccess: () => {
          toast.success(`«${productName}» додано в кошик`, {
            action: { label: 'До кошика', onClick: () => navigate('/cart') },
          })
        },
        onError: (error) => toast.error(getErrorMessage(error)),
      },
    )
  }

  const justAdded = addToCart.isSuccess && !addToCart.isPending

  if (variant === 'compact') {
    // Figma: a small square "+" next to the price.
    return (
      <Button
        size="icon-lg"
        className="rounded-lg"
        onClick={handleAdd}
        disabled={!available || addToCart.isPending || (isAuthenticated && maxToAdd === 0)}
        aria-label={
          available ? `Додати «${productName}» в кошик` : `«${productName}» немає в наявності`
        }
      >
        {justAdded ? <CheckIcon /> : <PlusIcon />}
      </Button>
    )
  }

  if (!available) {
    return (
      <Button variant="outline" disabled size="lg" className="h-11 w-full">
        Немає в наявності
      </Button>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      <Button
        size="lg"
        className="h-11 w-full text-base"
        onClick={handleAdd}
        disabled={addToCart.isPending || (isAuthenticated && maxToAdd === 0)}
      >
        {addToCart.isPending ? 'Додаємо…' : 'Додати у кошик'}
      </Button>
      {inCart > 0 && (
        <p className="text-sm text-muted-foreground">
          У кошику вже {inCart}
          {maxToAdd === 0 && ' — це максимальна кількість'}
        </p>
      )}
    </div>
  )
}
