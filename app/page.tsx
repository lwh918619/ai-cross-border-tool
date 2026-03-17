import { FeatureCard } from "@/components/feature-card";
import { SectionTitle } from "@/components/section-title";
import { CtaBanner } from "@/components/cta-banner";
import { PlanCard } from "@/components/plan-card";
import { FEATURES, MEMBERSHIP_PLANS } from "@/lib/constants";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LimitedOfferTimer } from "@/components/limited-offer-timer";

export default function HomePage() {
  return (
    <div className="page-enter home-page">
      <section className="relative overflow-hidden bg-[#f8f6f1] pb-16 pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,185,123,0.45),transparent_50%),radial-gradient(circle_at_85%_10%,rgba(111,212,185,0.35),transparent_45%),radial-gradient(circle_at_50%_80%,rgba(106,139,255,0.2),transparent_50%)]" />
        <div className="relative mx-auto grid w-[92vw] max-w-6xl gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#d8674d]">
              TikTok Shop / Shopee / Lazada 专属
            </p>
            <h1 className="mt-4 text-4xl leading-tight md:text-5xl">
              AI 多语言跨境运营工具
              <span className="block text-primary hero-title-gradient">一站式搞定标题、详情、客服与竞品分析</span>
            </h1>
            <p className="mt-4 text-sm text-muted md:text-base">
              输入中文即可输出东南亚本地化内容，解决语言不通与本地化运营难题。
              覆盖商品上架、客服响应、竞品分析全流程。
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button size="lg" className="pulse-soft">免费生成首条</Button>
              <Link href="/features">
                <Button variant="ghost" size="lg">
                  查看核心功能
                </Button>
              </Link>
            </div>
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl border border-[#efe6db] bg-white p-4 shadow-card">
                <div className="text-xs text-muted">覆盖平台</div>
                <div className="mt-1 font-semibold">TikTok Shop · Shopee · Lazada</div>
              </div>
              <div className="rounded-2xl border border-[#efe6db] bg-white p-4 shadow-card">
                <div className="text-xs text-muted">支持语种</div>
                <div className="mt-1 font-semibold">泰语 · 越南语 · 印尼语 · 马来语 · 英语</div>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-[#efe6db] bg-white p-6 shadow-card">
            <div className="flex gap-2">
              <span className="rounded-full bg-primary px-3 py-1 text-xs text-white">实时生成</span>
              <span className="rounded-full bg-[#ffe6da] px-3 py-1 text-xs text-[#d8674d]">多语言</span>
            </div>
            <div className="mt-6 space-y-4 text-sm">
              <div className="border-b border-dashed border-[#efe6db] pb-3">
                <div className="text-xs text-muted">AI 商品标题</div>
                <div className="mt-1 font-semibold">“免煮速食” → 泰语爆款标题</div>
              </div>
              <div className="border-b border-dashed border-[#efe6db] pb-3">
                <div className="text-xs text-muted">AI 详情页</div>
                <div className="mt-1 font-semibold">卖点分层 + 场景化文案</div>
              </div>
              <div>
                <div className="text-xs text-muted">客服话术</div>
                <div className="mt-1 font-semibold">退货 / 物流 / 尺码常见问题</div>
              </div>
            </div>
            <Button size="sm" className="mt-6 w-full">生成并保存到素材库</Button>
          </div>
        </div>
      </section>

      <section className="mx-auto w-[92vw] max-w-6xl py-8">
        <div className="rounded-2xl border border-[#efe6db] bg-white p-6 shadow-card">
          <div className="text-sm text-muted">信任推荐</div>
          <div className="mt-2 text-lg font-semibold">已有 500+ 跨境卖家使用</div>
          <div className="mt-4 grid gap-3 md:grid-cols-6">
            {[
              "海运家",
              "本地仓",
              "选品通",
              "跨境快线",
              "物流优选",
              "东南亚达人"
            ].map((item) => (
              <div key={item} className="rounded-full border border-[#efe6db] bg-[#faf8f4] px-3 py-2 text-center text-xs">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-[92vw] max-w-6xl gap-4 py-10 md:grid-cols-4">
        {[
          "10x 上新效率",
          "30+ 本地化模板",
          "20+ 热词维度",
          "100% 素材沉淀"
        ].map((item) => (
          <div key={item} className="rounded-2xl border border-[#efe6db] bg-white p-5 text-center">
            <div className="text-2xl font-semibold">{item.split(" ")[0]}</div>
            <div className="mt-1 text-sm text-muted">{item.split(" ")[1]}</div>
          </div>
        ))}
      </section>

      <section className="mx-auto w-[92vw] max-w-6xl py-12">
        <SectionTitle
          eyebrow="6 个 MVP 核心功能"
          title="和 App 完全对齐的核心能力"
          description="每一项都围绕东南亚跨境卖家真实痛点设计，开箱即用。"
        />
        <div className="grid gap-5 md:grid-cols-3">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.key} feature={feature} />
          ))}
        </div>
      </section>

      <section className="mx-auto w-[92vw] max-w-6xl py-6">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { name: "越南站卖家", quote: "3 天完成 30 个 SKU 多语言上新" },
            { name: "泰国站卖家", quote: "客服话术统一后差评下降明显" },
            { name: "印尼站卖家", quote: "竞品分析节省了选品时间" }
          ].map((item) => (
            <div key={item.name} className="rounded-2xl border border-[#efe6db] bg-white p-5 shadow-card">
              <div className="text-sm font-semibold">{item.name}</div>
              <p className="mt-2 text-sm text-muted">“{item.quote}”</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-[92vw] max-w-6xl py-12">
        <SectionTitle
          eyebrow="跨境运营工作流"
          title="从选品到上新 4 步到位"
          description="把复杂流程拆成 4 步，让运营新人也能快速上手。"
        />
        <div className="grid gap-4 md:grid-cols-4">
          {[
            "竞品洞察：分析热卖卖点",
            "多语言生成：标题详情客服",
            "素材沉淀：可复用可编辑",
            "快速上新：缩短上架周期"
          ].map((text, index) => (
            <div key={text} className="rounded-2xl border border-[#efe6db] bg-white p-5">
              <div className="text-sm font-semibold text-primary">0{index + 1}</div>
              <div className="mt-3 text-sm text-muted">{text}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#f3efe8] py-12">
        <div className="mx-auto w-[92vw] max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SectionTitle
              eyebrow="会员订阅"
              title="价格和 App 完全一致"
              description="适合中小卖家的高性价比方案，随时升级或降级。"
            />
            <div className="rounded-full border border-[#ffe6da] bg-white px-4 py-2 text-xs text-[#d8674d]">
              7天无理由退款
            </div>
          </div>
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <LimitedOfferTimer />
            <div className="rounded-full border border-[#ffe6da] bg-[#fff4ee] px-3 py-1 text-xs text-[#d8674d]">
              新用户首月 5 折
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {MEMBERSHIP_PLANS.map((plan, index) => (
              <PlanCard key={plan.id} plan={plan} highlight={index === 2} />
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#efe6db] bg-white p-6 shadow-card">
            <div className="text-sm font-semibold">功能对比</div>
            <div className="mt-4 grid gap-3 text-sm md:grid-cols-4">
              <div className="text-muted">功能</div>
              <div className="font-semibold">免费版</div>
              <div className="font-semibold">季卡</div>
              <div className="font-semibold">年卡</div>
              <div className="text-muted">标题/详情/话术</div>
              <div>×</div>
              <div>√</div>
              <div>√</div>
              <div className="text-muted">翻译功能</div>
              <div>√</div>
              <div>√</div>
              <div>√</div>
              <div className="text-muted">竞品分析</div>
              <div>×</div>
              <div>√</div>
              <div>√</div>
              <div className="text-muted">素材库</div>
              <div>√</div>
              <div>√</div>
              <div>√</div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-[92vw] max-w-6xl py-12">
        <SectionTitle
          eyebrow="定制服务"
          title="更易落地的增值方案"
          description="适合需要快速提升转化与店铺本地化的卖家。"
        />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-[#efe6db] bg-white p-6 shadow-card">
            <h3 className="text-lg font-semibold">单商品详情优化</h3>
            <p className="mt-2 text-sm text-muted">￥499 / 商品</p>
            <p className="mt-3 text-sm text-muted">结构优化、卖点重写、竞品对比分析。</p>
          </div>
          <div className="rounded-2xl border border-[#efe6db] bg-white p-6 shadow-card">
            <h3 className="text-lg font-semibold">全店本地化包装</h3>
            <p className="mt-2 text-sm text-muted">￥999 - ￥1999 / 店</p>
            <p className="mt-3 text-sm text-muted">统一语言风格与客服口径，提升整体信任感。</p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-[92vw] max-w-6xl py-12">
        <SectionTitle
          eyebrow="分销变现"
          title="对接跨境生态伙伴，赚分销佣金"
          description="物流、ERP、选品工具等合作资源开放，助力卖家降本增效。"
        />
        <div className="grid gap-4 md:grid-cols-3">
          {["跨境物流", "ERP 系统", "选品工具"].map((item) => (
            <div key={item} className="rounded-2xl border border-[#efe6db] bg-white p-6 shadow-card">
              <h3 className="text-lg font-semibold">{item}</h3>
              <p className="mt-2 text-sm text-muted">一键对接本地资源，降低运营成本。</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-[92vw] max-w-6xl py-10">
        <div className="rounded-2xl border border-[#efe6db] bg-white p-6 shadow-card">
          <div className="text-sm text-muted">合作伙伴 / 媒体报道</div>
          <div className="mt-4 grid gap-3 md:grid-cols-6">
            {[
              "跨境星球",
              "电商早报",
              "全球仓配",
              "出海观",
              "卖家说",
              "海贸周刊"
            ].map((item) => (
              <div key={item} className="rounded-full border border-[#efe6db] bg-[#faf8f4] px-3 py-2 text-center text-xs">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
