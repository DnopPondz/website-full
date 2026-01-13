import { defineConfig } from '@prisma/config';
import dotenv from 'dotenv';

// ต้องเรียกฟังก์ชันนี้เพื่อให้มันอ่านไฟล์ .env ครับ
dotenv.config();

export default defineConfig({
  datasource: {
    url: process.env.DATABASE_URL,
  },
});