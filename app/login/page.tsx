import { redirect } from "next/navigation";

/**
 * 登录页兼容路由
 * - 统一跳转到 /auth
 */
export default function LoginPage() {
  redirect("/auth");
}
