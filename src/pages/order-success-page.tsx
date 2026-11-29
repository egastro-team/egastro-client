import { useParams } from 'react-router'

import { OrderConfirmation } from '@/features/orders'
import { PageContainer } from '@/components/layout/page-container'
import { parseId } from '@/lib/parse-id'

export function OrderSuccessPage() {
  const { orderId } = useParams()
  return (
    <PageContainer>
      <OrderConfirmation orderId={parseId(orderId)} />
    </PageContainer>
  )
}
