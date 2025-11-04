import { SearchBar } from "@/components/ui/SearchBar";
import { Chip } from "@/components/ui/Chip";
import { RestaurantCard } from "@/components/RestaurantCard";
import { restaurants, categories } from "@/lib/data";
import { BottomNav } from "@/components/ui/BottomNav";

export default function Home() {
  return (
    <div className="min-h-dvh pb-24">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-[color:var(--color-background)]/90 backdrop-blur supports-[backdrop-filter]:backdrop-blur-md border-b border-[color:var(--color-secondary)]">
        <div className="mx-auto max-w-screen-sm container-px py-3 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-[color:var(--color-neutral)]/70">Delivery ? Now</span>
            <h1 className="logo-font text-lg font-semibold tracking-tight text-[color:var(--color-neutral)]">Savor</h1>
          </div>
          <div className="h-9 rounded-full bg-[color:var(--color-surface)] px-3 text-sm grid place-items-center">City</div>
        </div>
        <div className="mx-auto max-w-screen-sm container-px pb-3">
          <SearchBar />
        </div>
        <div className="mx-auto max-w-screen-sm container-px pb-3">
          <div className="no-scrollbar flex gap-2 overflow-x-auto py-1">
            {categories.map((c, i) => (
              <Chip key={c} active={i === 0}>{c}</Chip>
            ))}
          </div>
        </div>
      </header>

      {/* Quick actions */}
      <section className="mx-auto max-w-screen-sm container-px mt-4 grid grid-cols-3 gap-3">
        {[
          { label: "Delivery" },
          { label: "Pickup" },
          { label: "Dine-In" },
        ].map((a) => (
          <div key={a.label} className="card grid place-items-center py-4 text-sm font-medium text-[color:var(--color-neutral)]">
            {a.label}
          </div>
        ))}
      </section>

      {/* Listings */}
      <main className="mx-auto max-w-screen-sm container-px mt-6 space-y-4">
        <h2 className="text-base font-semibold">Popular near you</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {restaurants.map((r) => (
            <RestaurantCard key={r.id} r={r} />
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
