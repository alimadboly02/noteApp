import { getToken } from 'next-auth/jwt';
import { NextResponse, NextRequest } from 'next/server'
 const protectedRoutes = ["/"];
 const publicRoutes = ["/login", "/register"];
// This function can be marked `async` if using `await` inside
export async function middleware(request: NextRequest) {
    const token = await getToken({req:request});
    if(token && publicRoutes.includes(request.nextUrl.pathname)){
        return NextResponse.redirect(new URL('/', request.url))
    }
if(!token && protectedRoutes.includes(request.nextUrl.pathname)){
        return NextResponse.redirect(new URL('/login', request.url))
    }
}
 
export const config = {
  matcher: ["/", "/login", "/register"],
}