import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

import { useSession } from '../hooks/use-session'

/**
 * «Особисті дані» (Figma «Особистий кабінет»). The API keeps only email and role for a user
 * (`GET /api/auth/me`), so the fields are read-only and there is no save button.
 */
export function ProfileCard() {
  const { user, isAdmin } = useSession()
  if (!user) return null

  return (
    <section
      aria-labelledby="profile-card-title"
      className="flex flex-col gap-4 rounded-2xl border bg-card p-4 sm:p-5"
    >
      <h2 id="profile-card-title" className="font-heading text-lg font-semibold">
        Особисті дані
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="profile-email">Електронна пошта</Label>
          <Input id="profile-email" value={user.email} readOnly className="h-10 bg-muted" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="profile-role">Роль</Label>
          <Input
            id="profile-role"
            value={isAdmin ? 'Адміністратор' : 'Покупець'}
            readOnly
            className="h-10 bg-muted"
          />
        </div>
      </div>
    </section>
  )
}
