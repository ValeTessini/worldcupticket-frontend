import heroStadium from '@/assets/hero-stadium.webp';

const stats = [
  { value: '104', label: 'Partidos' },
  { value: '16', label: 'Sedes' },
  { value: '48', label: 'Selecciones' },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroStadium})` }}
      />

      <div className="absolute inset-0 bg-linear-to-t from-background via-background/85 to-background/40" />
      <div className="absolute inset-0 bg-linear-to-r from-background/90 to-transparent" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-5 px-4 pb-20 pt-24 sm:px-6 sm:pt-32">
        <span className="px-3 py-1 text-xs text-accent rounded-full border border-accent/40 bg-accent/10 font-semibold uppercase tracking-widest">
          ● MUNDIAL 2026 · USA · MÉXICO · CANADÁ
        </span>

        <h1 className="font-display text-6xl md:text-7xl leading-none">
          {' '}
          VIVÍ EL MUNDIAL <br /> <span className="text-primary">DESDE LA TRIBUNA</span>
        </h1>

        <p className="text-muted-foreground">
          Entradas oficiales para todos los partidos, desde la fase de grupos <br /> hasta la gran
          final. Pago 100% seguro y entrada digital al instante.
        </p>

        <div className="mt-5 flex gap-12">
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col">
              <span className="font-display text-accent text-4xl">{value}</span>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
