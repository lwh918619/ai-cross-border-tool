"use client";

import { useState } from "react";
import { FeatureCard } from "@/components/feature-card";
import { LanguageSelector } from "@/components/language-selector";
import { PlatformSelector } from "@/components/platform-selector";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { FEATURES } from "@/lib/constants";
import { Language, Platform } from "@/lib/types";
import { useToastStore } from "@/store/toastStore";
import { useUiStore } from "@/store/uiStore";
import { useMaterialStore } from "@/store/materialStore";

export default function FeaturesPage() {
  const [platform, setPlatform] = useState<Platform>("tiktok");
  const [language, setLanguage] = useState<Language>("th");
  const [input, setInput] = useState("");
  const { push } = useToastStore();
  const { showLoading, hideLoading } = useUiStore();
  const { addMaterial } = useMaterialStore();

  async function handleGenerate() {
    if (!input.trim()) {
      push("请输入商品信息", "error");
      return;
    }

    showLoading("正在生成");
    await new Promise((resolve) => setTimeout(resolve, 800));
    hideLoading();

    const result = `【${platform} / ${language}】${input.slice(0, 40)}`;
    addMaterial(result);
    push("生成成功，可在结果展示页查看", "success");
  }

  return (
    <div className="mx-auto w-[92vw] max-w-6xl py-12">
      <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h1 className="text-3xl md:text-4xl">核心功能</h1>
          <p className="mt-3 text-sm text-muted">
            选择平台与语种，快速体验 AI 生成流程。免费用户仅可体验翻译功能。
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {FEATURES.map((feature) => (
              <FeatureCard key={feature.key} feature={feature} />
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-[#efe6db] bg-white p-6 shadow-card">
          <h2 className="text-xl">快速生成区</h2>
          <div className="mt-4 grid gap-4">
            <PlatformSelector value={platform} onChange={setPlatform} />
            <LanguageSelector value={language} onChange={setLanguage} />
            <div className="flex flex-col gap-1">
              <label className="text-xs text-muted">商品描述</label>
              <Textarea
                placeholder="输入商品材质、卖点、适用场景等信息"
                value={input}
                onChange={(event) => setInput(event.target.value)}
              />
            </div>
            <Button onClick={handleGenerate}>立即生成</Button>
          </div>
        </div>
      </div>
    </div>
  );
}





