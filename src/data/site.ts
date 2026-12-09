/**
 * Fuente única de verdad del sitio.
 *
 * TODO dato de este archivo está verificado contra el sitio en producción
 * (testinglab.panam.com.uy) al 26/08/2026. Si un dato no se puede verificar,
 * NO va acá: va comentado como pendiente de confirmar con la empresa.
 *
 * Regla: ninguna página inventa datos. Todo se importa desde este archivo.
 */

export const company = {
  name: "PoolDior",
  since: 2014,
  claim: "Disfrutá de tu piscina todo el año",
  /** Basado en la sección "Sobre Nosotros" del sitio real; "espacio de placer deseado" cambiado a pedido del cliente (09/12/2026). */
  about:
    "Somos la única empresa integral en fabricación de piscinas en Uruguay, colocación y mantenimiento desde el año 2014. Nos dedicamos a la fabricación de piscinas en fibra de vidrio, colocación, mantenimiento y servicio técnico en todo el país. Evaluamos el terreno, sugerimos y te asesoramos para que logres tener el espacio que soñás y disfrutarlo todo el año.",
  coverage: "Todo el país",
} as const;

export const contact = {
  phone: "+598 94 944 372",
  phoneHref: "tel:+59894944372",
  whatsapp: "+598 94 944 372",
  /** Dato dado por la empresa (09/12/2026). Distinto de company.coverage: es dónde están, no a dónde llegan. */
  location: "Ciudad de la Costa",
  hours: [
    { days: "Lunes a viernes", time: "09:00 — 17:00" },
    { days: "Sábados", time: "08:00 — 13:00" },
  ],
  // PENDIENTE DE CONFIRMAR con la empresa — no publicados en el sitio real:
  // email, dirección exacta del local, Instagram / redes sociales.
} as const;

/** Verificado: 10 años estructura, 3 años equipamiento. NO son 15. */
export const warranty = {
  structureYears: 10,
  equipmentYears: 3,
} as const;

export const gelCoatColors = [
  { label: "Celeste", hex: "#7FC4D8" },
  { label: "Arena", hex: "#D9C3A0" },
  { label: "Blanca", hex: "#F2F2ED" },
] as const;

export type PoolShape = "rectangular" | "ovalada";

export interface PoolModel {
  /** Largo del espejo de agua, en metros. */
  length: number;
  /** Ancho del espejo de agua, en metros. */
  width: number;
  /** Profundidad, en metros. */
  depth: number;
  shape: PoolShape;
}

/**
 * Catálogo real: 7 modelos. Las medidas son de ESPEJO DE AGUA.
 * No existen los modelos "Riñón" ni "Desbordante".
 */
export const models: PoolModel[] = [
  { shape: "rectangular", length: 5.3, width: 2.5, depth: 1.4 },
  { shape: "rectangular", length: 6, width: 3, depth: 1.5 },
  { shape: "rectangular", length: 7, width: 3, depth: 1.4 },
  { shape: "rectangular", length: 8, width: 4, depth: 1.5 },
  { shape: "ovalada", length: 4.6, width: 2.1, depth: 1.4 },
  { shape: "ovalada", length: 5.7, width: 2.7, depth: 1.4 },
  { shape: "ovalada", length: 6.7, width: 3.1, depth: 1.4 },
];

/** Superficie del espejo de agua en m², derivada de las medidas. */
export function surfaceArea(model: PoolModel): number {
  return model.shape === "ovalada"
    ? (Math.PI * model.length * model.width) / 4
    : model.length * model.width;
}

/** Formatea un número con coma decimal, como se escribe en Uruguay. */
export function num(value: number, decimals = 1): string {
  return value.toFixed(decimals).replace(".", ",").replace(/,0$/, "");
}

export const modelsByShape = {
  rectangular: models.filter((m) => m.shape === "rectangular"),
  ovalada: models.filter((m) => m.shape === "ovalada"),
};

export interface Service {
  id: string;
  title: string;
  description: string;
  /** Ruta al PNG del sitio real, o null si el ícono es SVG inline. */
  iconSrc: string | null;
}

