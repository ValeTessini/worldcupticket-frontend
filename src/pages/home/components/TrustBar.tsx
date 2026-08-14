import { CreditCard, ShieldCheck, Zap } from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: 'Entradas oficiales',
    text: 'Garantía de autenticidad en cada compra.',
  },
  {
    icon: Zap,
    title: 'Entrega instantánea',
    text: 'Tu entrada digital con QR al confirmar el pago.',
  },
  { icon: CreditCard, title: 'Pago seguro', text: 'Procesado con Mercado Pago en cuotas.' },
];

export default function TrustBar() {
  return (
    <section className="border-y border-border/60 bg-card/50">
      <div className="grid mx-auto max-w-6xl gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6">
        {features.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex gap-3 items-start">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/15">
              <Icon className="text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">{title}</h3>
              <p className="text-sm text-muted-foreground">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
