import { cn } from "@/components/lib/cn";

export default function SectionLabel({
  label,
  highlight,
  className,
}: {
  label: string;
  highlight?: string;
  className?: string;
}) {
  return (
    <span className={cn("text-eyebrow inline-flex items-center gap-2", className)}>
      <span aria-hidden="true" className="text-cyan">//</span>
      <span>
        {label}
        {highlight && (
          <>
            {" "}
            <span className="text-cyan">{highlight}</span>
          </>
        )}
      </span>
    </span>
  );
}
