import { BottomNav } from "@/components/ui/BottomNav";
import { Card } from "@/components/ui/Card";

function Step({ title, time, active }: { title: string; time?: string; active?: boolean }) {
  return (
    <div className="relative pl-6">
      <div className="absolute left-0 top-1.5 h-3 w-3 rounded-full" style={{ background: active ? "var(--primary)" : "var(--color-secondary)" }} />
      <div className="text-sm font-medium">{title}</div>
      {time && <div className="text-xs text-[color:var(--color-neutral)]/70">{time}</div>}
    </div>
  );
}

export default function OrdersPage() {
  return (
    <div className="min-h-dvh pb-24">
      <header className="sticky top-0 z-30 bg-[color:var(--color-background)]/90 backdrop-blur border-b border-[color:var(--color-secondary)]">
        <div className="mx-auto max-w-screen-sm container-px py-4">
          <h1 className="text-lg font-semibold">Order tracking</h1>
        </div>
      </header>

      <main className="mx-auto max-w-screen-sm container-px space-y-4 py-6">
        <Card className="p-4">
          <div className="mb-3 text-sm text-[color:var(--color-neutral)]/80">Order #4821 ? Ember & Oak</div>
          <div className="space-y-4">
            <Step title="Order placed" time="12:12" active />
            <Step title="Being prepared" time="12:18" active />
            <Step title="Out for delivery" />
            <Step title="Delivered" />
          </div>
        </Card>
      </main>

      <BottomNav />
    </div>
  );
}
