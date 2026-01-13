/** @type {import('next').NextConfig} */
const nextConfig = {
  // เพิ่มบรรทัดนี้ครับ
  serverExternalPackages: ['@prisma/client'],
};

export default nextConfig;