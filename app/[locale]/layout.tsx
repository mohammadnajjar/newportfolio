import type { Metadata } from 'next'
import Script from 'next/script'
import { notFound } from 'next/navigation'
import { appConfig } from '@/config/app.config'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { routing } from '@/lib/i18n/routing'
import ContactFab from '@/modules/common/ContactFab'

interface LocaleLayoutProps {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  // Arabic titles end with the Arabic name: people search for "محمد نجار" in Arabic.
  return { title: { template: locale === 'ar' ? '%s | محمد نجار' : `%s | ${appConfig.author.name}`, default: appConfig.site.title } }
}

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }))
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params

  if (!routing.locales.includes(locale as 'en' | 'ar')) {
    notFound()
  }

  setRequestLocale(locale)
  const messages = await getMessages()
  const dir = locale === 'ar' ? 'rtl' : 'ltr'
  const fontHref =
    locale === 'ar'
      ? 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Archivo:wght@400;500;600;700;800;900&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&display=swap'
      : 'https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800;900&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&display=swap'

  return (
    <html lang={locale} dir={dir} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href={fontHref} rel="stylesheet" />
      </head>
      <body className={locale === 'ar' ? 'locale-ar' : 'locale-en'}>
        <NextIntlClientProvider messages={messages} locale={locale}>
          {children}
          <ContactFab />
        </NextIntlClientProvider>
        {appConfig.analytics.clarityId && (
          <Script id="ms-clarity-init" strategy="lazyOnload">
            {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(appConfig.analytics.clarityId)});`}
          </Script>
        )}
        <Script id="utm-keep" strategy="afterInteractive">
          {`try{var p=new URLSearchParams(location.search),o={},f=0;['utm_source','utm_medium','utm_campaign'].forEach(function(n){var v=p.get(n);if(v){o[n]=v;f=1}});if(f)sessionStorage.setItem('najjar_utm',JSON.stringify(o))}catch(e){}`}
        </Script>
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(appConfig.analytics.gtmId)});document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a)return;var h=a.getAttribute('href')||'',ev=null;if(h.indexOf('cal.com')>-1)ev='book_call';else if(h.indexOf('wa.me')>-1||h.indexOf('whatsapp')>-1)ev='whatsapp_click';else if(h.indexOf('mailto:')===0)ev='email_click';else if(h.indexOf('tel:')===0)ev='phone_click';if(ev)(window.dataLayer=window.dataLayer||[]).push({event:ev,link_url:h.split('?')[0],page_path:location.pathname});},true);`}
        </Script>
      </body>
    </html>
  )
}
