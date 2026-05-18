import { type ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "live" | "default" | "success" | "warning";
  className?: string;
}

const variantClasses: Record<NonNullable<BadgeProps["variant"]>, string> = {
  live:    "bg-red-600 text-white animate-pulse",
  default: "bg-zinc-200 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200",
  success: "bg-green-600 text-white",
  warning: "bg-yellow-500 text-black",
};

export default function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
