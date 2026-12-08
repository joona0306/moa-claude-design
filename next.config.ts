import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      // 서버 액션으로 보낼 수 있는 요청 크기 (기본 1MB). 사진은 브라우저에서 줄여 보내지만 여유를 두고 2MB
      bodySizeLimit: "2mb",
    },
  },
  images: {
    // <Image> 로 보여줄 수 있는 외부 사진 주소: 우리 Vercel Blob 공개 저장소 + 시드 데이터의 Unsplash
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
