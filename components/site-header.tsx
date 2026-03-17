"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/authStore";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

export function SiteHeader() {
  const { isLoggedIn, user, logout } = useAuthStore();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  function closeMenu() {
    setOpen(false);
  }

  function linkClass(href: string) {
    const isActive = pathname === href;
    return cn(
      "relative rounded-full px-3 py-1 text-sm transition",
      isActive
        ? "text-[#d8674d]"
        : "text-muted hover:text-foreground"
    );
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#efe6db] bg-[#f8f6f1]/90 backdrop-blur">
      <div className="mx-auto flex w-[92vw] max-w-6xl items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3" onClick={closeMenu}>
          <span className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-secondary shadow-lg" />
          <div>
            <div className="text-base font-semibold">海贸AI</div>
            <div className="text-xs text-muted">东南亚跨境运营</div>
          </div>
        </Link>

        <nav
          id="site-nav"
          className={cn(
            "absolute right-4 top-16 flex-col gap-3 rounded-2xl border border-[#efe6db] bg-white p-4 shadow-card md:static md:flex md:flex-row md:items-center md:bg-transparent md:p-0 md:shadow-none",
            open ? "flex" : "hidden"
          )}
        >
          <Link href="/" onClick={closeMenu} className={linkClass("/")}>
            首页
            {pathname === "/" ? (
              <span className="absolute -bottom-1 left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-[#d8674d] transition" />
            ) : null}
          </Link>
          <Link href="/features" onClick={closeMenu} className={linkClass("/features")}>
            功能详情
            {pathname === "/features" ? (
              <span className="absolute -bottom-1 left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-[#d8674d] transition" />
            ) : null}
          </Link>
          <Link href="/results" onClick={closeMenu} className={linkClass("/results")}>
            结果展示
            {pathname === "/results" ? (
              <span className="absolute -bottom-1 left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-[#d8674d] transition" />
            ) : null}
          </Link>
          <Link href="/account" onClick={closeMenu} className={linkClass("/account")}>
            个人中心
            {pathname === "/account" ? (
              <span className="absolute -bottom-1 left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-[#d8674d] transition" />
            ) : null}
          </Link>
          <Link href="/auth" onClick={closeMenu} className={linkClass("/auth")}>
            登录/注册
            {pathname === "/auth" ? (
              <span className="absolute -bottom-1 left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-[#d8674d] transition" />
            ) : null}
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {isLoggedIn ? (
            <>
              <span className="text-sm text-muted">{user?.name}</span>
              <Button variant="ghost" size="sm" onClick={logout}>
                退出
              </Button>
            </>
          ) : (
            <Link href="/auth">
              <Button variant="ghost" size="sm">
                登录
              </Button>
            </Link>
          )}
          <Link href="/account">
            <Button size="sm">个人中心</Button>
          </Link>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#efe6db] md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="打开导航"
          aria-controls="site-nav"
          aria-expanded={open}
        >
          <span className="h-0.5 w-4 bg-foreground" />
        </button>
      </div>
    </header>
  );
}
