"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const items = [
  { href: "/", label: "Discover" },
  { href: "/favorites", label: "Favorites" },
  { href: "/orders", label: "Orders" },
  { href: "/cart", label: "Cart" },
];

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 touch-safe">
      <div className="mx-auto max-w-screen-sm rounded-[var(--radius-lg)] bg-[color:var(--color-surface)]/90 backdrop-blur supports-[backdrop-filter]:backdrop-blur-md border border-[color:var(--color-secondary)]">
        <ul className="grid grid-cols-4">
          {items.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href} className="text-center">
                <Link
                  href={item.href}
                  className={clsx(
                    "block py-3 text-sm",
                    active ? "text-primary font-medium" : "text-[color:var(--color-neutral)]/80"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
