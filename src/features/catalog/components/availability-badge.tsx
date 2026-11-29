import { Badge } from '@/components/ui/badge'

type AvailabilityBadgeProps = {
  available: boolean
}

export function AvailabilityBadge({ available }: AvailabilityBadgeProps) {
  return available ? (
    <Badge variant="secondary" className="bg-success/10 text-success">
      В наявності
    </Badge>
  ) : (
    <Badge variant="destructive">Немає в наявності</Badge>
  )
}
