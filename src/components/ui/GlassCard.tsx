import type { ComponentPropsWithoutRef } from "react";

type GlassCardProps = ComponentPropsWithoutRef<"div">;

export function GlassCard({
  children,
  className = "",
  ...props
}: GlassCardProps) {
  return (
    <div
      className={`glass-surface p-5 sm:p-6 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}