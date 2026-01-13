import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/request';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'secret');

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('auth_token')?.value;

  // ถ้าพยายามจะเข้าหน้าที่มีคำว่า /dashboard หรือ /api/user โดยไม่มี Token
  if (!token && (request.nextUrl.pathname.startsWith('/api/user'))) {
    return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  }

  try {
    if (token) {
      await jwtVerify(token, JWT_SECRET);
    }
    return NextResponse.next();
  } catch (error) {
    // ถ้า Token ปลอมหรือหมดอายุ
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }
}

// กำหนดขอบเขตที่ Middleware จะทำงาน
export const config = {
  matcher: ['/api/user/:path*', '/dashboard/:path*'],
};