// 버튼 모양의 링크 — 이동이 목적이므로 <button>이 아닌 Link로 렌더링한다 (STYLE_GUIDE 6장)
import Link from "next/link";
import type { ReactNode } from "react";

import {
  BUTTON_BASE_CLASS_NAME,
  BUTTON_SHAPE_CLASS_NAMES,
  BUTTON_VARIANT_CLASS_NAMES,
  type ButtonVariant,
} from "@/components/ui/button-class-names";
import { cn } from "@/lib/utils/cn";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
};

export function ButtonLink({ href, children, variant = "primary", className }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(BUTTON_BASE_CLASS_NAME, BUTTON_VARIANT_CLASS_NAMES[variant], BUTTON_SHAPE_CLASS_NAMES.default, className)}
    >
      {children}
    </Link>
  );
}
