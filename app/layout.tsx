import "./globals.css";
import type { Metadata } from "next";
import { DM_Serif_Display, Space_Grotesk, Noto_Sans_SC } from "next/font/google";
import { Providers } from "./providers";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MemberModal } from "@/components/member-modal";
import { LoadingModal } from "@/components/loading-modal";
import { ToastHost } from "@/components/toast";
import { cn } from "@/lib/utils";
import { MembershipReminder } from "@/components/membership-reminder";

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap"
});

const notoSans = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-sc",
  display: "swap"
});

export const metadata: Metadata = {
  title: "海贸AI - 跨境电商多语言运营工具",
  description:
    "海贸AI - 跨境电商多语言运营工具，TikTok/Shopee/Lazada 一键生成多语言标题、详情、客服话术",
  openGraph: {
    title: "海贸AI - 跨境电商多语言运营工具",
    description: "10x 上新效率，覆盖泰语/越南语/印尼语/马来语",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className={cn(dmSerif.variable, spaceGrotesk.variable, notoSans.variable)}>
        <Providers>
          <SiteHeader />
          <main className="min-h-screen bg-background">{children}</main>
          <SiteFooter />
          <MemberModal />
          <LoadingModal />
          <ToastHost />
          <MembershipReminder />
        </Providers>
      </body>
    </html>
  );
}
