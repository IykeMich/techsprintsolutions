import type { ReactNode } from "react";
import { cn } from "@/components/lib/cn";

export default function Container({
  children,
  className,
  as: As = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer" | "main" | "article";
}) {
  return (
    <As
      className={cn(
        "mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-12",
        className,
      )}
    >
      {children}
    </As>
  );
}
