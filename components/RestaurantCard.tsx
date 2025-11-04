import React from "react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";

export type Restaurant = {
  id: string;
  name: string;
  cuisine: string;
  eta: string;
  price: string;
  rating: number;
  image?: string;
  tags?: string[];
};

export function RestaurantCard({ r }: { r: Restaurant }) {
  return (
    <Link href={`/restaurant/${r.id}`}>
      <Card className="overflow-hidden">
        <div className="relative aspect-[16/10] w-full bg-gradient-to-br from-[color:var(--color-secondary)] to-transparent">
          {/* Placeholder visual */}
          <div className="absolute inset-0 grid place-items-center">
            <div className="rounded-2xl bg-primary/10 px-4 py-2 text-sm text-primary">{r.cuisine}</div>
          </div>
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-[color:var(--color-neutral)]">{r.name}</h3>
            <div className="text-sm text-[color:var(--color-neutral)]/70">{r.price}</div>
          </div>
          <div className="mt-1 flex items-center gap-3 text-sm text-[color:var(--color-neutral)]/80">
            <span>? {r.rating.toFixed(1)}</span>
            <span>?</span>
            <span>{r.eta}</span>
          </div>
          {r.tags && (
            <div className="mt-2 flex flex-wrap gap-2">
              {r.tags.map((t) => (
                <span key={t} className="rounded-full bg-[color:var(--color-surface)] px-3 py-1 text-xs text-[color:var(--color-neutral)]/70">
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      </Card>
    </Link>
  );
}
