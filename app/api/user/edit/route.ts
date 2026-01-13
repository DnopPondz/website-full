import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { jwtVerify } from 'jose';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'secret');

export async function PATCH(req: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('auth_token')?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 1. ตรวจสอบความถูกต้องของ Token
    const { payload } = await jwtVerify(token, JWT_SECRET);
    const userId = payload.userId as string;

    // 2. รับข้อมูลที่ต้องการแก้ไข
    const { name, bio } = await req.json();

    // 3. อัปเดตข้อมูลใน Prisma
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { name, bio },
    });

    return NextResponse.json({
      message: "Profile updated successfully",
      user: { name: updatedUser.name, bio: updatedUser.bio }
    });
  } catch (error) {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}