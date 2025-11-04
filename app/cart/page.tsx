import { BottomNav } from "@/components/ui/BottomNav";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function CartPage() {
  return (
    <div className="min-h-dvh pb-28">
      <header className="sticky top-0 z-30 bg-[color:var(--color-background)]/90 backdrop-blur border-b border-[color:var(--color-secondary)]">
        <div className="mx-auto max-w-screen-sm container-px py-4">
          <h1 className="text-lg font-semibold">Your order</h1>
        </div>
      </header>

      <main className="mx-auto max-w-screen-sm container-px space-y-4 py-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Margherita Pizza</div>
              <div className="text-sm text-[color:var(--color-neutral)]/70">+ Extra basil</div>
            </div>
            <div className="text-sm">$12.00</div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">House Salad</div>
              <div className="text-sm text-[color:var(--color-neutral)]/70">Lemon dressing</div>
            </div>
            <div className="text-sm">$8.50</div>
          </div>
        </Card>
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-40 touch-safe">
        <div className="mx-auto max-w-screen-sm container-px py-3">
          <Card className="p-4">
            <div className="flex items-center justify-between text-sm">
              <span>Subtotal</span>
              <span>$20.50</span>
            </div>
            <Button className="mt-3 w-full" size="lg">Checkout</Button>
          </Card>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
