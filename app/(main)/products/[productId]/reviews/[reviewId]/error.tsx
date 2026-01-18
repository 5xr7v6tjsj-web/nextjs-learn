"use client";
import { useRouter } from "next/navigation";
// 用于将非紧急的更新标记为“过渡（transition）”，从而让 UI 保持响应性（例如在输入、搜索等场景中避免阻塞）。
import { startTransition } from "react";

export default function ReviewError({
  error,
  reset, // 仅重新挂载（re-mount）触发错误的客户端组件子树
}: {
  error: Error;
  reset: () => void;
}) {
  const router = useRouter();
  const reload = () => {
    startTransition(() => {
      // 只有 refresh() 会更新服务端数据，但不会清除客户端错误边界的已捕获错误；
      // 只有 reset() 会重置客户端边界，但不会强制重新获取服务端数据。
      // 两者一起才能既清除错误状态又拿到最新的服务端数据，保证组件完整重试。
      router.refresh();
      reset();
    });
  };
  return (
    <>
      <h1>{error.message}</h1>
      <button onClick={() => reload()}>Try again</button>
    </>
  );
}
