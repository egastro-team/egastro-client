import { LogOutIcon } from 'lucide-react'
import { NavLink } from 'react-router'

import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'

import { useLogout } from '../hooks/use-logout'
import { useSession } from '../hooks/use-session'

type AccountSidebarProps = {
  /** Total number of the user's orders, shown next to «Історія замовлень». */
  ordersCount?: number
}

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
    isActive ? 'bg-accent font-semibold text-accent-foreground' : 'hover:bg-muted',
  )

/**
 * Left column of the Figma «Особистий кабінет». «Адреси доставки» and «Обрані товари» are left
 * out: the API stores neither.
 */
export function AccountSidebar({ ordersCount }: AccountSidebarProps) {
  const { user, isAdmin } = useSession()
  const logout = useLogout()
  if (!user) return null

  return (
    <aside className="flex min-w-0 flex-col gap-4 rounded-2xl border bg-card p-4">
      <div className="flex items-center gap-3">
        <span
          aria-hidden
          className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-primary/40 bg-accent text-base font-bold text-primary uppercase"
        >
          {user.email.charAt(0)}
        </span>
        <div className="flex min-w-0 flex-col">
          <span className="truncate font-semibold">{user.email}</span>
          <span className="text-xs text-muted-foreground">
            {isAdmin ? 'Адміністратор' : 'Покупець'}
          </span>
        </div>
      </div>
      <Separator />
      <nav aria-label="Особистий кабінет">
        <ul className="flex flex-col gap-1">
          <li>
            <NavLink to="/account" end className={linkClass}>
              Особисті дані
            </NavLink>
          </li>
          <li>
            <NavLink to="/orders" className={linkClass}>
              Історія замовлень
              {ordersCount !== undefined && (
                <span className="ml-auto rounded-full bg-muted px-2 text-xs font-semibold text-muted-foreground">
                  {ordersCount}
                </span>
              )}
            </NavLink>
          </li>
        </ul>
      </nav>
      <Separator className="mt-auto" />
      <Button
        variant="ghost"
        className="justify-start text-destructive hover:bg-destructive/10 hover:text-destructive"
        onClick={logout}
      >
        <LogOutIcon />
        Вийти з акаунту
      </Button>
    </aside>
  )
}
