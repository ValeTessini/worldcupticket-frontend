import CheckoutSummary from "./components/CheckoutSummary";
import PaymentSection from "./components/PaymentSection";

export default function CheckoutPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl tracking-wide sm:text-4xl">
        Finalizar compra
      </h1>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <PaymentSection />
        </div>

        <aside className="lg:sticky lg:top-20 lg:self-start">
          <CheckoutSummary />
        </aside>
      </div>
    </section>
  );
}
