import { createNavigation } from 'next-intl/navigation'
import { routing } from './routing'

export const { redirect, usePathname, useRouter, getPathname } = createNavigation(routing)

// Slash-terminated hrefs (see ./Link.tsx); next-intl's own Link leaves the trailing slash off.
export { Link } from './Link'
