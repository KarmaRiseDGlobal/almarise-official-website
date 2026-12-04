export type SiteLanguage = "en" | "es";

export type BrandLineId =
  | "almarise-d-reborn"
  | "almarise-d-organic"
  | "almarise-d-home-decor";

export type BrandLineSurface = "warm-ivory" | "soft-parchment";

export type MediaSide = "start" | "end";

export interface BrandLine {
  readonly id: BrandLineId;
  readonly name: string;
  readonly summary: Record<SiteLanguage, string>;
  readonly image: {
    readonly src: string;
    readonly width: number;
    readonly height: number;
  };
  readonly alt: Record<SiteLanguage, string>;
  readonly surface: BrandLineSurface;
  readonly mediaSide: MediaSide;
}

export interface SummerSpiralSlide {
  readonly id: string;
  readonly src: string;
  readonly alt: Record<SiteLanguage, string>;
}

export const COMING_SOON_COPY = {
  nav: {
    skipToContent: {
      en: "Skip to content",
      es: "Ir al contenido",
    },
    homeAriaLabel: {
      en: "AlmaRise D Brand home",
      es: "Inicio de AlmaRise D Brand",
    },
    navAriaLabel: {
      en: "Primary navigation",
      es: "Navegación principal",
    },
    linesLabel: {
      en: "Lines",
      es: "Líneas",
    },
    studioLabel: {
      en: "Studio",
      es: "Estudio",
    },
    earlyListLabel: {
      en: "Early list",
      es: "Lista de aviso",
    },
    instagramLabel: {
      en: "Instagram",
      es: "Instagram",
    },
    switchLanguageLabel: {
      en: "Español",
      es: "English",
    },
    switchLanguageHref: {
      en: "/es",
      es: "/",
    },
    openMenuLabel: {
      en: "Open menu",
      es: "Abrir menú",
    },
    closeMenuLabel: {
      en: "Close menu",
      es: "Cerrar menú",
    },
  },
  hero: {
    headline: {
      en: "Second life in every thread.",
      es: "Segunda vida en cada tejido.",
    },
    scrollCue: {
      en: "Scroll to reveal",
      es: "Desliza para descubrir",
    },
    marqueeTop: {
      en: "AlmaRise D Reborn · Kept sarees · One of one · ",
      es: "AlmaRise D Reborn · Saris con historia · Pieza única · ",
    },
    marqueeBottom: {
      en: "Crafted in India · Worn across Europe · Coming soon · ",
      es: "Hecho en la India · Vivido en Europa · Próximamente · ",
    },
    settledStatement: {
      en: "One-of-a-kind saree garments, plant-fibre pieces, and natural home textiles for Spain and the rest of Europe.",
      es: "Prendas irrepetibles de sari, tejidos de fibras vegetales y decoración textil natural para España y el resto de Europa.",
    },
    settledCta: {
      en: "Join the early list",
      es: "Apuntarme al aviso",
    },
    cutoutImage: "/images/maria/hero-cutout.webp",
    cutoutImageAlt: {
      en: "Woman with her hand near her temple wearing a coral saree garment with woven gold and mirror-work trim",
      es: "Mujer con la mano cerca de la sien llevando una prenda coral de sari con cenefa dorada y espejos",
    },
    desktopImage: "/images/maria/hero-banner.webp",
    desktopImageAlt: {
      en: "Woman photographed in warm sunlight with her hand near her temple, wearing a coral saree garment with woven gold and mirror-work trim",
      es: "Mujer fotografiada con luz cálida y la mano cerca de la sien, llevando una prenda coral de sari con cenefa dorada y espejos",
    },
    mobileImage: "/images/maria/hero-banner.webp",
    mobileImageAlt: {
      en: "Woman photographed in warm sunlight with her hand near her temple, wearing a coral saree garment with woven gold and mirror-work trim",
      es: "Mujer fotografiada con luz cálida y la mano cerca de la sien, llevando una prenda coral de sari con cenefa dorada y espejos",
    },
  },
  lines: {
    heading: {
      en: "Three lines, one origin",
      es: "Tres líneas, un mismo origen",
    },
    items: [
      {
        id: "almarise-d-reborn",
        name: "AlmaRise D Reborn",
        summary: {
          en: "One-of-a-kind everyday garments cut from kept Indian sarees with no second copy.",
          es: "Prendas de uso diario irrepetibles cortadas de saris indios guardados, sin una segunda copia.",
        },
        image: {
          src: "/images/lines/almarise-d-reborn.jpg",
          width: 2000,
          height: 1125,
        },
        alt: {
          en: "Five folded Indian sarees side by side in amber silk, magenta with gold peacock motifs, sage green with folk embroidery, turquoise with floral stitching, and terracotta stripes",
          es: "Cinco saris indios doblados uno junto a otro en seda ámbar, fucsia con pavos reales dorados, verde salvia bordado, turquesa con flores y rayas terracota",
        },
        surface: "warm-ivory",
        mediaSide: "end",
      },
      {
        id: "almarise-d-organic",
        name: "AlmaRise D Organic",
        summary: {
          en: "Organic dyes and plant or fruit-waste fabrics like sugarcane, orange, banana, and pineapple.",
          es: "Tintes orgánicos y tejidos de fibras vegetales y restos de fruta como caña, naranja, plátano y piña.",
        },
        image: {
          src: "/images/lines/almarise-d-organic.jpg",
          width: 576,
          height: 1024,
        },
        alt: {
          en: "Horizontal bands of five natural textures stacked together: green bamboo stalks, dark grained wood, rough stone, variegated green leaves, and rich brown soil",
          es: "Franjas horizontales de cinco texturas naturales superpuestas: tallos de bambú verde, madera veteada oscura, piedra rugosa, hojas verdes y tierra marrón",
        },
        surface: "soft-parchment",
        mediaSide: "start",
      },
      {
        id: "almarise-d-home-decor",
        name: "AlmaRise D Home Decor",
        summary: {
          en: "Natural textile pieces for European living spaces made with specialist Indian makers.",
          es: "Decoración textil natural para el hogar hecha junto a productores artesanos en la India.",
        },
        image: {
          src: "/images/lines/almarise-d-home-decor.jpg",
          width: 1024,
          height: 1024,
        },
        alt: {
          en: "Sunlit living room with a stone fireplace, timber coffee table, woven natural baskets, linen sofa and curtains, and a leather armchair",
          es: "Salón luminoso con chimenea de piedra, mesa baja de madera, cestas de fibras naturales, sofá y cortinas de lino y butaca de cuero",
        },
        surface: "warm-ivory",
        mediaSide: "end",
      },
    ] satisfies readonly BrandLine[],
  },
  studio: {
    heading: {
      en: "Our studio in India",
      es: "Nuestro estudio en la India",
    },
    line: {
      en: "Where kept sarees are sorted, adapted on the form, and stitched in natural daylight.",
      es: "Donde seleccionamos cada sari guardado, lo adaptamos en maniquí y lo cosemos con luz natural.",
    },
    image: "/images/almarise/almarise-studio-india.webp",
    imageAlt: {
      en: "Sunlit studio in India with two industrial sewing machines, a blue patterned garment on a wooden dressmaker form between two windows, and shelves of folded fabrics along both walls",
      es: "Estudio soleado en la India con dos máquinas de coser industriales, una prenda azul estampada sobre un maniquí entre dos ventanas y estanterías con tejidos doblados a ambos lados",
    },
  },
  summer: {
    heading: {
      en: "Coming soon for summer.",
      es: "Próximamente para el verano.",
    },
    displayLines: {
      en: ["Coming soon", "for summer."] as const,
      es: ["Próximamente", "para el verano."] as const,
    },
    lead: {
      en: "Light cottons, kept silk sarees, and plant-fibre pieces arriving for warm days across Spain and the rest of Europe.",
      es: "Algodones ligeros, saris de seda guardados y fibras vegetales para los días de calor en España y el resto de Europa.",
    },
    ctaInstagram: {
      en: "Follow @almarisedbrand",
      es: "Seguir a @almarisedbrand",
    },
    ctaNotify: {
      en: "Join the early list",
      es: "Apuntarme a la lista",
    },
    sliderAriaLabel: {
      en: "Rotating 3D spiral gallery of summer saree garments",
      es: "Galería en espiral 3D giratoria con prendas de sari para el verano",
    },
    image: "/images/maria/summer-steps-wide.webp",
    imageAlt: {
      en: "Woman standing on sunlit brick steps wearing a flowing crimson and yellow saree garment",
      es: "Mujer de pie sobre unas escaleras de ladrillo soleadas llevando una prenda vaporosa de sari en rojo y amarillo",
    },
    slides: [
      {
        id: "spiral-01",
        src: "/images/maria/spiral/slide-01.webp",
        alt: {
          en: "Woman seated on sunlit stone wearing a slate-grey and burnt-orange patterned saree kimono dress",
          es: "Mujer sentada sobre piedra soleada llevando una prenda de sari gris pizarra con motivos en naranja quemado",
        },
      },
      {
        id: "spiral-02",
        src: "/images/maria/spiral/slide-02.webp",
        alt: {
          en: "Woman outdoors under a bright sky wearing a coral-orange saree dress with woven gold waist trim",
          es: "Mujer al aire libre bajo un cielo luminoso llevando un vestido coral de sari con cinturón dorado tejido",
        },
      },
      {
        id: "spiral-03",
        src: "/images/maria/spiral/slide-03.webp",
        alt: {
          en: "Woman standing beneath a stone arch wearing a sheer magenta saree kimono with gold embroidery over a black dress",
          es: "Mujer de pie bajo un arco de piedra llevando un kimono magenta traslúcido de sari con bordados dorados sobre vestido negro",
        },
      },
      {
        id: "spiral-04",
        src: "/images/maria/spiral/slide-04.webp",
        alt: {
          en: "Woman sitting on a sunlit platform beside a dark green train carriage wearing a terracotta and cream striped saree garment",
          es: "Mujer sentada en un andén soleado junto a un vagón verde oscuro llevando una prenda de sari en terracota y rayas crema",
        },
      },
      {
        id: "spiral-05",
        src: "/images/maria/spiral/slide-05.webp",
        alt: {
          en: "Woman in motion on a station platform opening an ivory saree kimono with coral floral motifs over a black dress",
          es: "Mujer en movimiento en un andén abriendo un kimono marfil de sari con motivos florales en coral sobre un vestido negro",
        },
      },
      {
        id: "spiral-06",
        src: "/images/maria/spiral/slide-06.webp",
        alt: {
          en: "Woman in bright daylight wearing a flowing crimson and orange patterned silk saree kimono over denim",
          es: "Mujer a plena luz del día llevando un kimono vaporoso de sari de seda en rojo y naranja sobre vaqueros",
        },
      },
      {
        id: "spiral-07",
        src: "/images/maria/spiral/slide-07.webp",
        alt: {
          en: "Woman framed by dense green foliage holding out the wide sleeves of a turquoise and ochre patterned saree kimono",
          es: "Mujer rodeada de vegetación verde abriendo las mangas amplias de un kimono de sari en turquesa y ocre",
        },
      },
      {
        id: "spiral-08",
        src: "/images/maria/spiral/slide-08.webp",
        alt: {
          en: "Woman standing on wide brick steps wearing a crimson and saffron-yellow flowing saree garment",
          es: "Mujer de pie en unas escaleras amplias de ladrillo llevando una prenda vaporosa de sari en rojo y amarillo azafrán",
        },
      },
      {
        id: "spiral-09",
        src: "/images/maria/spiral/slide-09.webp",
        alt: {
          en: "Woman seated on stone steps against a sunlit brick wall wearing a taupe and emerald-green saree kimono",
          es: "Mujer sentada en escalones de piedra frente a una pared de ladrillo soleada llevando un kimono de sari en topo y verde esmeralda",
        },
      },
    ] satisfies readonly SummerSpiralSlide[],
  },
  form: {
    heading: {
      en: "Join the early list",
      es: "Apúntate a la lista",
    },
    lead: {
      en: "Leave your email for the summer opening across Spain and the rest of Europe, or select boutique to discuss capsules for your shop.",
      es: "Déjanos tu correo para la apertura de verano en España y el resto de Europa, o marca tienda si buscas piezas para tu comercio.",
    },
    audienceLegend: {
      en: "Joining for",
      es: "Me apunto para",
    },
    audiencePersonal: {
      en: "Personal wardrobe",
      es: "Uso personal",
    },
    audienceBoutique: {
      en: "Boutique or store (B2B)",
      es: "Tienda o comercio (B2B)",
    },
    shopNameLabel: {
      en: "Shop or boutique name (optional)",
      es: "Nombre de tu tienda o comercio (opcional)",
    },
    shopNamePlaceholder: {
      en: "Your shop name",
      es: "Nombre de tu tienda",
    },
    emailLabel: {
      en: "Email address",
      es: "Correo electrónico",
    },
    emailPlaceholder: {
      en: "you@example.com",
      es: "tu@correo.com",
    },
    honeypotLabel: {
      en: "Company website",
      es: "Sitio web de la empresa",
    },
    submitLabel: {
      en: "Join the list",
      es: "Apuntarme",
    },
    submitBoutiqueLabel: {
      en: "Send enquiry",
      es: "Enviar consulta",
    },
    submittingLabel: {
      en: "Sending...",
      es: "Enviando...",
    },
    emptyEmailError: {
      en: "Enter a valid email address so we know where to write.",
      es: "Escribe un correo electrónico válido para poder responderte.",
    },
    networkError: {
      en: "We could not reach the server right now. Please try again in a moment or write directly to hola@karmarisedglobal.com.",
      es: "No hemos podido conectar con el servidor en este momento. Inténtalo de nuevo en unos segundos o escríbenos directamente a hola@karmarisedglobal.com.",
    },
    confirmed: {
      en: "You are on the early list. Follow @almarisedbrand on Instagram for studio updates from India while we prepare the launch.",
      es: "Ya estás en la lista de aviso. Puedes seguir a @almarisedbrand en Instagram para ver avances desde nuestro estudio en la India mientras preparamos el lanzamiento.",
    },
    confirmedBoutique: {
      en: "We have received your boutique enquiry. Alma will reply personally from hola@karmarisedglobal.com to discuss capsules for your shop.",
      es: "Hemos recibido la consulta de tu comercio. Alma te responderá personalmente desde hola@karmarisedglobal.com para comentar opciones para tu tienda.",
    },
    privacyPrefix: {
      en: "Used only for launch updates or wholesale replies. Read our ",
      es: "Solo usamos tu correo para avisarte del lanzamiento o responder a tu comercio. Consulta la ",
    },
    privacyLinkLabel: {
      en: "Privacy policy",
      es: "Política de privacidad",
    },
    privacyHref: {
      en: "/privacy-policy",
      es: "/es/privacy-policy",
    },
    privacySuffix: {
      en: ".",
      es: ".",
    },
  },
  footer: {
    parentLinkLabel: {
      en: "KarmaRise D Global",
      es: "KarmaRise D Global",
    },
    legalNote: {
      en: "AlmaRise D Brand is operated by Karmarise Global LLP.",
      es: "AlmaRise D Brand es una marca operada por Karmarise Global LLP.",
    },
  },
} as const;
