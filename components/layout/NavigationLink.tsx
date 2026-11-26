"use client";

// 현재 경로와 같은 메뉴에 aria-current와 강조 색을 주는 링크
// 현재 경로(usePathname)는 브라우저에서만 읽을 수 있어 이 링크만 클라이언트 컴포넌트로 분리한다
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

type NavigationLinkProps = {
  href: string;
  children: ReactNode;
};

export function NavigationLink({ href, children }: NavigationLinkProps) {
  const pathname = usePathname();
  const isCurrent = pathname === href;

  return (
    <Link
      href={href}
      aria-current={isCurrent ? "page" : undefined}
      className={cn(
        "text-body font-medium transition-colors duration-150 ease-out hover:text-primary",
        isCurrent ? "text-primary" : "text-ink",
      )}
    >
      {children}
    </Link>
  );
}
