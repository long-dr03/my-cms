import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Trường Trung học WTF - Nơi khởi đầu tương lai",
  description: "Trang thông tin chính thức của Trường Trung học WTF. Môi trường học tập hiện đại, sáng tạo và chất lượng quốc tế. Đăng ký tuyển sinh ngay hôm nay!",
  keywords: ["WTF School", "trường trung học", "giáo dục", "tuyển sinh", "học bổng", "đào tạo quốc tế"],
  openGraph: {
    type: "website",
    url: "https://wtf-school.edu.vn/",
    title: "Trường Trung học WTF - Nơi khởi đầu tương lai",
    description: "Trang thông tin chính thức của Trường Trung học WTF. Môi trường học tập hiện đại, sáng tạo và chất lượng quốc tế.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        width: 1000,
        height: 600,
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trường Trung học WTF - Nơi khởi đầu tương lai",
    description: "Trang thông tin chính thức của Trường Trung học WTF. Môi trường học tập hiện đại, sáng tạo và chất lượng quốc tế.",
    images: ["https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
