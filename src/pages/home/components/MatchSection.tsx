import MatchFilter from "@/features/catalog/components/MatchFilter";

export default function MatchSection() {

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-3xl tracking-wide sm:text-4xl">Todos los partidos</h2>
          <p className="mt-1 text-muted-foreground">Elegí tu partido y asegurá tu lugar en la historia.</p>
        </div>
        <p className="text-sm text-muted-foreground">x resultados disponibles</p>
      </div>

      <MatchFilter />

    </section>
  );

}
