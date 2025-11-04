import React from "react";
import clsx from "clsx";

type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  hoverable?: boolean;
};

export function Card({ hoverable = true, className, ...props }: CardProps) {
  return (
    <div
      className={clsx(
        "card border border-transparent",
        hoverable && "hover:border-[color:var(--color-secondary)]",
        className
      )}
      {...props}
    />
  );
}
