import { AccountSidebar, ProfileCard } from '@/features/auth'
import { RecentOrders, useOrders } from '@/features/orders'
import { PageContainer } from '@/components/layout/page-container'
import { PageHeading } from '@/components/layout/page-heading'

/** Figma «Особистий кабінет». */
export function AccountPage() {
  const { data: orders } = useOrders(0)
  return (
    <PageContainer>
      <PageHeading title="Особистий кабінет" />
      <div className="grid items-start gap-4 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-6">
        <AccountSidebar ordersCount={orders?.totalElements} />
        <div className="flex min-w-0 flex-col gap-6">
          <ProfileCard />
          <RecentOrders />
        </div>
      </div>
    </PageContainer>
  )
}
