import type { VenueLayout } from '@/shared/components/InteractiveVenueMap';
import type { StadiumLayoutKey } from '@/features/catalog/types';

/**
 * Sirve de default para los 15 estadios sin mapa propio — el seeder les
 * pone siempre los mismos 4 sectores: general-norte, general-sur,
 * platea-central, palco-vip.
 *
 * Es una tribuna con las esquinas cortadas (octágono) alrededor de una
 * cancha rectangular — la forma típica de los estadios de fútbol americano
 * que se usan en la mayoría de las sedes del Mundial 2026.
 */
export const GENERIC_LAYOUT: VenueLayout = {
  viewBox: '0 0 400 280',

  pitchPath:
    'M139,95 H261 Q275,95 275,109 V171 Q275,185 261,185 H139 Q125,185 125,171 V109 Q125,95 139,95 Z ' +
    'M200,95 V185 ' +
    'M186,140 A14,14 0 1,1 214,140 A14,14 0 1,1 186,140 ' +
    'M198.5,140 A1.5,1.5 0 1,1 201.5,140 A1.5,1.5 0 1,1 198.5,140 ' +
    'M125,113 H149 V167 H125 ' +
    'M125,128 H133 V152 H125 ' +
    'M275,167 H251 V113 H275 ' +
    'M275,152 H267 V128 H275',

  zones: [
    // Tribuna norte: todo el borde superior, incluidas las dos esquinas.
    { id: 'general-norte', path: 'M20,60 L60,20 L340,20 L380,60 L280,90 L120,90 Z' },

    // Tribuna sur: espejo de la norte.
    { id: 'general-sur', path: 'M20,220 L120,190 L280,190 L380,220 L340,260 L60,260 Z' },

    // Platea central: los dos laterales, sin esquinas — un mismo sector, dibujado en dos piezas.
    { id: 'platea-central', path: 'M374,64 L374,216 L284,186 L284,94 Z' },
    { id: 'platea-central', path: 'M26,64 L116,94 L116,186 L26,216 Z' },

    // Palco VIP: un box chico, recortado dentro de la tribuna sur.
    {
      id: 'palco-vip',
      path: 'M175,225 H225 Q230,225 230,230 V245 Q230,250 225,250 H175 Q170,250 170,245 V230 Q170,225 175,225 Z',
    },
  ],
};

/**
 * El mapa real del estadio Azteca, diseñado en Figma: 3 anillos (especial
 * bajo / palcos / superior) x 4 lados. Sus 12 ids coinciden con los 12
 * sectores que el backend siembra específicamente para este estadio.
 *
 * Tres formas del diseño original venían con el sentido de giro invertido
 * respecto del resto (harían un agujero al combinarse en un solo <path> con
 * fill-rule "nonzero" — mismo problema que tuvimos con el círculo central):
 * la caja grande y la caja chica del lado este, y la muesca chica del oeste.
 * Están corregidas acá invirtiendo el orden de sus puntos — el dibujo es
 * idéntico, solo cambia en qué sentido se recorre.
 */
export const AZTECA_LAYOUT: VenueLayout = {
  viewBox: '0 0 400 280',

  pitchPath:
    'M257.5 182.5H200H143.5C136.32 182.5 130.5 176.68 130.5 169.5V109.5C130.5 102.32 136.32 96.5 143.5 96.5H257.5C264.68 96.5 270.5 102.32 270.5 109.5V139.5V169.5C270.5 176.68 264.68 182.5 257.5 182.5Z ' +
    'M200 140V96.5V182.5 ' +
    // Círculo central: mismo sweep-flag "seguro" que ya usábamos, con el radio nuevo.
    'M187.5,140 A12.5,12.5 0 1,1 212.5,140 A12.5,12.5 0 1,1 187.5,140 ' +
    // Área + área chica del oeste — venían con el giro correcto, sin tocar.
    'M130.555 113.023L152.5 113L152.555 165L130.555 165.023Z ' +
    'M130.515 127.023L137.515 127.016L137.527 139.016L137.54 151.016L130.54 151.023 ' +
    // Área + área chica del este — invertidas (ver comentario de arriba).
    'M270.5 113.5V165.5H248.5V113.5H270.5Z ' +
    'M270.5 151.5H263.5V139.5V127.5H270.5',

  zones: [
    { id: 'especial-bajo-norte', path: 'M259.793 89.5L274.793 74.5H126.207L141.207 89.5H259.793Z' },
    { id: 'palcos-norte', path: 'M278.793 70.5L289.793 59.5H111.207L122.207 70.5H278.793Z' },
    { id: 'superior-norte', path: 'M293.793 55.5L321.793 27.5H79.207L107.207 55.5H293.793Z' },

    {
      id: 'especial-bajo-sur',
      path: 'M259.793 189.5L274.793 204.5H126.207L141.207 189.5H259.793Z',
    },
    { id: 'palcos-sur', path: 'M278.793 208.5L289.793 219.5H111.207L122.207 208.5H278.793Z' },
    { id: 'superior-sur', path: 'M293.793 223.5L321.793 251.5H79.207L107.207 223.5H293.793Z' },

    {
      id: 'especial-bajo-oeste',
      path: 'M121.5 177.5L128.5 184.5L115 198L109.75 192.75L104.5 187.5V90.5L114.5 80.5L128 94L121.5 100.5V177.5Z',
    },
    {
      id: 'palcos-oeste',
      path: 'M83.5 199.5V160.5V78.5L98 64L111 77L99.5 88.5V189.5L111.5 201.5L98.5 214.5L83.5 199.5Z',
    },
    {
      id: 'superior-oeste',
      path: 'M78.5 202.5V198.5V75.5L94 60L64.5 30.5L41 54V224L65 248L94.5 218.5L78.5 202.5Z',
    },

    {
      id: 'especial-bajo-este',
      path: 'M279.5 177L272.5 184L286 197.5L291.25 192.25L296.5 187V90L286.5 80L273 93.5L279.5 100V177Z',
    },
    {
      id: 'palcos-este',
      path: 'M317.5 199V160V78L303 63.5L290 76.5L301.5 88V189L289.5 201L302.5 214L317.5 199Z',
    },
    {
      id: 'superior-este',
      path: 'M322.5 202V198V75L307 59.5L336.5 30L360 53.5V223.5L336 247.5L306.5 218L322.5 202Z',
    },
  ],
};

/**
 * El backend decide qué layout le corresponde a cada estadio (campo
 * `Stadium.layout`, un enum) — acá solo traducimos esa clave al dibujo real.
 * Agregar un estadio nuevo con mapa propio es una entrada más en este
 * objeto, nada más.
 */
const LAYOUTS_BY_KEY: Record<string, VenueLayout> = {
  AZTECA: AZTECA_LAYOUT,
};

export function getStadiumLayout(layoutKey: StadiumLayoutKey): VenueLayout {
  return LAYOUTS_BY_KEY[layoutKey] ?? GENERIC_LAYOUT;
}
