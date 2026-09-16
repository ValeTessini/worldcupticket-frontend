import Logo from '@/shared/components/Logo';
import stadium from '@/assets/stadium-2.webp';

export default function AuthAside() {
  return (
    <aside className="relative hidden overflow-hidden lg:flex lg:w-1/2">
      {/* Capa 1: la foto */}
      <img src={stadium} alt="" className="absolute inset-0 size-full object-cover" />

      {/* Capa 2: degradado que la funde con el fondo y da contraste al texto */}
      <div className="absolute inset-0 bg-linear-to-t from-background via-background/70 to-background/30" />

      {/* Capa 3: el contenido, del logo arriba al texto abajo */}
      <div className="relative flex w-full flex-col justify-between p-10">
        <Logo />

        <div>
          <h2 className="max-w-sm text-balance font-display text-4xl leading-tight tracking-wide">
            TU ASIENTO EN LA HISTORIA DEL MUNDIAL
          </h2>
          <p className="mt-3 max-w-sm text-muted-foreground">
            Creá tu cuenta para gestionar tus entradas digitales, ver tus QR y recibir novedades de
            tus selecciones.
          </p>
        </div>
      </div>
    </aside>
  );
}
