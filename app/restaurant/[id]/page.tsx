"use client";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function RestaurantDetail() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  return (
    <div className="min-h-dvh pb-28">
      <header className="sticky top-0 z-30 bg-[color:var(--color-background)]/90 backdrop-blur border-b border-[color:var(--color-secondary)]">
        <div className="mx-auto max-w-screen-sm container-px py-3 flex items-center gap-3">
          <button onClick={() => router.back()} className="rounded-full bg-[color:var(--color-surface)] px-3 py-2 text-sm">Back</button>
          <h1 className="text-base font-semibold">Restaurant #{params.id}</h1>
        </div>
      </header>

      <div className="mx-auto max-w-screen-sm">
        <div className="container-px">
          <div className="relative aspect-[16/9] w-full rounded-[var(--radius-lg)] bg-gradient-to-br from-[color:var(--color-secondary)] to-transparent" />
        </div>

        <main className="container-px space-y-3 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Ember & Oak</h2>
              <div className="text-sm text-[color:var(--color-neutral)]/70">Modern American ? $$ ? 20?30 min</div>
            </div>
            <div className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">? 4.7</div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Card className="p-4">
              <div className="font-medium">Margherita Pizza</div>
              <div className="text-sm text-[color:var(--color-neutral)]/70">San Marzano, basil, mozzarella</div>
              <div className="mt-2 text-sm">$12.00</div>
              <Button className="mt-3 w-full" size="sm">Add</Button>
            </Card>
            <Card className="p-4">
              <div className="font-medium">Grilled Salmon</div>
              <div className="text-sm text-[color:var(--color-neutral)]/70">Herb butter, lemon</div>
              <div className="mt-2 text-sm">$18.50</div>
              <Button className="mt-3 w-full" size="sm" variant="secondary">Add</Button>
            </Card>
          </div>
        </main>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-40 touch-safe">
        <div className="mx-auto max-w-screen-sm container-px py-3">
          <Card className="flex items-center justify-between p-3">
            <div>
              <div className="text-sm">2 items</div>
              <div className="text-xs text-[color:var(--color-neutral)]/70">Ready in ~25 min</div>
            </div>
            <Button size="lg">View order</Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
