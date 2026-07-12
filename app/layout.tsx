import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

const title = "Flip Through My Journey · Jeon Yunmin";
const description = "제품의 아이디어를 실제로 만질 수 있는 경험으로 만드는 Product Engineer 전윤민의 인터랙티브 커리어 카드입니다.";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const imageUrl = `${protocol}://${host}/og.png`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: [{ url: imageUrl, width: 1747, height: 909, alt: "Flip Through My Journey career card deck" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
