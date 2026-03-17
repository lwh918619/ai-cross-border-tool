import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#efe6db] bg-white">
      <div className="mx-auto grid w-[92vw] max-w-6xl gap-8 py-12 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-semibold">海贸AI</h3>
          <p className="mt-2 text-sm text-muted">
            专为 TikTok Shop、Shopee、Lazada 东南亚卖家打造的 AI 多语言运营平台。
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold">产品</h4>
          <div className="mt-3 flex flex-col gap-2 text-sm text-muted">
            <Link href="/features">核心功能</Link>
            <Link href="/results">结果展示</Link>
            <Link href="/auth">登录注册</Link>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold">资源</h4>
          <div className="mt-3 flex flex-col gap-2 text-sm text-muted">
            <Link href="/account">个人中心</Link>
            <Link href="/">返回顶部</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}





