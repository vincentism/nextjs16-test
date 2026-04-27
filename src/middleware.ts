import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // 简单的 middleware：给所有页面添加一个自定义 header
  const response = NextResponse.next()
  response.headers.set('x-middleware-test', 'hello')
  return response
}

export const config = {
  matcher: '/((?!_next/static|_next/image|favicon.ico).*)',
}
