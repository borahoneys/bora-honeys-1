import 'server-only'
import { auth } from '@/auth'
import { PRICES_ON_REQUEST } from '@/lib/pricing'

/** Public API responses leave prices out while they are on request; admins still get them. */
export async function canSeePrices(): Promise<boolean> {
  if (!PRICES_ON_REQUEST) return true
  const session = await auth()
  const role = (session?.user as { role?: string } | undefined)?.role
  return role === 'admin' || role === 'super_admin'
}
