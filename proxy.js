import Negotiator from 'negotiator'
import { NextResponse } from 'next/server'
import { createNextAuthMiddleware } from 'nextjs-basic-auth-middleware'
import { defaultLocale, locales } from './data/locales.js'

const authenticate = createNextAuthMiddleware()

export function proxy(request) {
  if (request.nextUrl.pathname === '/') {
    const preference = request.cookies.get('NEXT_LOCALE')?.value.toLowerCase()
    const locale = locales.includes(preference)
      ? preference
      : (new Negotiator({
          headers: {
            'accept-language': request.headers.get('accept-language') ?? '',
          },
        }).language(locales) ?? defaultLocale)
    const url = request.nextUrl.clone()
    url.pathname = `/${locale}`

    if (locale === defaultLocale) {
      return NextResponse.rewrite(url)
    }

    const response = NextResponse.redirect(url)
    response.headers.set('Cache-Control', 'private, no-store')
    return response
  }

  if (!process.env.BASIC_AUTH_CREDENTIALS?.trim()) {
    return new Response('Export credentials are not configured.', {
      status: 503,
    })
  }

  return authenticate(request)
}

export const config = {
  matcher: ['/', '/api/export'],
}
