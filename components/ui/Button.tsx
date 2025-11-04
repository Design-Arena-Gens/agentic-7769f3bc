"use client";
import React from "react";
import clsx from "clsx";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
};

export function Button({
  variant = "primary",
  size = "md",
  leftIcon,
  rightIcon,
  fullWidth,
  className,
  children,
  ...props
}: ButtonProps) {
  const base = "inline-flex items-center justify-center rounded-[var(--radius-md)] font-medium transition-all active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-accent)]";

  const sizes = {
    sm: "h-9 px-3 text-sm gap-2",
    md: "h-11 px-4 text-base gap-2.5",
    lg: "h-12 px-5 text-base gap-3",
  } as const;

  const variants = {
    primary:
      "bg-primary text-background shadow-[var(--shadow)] hover:brightness-[1.05]",
    secondary:
      "bg-secondary/80 text-[color:var(--color-neutral)] hover:bg-secondary",
    ghost:
      "bg-transparent text-[color:var(--color-neutral)] hover:bg-[color:var(--color-surface)]",
    outline:
      "border border-[color:var(--color-secondary)] text-[color:var(--color-neutral)] hover:bg-[color:var(--color-surface)]",
  } as const;

  return (
    <button
      className={clsx(
        base,
        sizes[size],
        variants[variant],
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {leftIcon && <span className="shrink-0">{leftIcon}</span>}
      <span className="truncate">{children}</span>
      {rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
}
