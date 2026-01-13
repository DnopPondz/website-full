import { NextResponse } from 'next/server';

export async function POST() {
  const response = NextResponse.json({ message: "Logged out successfully" });

  // สั่งให้ Cookie หมดอายุทันที
  response.cookies.set('auth_token', '', {
    httpOnly: true,
    expires: new Date(0), // ย้อนเวลาไปวันที่ 0 เพื่อให้ Cookie หายไป
  });

  return response;
}