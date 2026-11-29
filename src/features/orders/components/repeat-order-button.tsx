import { RotateCcwIcon } from 'lucide-react'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { getErrorMessage } from '@/lib/api-error'

import { useRepeatOrder } from '../api/orders-api'

type RepeatOrderButtonProps = {
  orderId: number
  size?: 'sm' | 'default'
}

export function RepeatOrderButton({ orderId, size = 'sm' }: RepeatOrderButtonProps) {
  const navigate = useNavigate()
  const repeat = useRepeatOrder()

  function handleClick() {
    repeat.mutate(orderId, {
      onSuccess: ({ added, skipped }) => {
        const toCart = { label: 'До кошика', onClick: () => navigate('/cart') }
        if (added === 0) {
          toast.error('Жодного товару із цього замовлення зараз немає в наявності')
        } else if (skipped.length > 0) {
          toast.warning(`Додано не все: немає в наявності ${skipped.join(', ')}`, {
            action: toCart,
          })
        } else {
          toast.success(`Товари із замовлення №${orderId} додано в кошик`, { action: toCart })
        }
      },
      onError: (error) => toast.error(getErrorMessage(error)),
    })
  }

  return (
    <Button
      variant="outline"
      size={size}
      onClick={handleClick}
      disabled={repeat.isPending}
      className="border-primary/40 bg-accent text-accent-foreground hover:bg-primary/15"
      aria-label={`Повторити замовлення №${orderId}`}
    >
      <RotateCcwIcon />
      {repeat.isPending ? 'Додаємо…' : 'Повторити'}
    </Button>
  )
}
