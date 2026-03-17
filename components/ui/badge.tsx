import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Badge 组件（用于标签/状态展示）
 */
export function Badge({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold text-white",
        className
      )}
      {...props}
    />
  );
}
