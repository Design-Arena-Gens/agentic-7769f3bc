import { BottomNav } from "@/components/ui/BottomNav";
import { Card } from "@/components/ui/Card";

export default function FavoritesPage() {
  return (
    <div className="min-h-dvh pb-24">
      <header className="sticky top-0 z-30 bg-[color:var(--color-background)]/90 backdrop-blur border-b border-[color:var(--color-secondary)]">
        <div className="mx-auto max-w-screen-sm container-px py-4">
          <h1 className="text-lg font-semibold">Saved favorites</h1>
        </div>
      </header>

      <main className="mx-auto max-w-screen-sm container-px space-y-4 py-6">
        <Card className="p-6 text-sm text-[color:var(--color-neutral)]/80">
          You haven?t saved anything yet. Explore and tap the heart to add
          favorites.
        </Card>
      </main>

      <BottomNav />
    </div>
  );
}
