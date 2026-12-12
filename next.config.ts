import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./lib/i18n/request.ts')

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Live site serves every page as /path/ — keep canonical, hreflang and sitemap URLs identical.
  trailingSlash: true,
}

export default withNextIntl(nextConfig)