/**
 * En el sitio real estas descripciones son Lorem ipsum.
 * Las de acá son PROPUESTA, redactadas a partir de lo que la propia empresa
 * afirma ("evaluamos el terreno", "fibra de vidrio", "todo el país",
 * "servicio técnico") y de lo que mencionan las reseñas de Google.
 * REVISAR CON LA EMPRESA antes de publicar.
 */
export const services: Service[] = [
  {
    id: "asesoramiento",
    title: "Asesoramiento",
    description:
      "Vamos a tu terreno y lo evaluamos antes de que firmes nada: qué modelo es el adecuado, dónde conviene ubicarlo y por dónde ingresa la maquinaria.",
    iconSrc: null,
  },
  {
    id: "fabricacion",
    title: "Fabricación",
    description:
      "Cada piscina se fabrica en fibra de vidrio, en los siete modelos de catálogo y en los tres colores de gel-coat: celeste, arena o blanca.",
    iconSrc: null,
  },
  {
    id: "colocacion",
    title: "Colocación",
    description:
      "Excavación, nivelación, colocación de la estructura y conexión del equipamiento. El mismo equipo que la fabricó es el que la instala.",
    iconSrc: "/img/ic-colocacion.png",
  },
  {
    id: "mantenimiento",
    title: "Mantenimiento",
    description:
      "Limpieza, control del agua y puesta a punto de temporada, con plan semanal. Vos solo te ocupás de usarla.",
    iconSrc: "/img/ic-mantenimiento.png",
  },
  {
    id: "servicio",
    title: "Servicio técnico",
    description:
      "Servicio propio sobre estructura y equipamiento. Si se traba un motor mandamos un técnico a repararlo antes de venderte uno nuevo.",
    iconSrc: "/img/ic-servicio.png",
  },
];

/**
 * Equipamiento y trabajos mencionados por clientes reales en las reseñas de
 * Google. No están listados en el sitio actual.
 */
export const equipment = [
  "Fibra de vidrio",
  "Clorador de sal",
  "Climatización",
  "Mantenimiento semanal",
  "Insumos",
  "Deck y piso perimetral",
] as const;

export interface Review {
  name: string;
  initials: string;
  rating: number;
  quote: string;
}

/**
 * Reseñas REALES de Google Maps (ficha "PoolDior - Piscinas y Spa"), las más
 * recientes al 09/12/2026, ordenadas de la más nueva a la más vieja.
 * Criterio: solo 4-5 estrellas y con texto. Transcritas textualmente, con
 * corrección mínima de puntuación y ortografía. No inventar ni editar el sentido.
 *
 * Sin fechas a propósito: decisión del cliente, para que no se note la antigüedad.
 * NUNCA incluir la reseña de Alessandro Pimentel.
 */
