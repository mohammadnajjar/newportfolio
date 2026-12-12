import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./lib/i18n/request.ts')

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Live site serves every page as /path/ — keep canonical, hreflang and sitemap URLs identical.
  trailingSlash: true,
  // middleware.ts adds the trailing slash itself, so /en/<path> (no slash) reaches the /en redirect
  // directly and needs one hop instead of 308 /en/<path>/ followed by 301 /<path>/.
  skipTrailingSlashRedirect: true,
}

export default withNextIntl(nextConfig)
