"use client";
import React from "react";
import clsx from "clsx";

type ChipProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
};

export function Chip({ active, className, children, ...props }: ChipProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center rounded-full px-4 h-9 text-sm",
        active ? "bg-primary text-background" : "bg-[color:var(--color-surface)]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
