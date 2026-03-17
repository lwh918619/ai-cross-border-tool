import { Button } from "@/components/ui/button";

export function CtaBanner() {
  return (
    <section className="py-12">
      <div className="mx-auto flex w-[92vw] max-w-6xl flex-col gap-4 rounded-3xl bg-gradient-to-br from-[#f79b72] to-[#6fd4b9] p-10 text-white shadow-card md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl md:text-3xl">准备好让跨境运营更轻松了吗？</h2>
          <p className="mt-2 text-sm text-white/80">
            现在注册，立即获得多语言内容生成配额。
          </p>
        </div>
        <Button size="lg" variant="ghost" className="bg-white text-foreground hover:-translate-y-0.5">
          立即开启免费试用
        </Button>
      </div>
    </section>
  );
}