export const reviews: Review[] = [
  {
    name: "Roberto E.",
    initials: "RE",
    rating: 5,
    quote:
      "¡Excelente servicio! Desde el día 1 al final. La opción de contratar la instalación con todo incluido es la mejor, dado que evita sorpresas al final. La piscina quedó impecable. Ya la estamos disfrutando. ¡Recomendable!",
  },
  {
    name: "Matías S.",
    initials: "MS",
    rating: 5,
    quote:
      "Excelente servicio, colocación en tiempo récord y en 5 días tirándonos en la piscina con bomba de calor y un juego de luces que de noche nos hicieron el all inclusive. ¡Muchas gracias, muchachos!",
  },
  {
    name: "Leonel S.",
    initials: "LS",
    rating: 5,
    quote:
      "El mejor lugar para comprar una piscina es PoolDior. Hace cinco años compré una de 7 × 3 m, desde la instalación, que fue muy profesional, y el respaldo post venta ha sido maravilloso. Siempre me han atendido y solucionado las consultas. Hace muy poco, por imprudencia mía, se trabó el motor: llamé a Gastón y en tres días tenía reparado el motor y todo funcionando correctamente. Si los tuviera que calificar, son 10 de 10. Muy profesionales. Gracias.",
  },
  {
    name: "Livia A.",
    initials: "LA",
    rating: 5,
    quote:
      "Hace más de 12 años que PoolDior instaló mi piscina y desde entonces, todas las semanas, me hacen el mantenimiento con excelencia y enorme conocimiento técnico. Y ahora agregando nuevas comodidades. Es una empresa familiar súper responsable y totalmente recomendable, que ofrece todo lo mejor y nuevo del mercado en tema piscinas.",
  },
  {
    name: "Mauro M.",
    initials: "MM",
    rating: 5,
    quote: "¡Excelente todo! Cumplidos los plazos y todo lo pactado de antemano. ¡Gracias!",
  },
  {
    name: "Santiago P.",
    initials: "SP",
    rating: 5,
    quote:
      "Los contraté para instalar una piscina de 5,50 × 2,30 × 1,40 de profundidad. 100% recomendable. Gastón fue el primero en asesorarme y decidí llevar adelante el proyecto con él por la propuesta. Destaco la integridad del servicio, ya que se hizo cargo de retirar un árbol, el pozo, contratación de volquetas, agua y todo lo que era necesario. La cuadrilla de trabajo, 10 puntos, y en una semana estaba pronta. ¡Felicitaciones!",
  },
  {
    name: "Constantino L.",
    initials: "CL",
    rating: 5,
    quote: "Excelente, unos genios. Trabajan muy bien y todo en tiempo y forma. Los recomiendo.",
  },
  {
    name: "Mercedes O.",
    initials: "MO",
    rating: 5,
    quote:
      "Excelente trabajo y excelente equipo, muy confiables. Todo según lo pactado. La atención de Gastón, 10 puntos, buscando siempre la solución y satisfacción del cliente. Los recomiendo y volvería a elegir.",
  },
];

/** Datos de la ficha de Google Maps al 09/12/2026. Actualizar a mano. */
export const reviewScore = {
  average: 4.8,
  averageLabel: "4,8",
  count: 90,
  source: "Google",
} as const;

/** Número de WhatsApp en formato E.164 sin símbolos, para armar enlaces wa.me. */
export const whatsappNumber = "59894944372";

/**
 * WhatsApp es el ÚNICO canal de captación del sitio: la empresa no lee el mail,
 * así que no hay formularios. Cada CTA abre WhatsApp con el mensaje ya escrito
 * según el contexto de la página, para que el visitante solo tenga que apretar
 * enviar y nosotros sepamos de dónde vino la consulta.
 *
 * Los mensajes viven acá y en ningún otro lado: si se escriben inline en cada
 * página terminan desincronizados.
 */
export function waLink(message: string): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const greeting = `Hola ${company.name}`;

export const waMessages = {
  /** Consulta general: header, footer y página de contacto. */
  general: `Hola, ${company.name}. Quisiera consultar por las piscinas y los servicios que brindan`,
  /** Intención de compra sin modelo definido todavía. */
  cotizacion: `${greeting}, quiero cotizar una piscina. ¿Me pasan información?`,
  /** Página de servicios y CTA de servicios. */
  servicios: `${greeting}, quiero consultar sobre mantenimiento o instalación de piscina.`,
  /** Visita al terreno para evaluar qué modelo entra. */
  visita: `${greeting}, quiero coordinar una visita al terreno para saber qué piscina va en mi terreno.`,
  /** Catálogo de modelos sin uno elegido. */
  modelos: `${greeting}, quiero ayuda para elegir el modelo de piscina que me conviene.`,
} as const;

/**
 * Mensaje para un servicio puntual del catálogo.
 * Sin "el servicio de" delante: con "Servicio técnico" daría "el servicio de
 * servicio técnico".
 */
export function waServiceMessage(service: Service): string {
  return `${greeting}, quiero consultar por ${service.title.toLowerCase()}.`;
}

/** Mensaje para un modelo puntual: "modelo ovalado 5,7 × 2,7 m". */
export function waModelMessage(model: PoolModel): string {
  const shape = model.shape === "ovalada" ? "ovalado" : "rectangular";
  return `${greeting}, quiero consultar por el modelo ${shape} de ${num(model.length)} × ${num(model.width)} m.`;
}

export const navItems = [
  { label: "Nosotros", href: "/nosotros" },
  { label: "Servicios", href: "/servicios" },
  { label: "Modelos", href: "/modelos" },
  { label: "Contacto", href: "/contacto" },
] as const;
