"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMemberStore } from "@/store/memberStore";
import axios from "axios";
import { toast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function TitleGeneratePage() {
  const router = useRouter();
  const { checkGeneratePermission, useGenerateCount } = useMemberStore();
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    // 1. 先校验权限
    const { canUse, message } = checkGeneratePermission();
    if (!canUse) {
      toast({
        title: "权限不足",
        description: message,
        variant: "destructive"
      });
      router.push("/pricing");
      return;
    }

    if (!input.trim()) {
      toast({ title: "请输入产品卖点", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      // 2. 调用AI生成接口
      const res = await axios.post("/api/ai/generate-title", {
        productDesc: input
      });

      if (res.data.code === 0) {
        setResult(res.data.data.title);
        // 3. 扣减使用次数
        useGenerateCount();
        toast({ title: "生成成功" });
      }
    } catch (error) {
      console.error("生成失败：", error);
      toast({ title: "生成失败", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">AI商品标题生成</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <Textarea
            placeholder="请输入产品卖点、参数、目标人群等信息"
            rows={8}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <Button
            className="w-full py-6 text-lg"
            onClick={handleGenerate}
            disabled={loading}
          >
            {loading ? "生成中..." : "一键生成爆款标题"}
          </Button>
        </div>
        <div className="border rounded-lg p-6 bg-white min-h-[300px]">
          <h3 className="font-bold mb-4">生成结果</h3>
          {result ? (
            <p className="text-lg">{result}</p>
          ) : (
            <p className="text-gray-400">生成的标题会显示在这里</p>
          )}
        </div>
      </div>
    </div>
  );
}
