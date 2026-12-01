// 버튼 모양의 링크 — 이동이 목적이므로 <button>이 아닌 Link로 렌더링한다 (STYLE_GUIDE 6장)
// 앱 스토어처럼 사이트 밖 주소는 isExternal로 새 탭에서 열고, 스크린리더에도 새 탭임을 알린다
import Link from "next/link";
import type { ReactNode } from "react";

import {
  BUTTON_BASE_CLASS_NAME,
  BUTTON_SHAPE_CLASS_NAMES,
  BUTTON_VARIANT_CLASS_NAMES,
  type ButtonShape,
  type ButtonVariant,
} from "@/components/ui/button-class-names";
import { NEW_TAB_NOTICE } from "@/content/site";
import { cn } from "@/lib/utils/cn";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  shape?: ButtonShape;
  isExternal?: boolean;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  shape = "default",
  isExternal = false,
  className,
}: ButtonLinkProps) {
  const linkClassName = cn(
    BUTTON_BASE_CLASS_NAME,
    BUTTON_VARIANT_CLASS_NAMES[variant],
    BUTTON_SHAPE_CLASS_NAMES[shape],
    className,
  );

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={linkClassName}>
        {children}
        <span className="sr-only"> {NEW_TAB_NOTICE}</span>
      </a>
    );
  }
  return (
    <Link href={href} className={linkClassName}>
      {children}
    </Link>
  );
}
