import { Badge } from '@/components/ui/badge'
import type { OrderStatus } from '@/lib/api-schemas'
import { ORDER_STATUS_LABELS } from '@/lib/format'

/** Soft pills as in the Figma order list (green = done). */
const STATUS_CLASSES = {
  NEW: 'bg-muted text-secondary-foreground',
  CONFIRMED: 'bg-accent text-accent-foreground',
  COMPLETED: 'bg-success/10 text-success',
  CANCELLED: 'bg-destructive/10 text-destructive',
} as const satisfies Record<OrderStatus, string>

type OrderStatusBadgeProps = {
  status: OrderStatus
}

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  return (
    <Badge variant="secondary" className={STATUS_CLASSES[status]}>
      {ORDER_STATUS_LABELS[status]}
    </Badge>
  )
}
