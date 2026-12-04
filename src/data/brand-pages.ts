import type { Metadata } from "next";

import type { SiteLanguage } from "@/data/coming-soon";
import { localizePath } from "@/data/legal";
import { OFFICIAL_SOCIALS } from "@/data/socials";

export type BrandStoryRouteSlug = "/about" | "/karmarise";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") ||
  "https://almarisedbrand.com";

export function buildBrandSubpageMetadata({
  route,
  language,
  title,
  description,
}: {
  route: BrandStoryRouteSlug;
  language: SiteLanguage;
  title: string;
  description: string;
}): Metadata {
  const enUrl = `${SITE_URL}${localizePath(route, "en")}`;
  const esUrl = `${SITE_URL}${localizePath(route, "es")}`;
  const canonicalUrl = language === "es" ? esUrl : enUrl;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en-GB": enUrl,
        "es-ES": esUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      type: "website",
      siteName: "AlmaRise D Brand",
      locale: language === "es" ? "es_ES" : "en_GB",
      alternateLocale: language === "es" ? ["en_GB"] : ["es_ES"],
      url: canonicalUrl,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export interface EditorialPhoto {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: Record<SiteLanguage, string>;
}

export interface AboutLinePillar {
  readonly id: string;
  readonly name: string;
  readonly description: Record<SiteLanguage, string>;
}

export interface FounderProfile {
  readonly id: "alma" | "shirish";
  readonly name: string;
  readonly role: Record<SiteLanguage, string>;
  readonly paragraphs: Record<SiteLanguage, readonly string[]>;
  readonly linkedinHref: string;
  readonly linkedinLabel: Record<SiteLanguage, string>;
}

export interface KarmariseCategoryItem {
  readonly id: string;
  readonly title: Record<SiteLanguage, string>;
  readonly description: Record<SiteLanguage, string>;
}

export interface KarmariseProcessStep {
  readonly stepCounter: string;
  readonly title: Record<SiteLanguage, string>;
  readonly description: Record<SiteLanguage, string>;
}

export const ABOUT_PAGE_DATA = {
  meta: {
    title: {
      en: "About AlmaRise D Brand | Kept sarees & Indian craft",
      es: "Sobre AlmaRise D Brand | Saris con historia y oficio",
    },
    description: {
      en: "Meet Alma and Shirish and learn how AlmaRise D Brand turns kept Indian sarees, plant-fibre textiles, and natural home decor into everyday pieces for Spain and the rest of Europe.",
      es: "Conoce a Alma y Shirish y cómo AlmaRise D Brand transforma saris indios con historia, fibras vegetales y textiles naturales para España y el resto de Europa.",
    },
  },
  breadcrumb: {
    home: { en: "Home", es: "Inicio" },
    current: { en: "About AlmaRise D Brand", es: "Sobre AlmaRise D Brand" },
  },
  hero: {
    heading: {
      en: "Second life at every layer.",
      es: "Una segunda vida en cada prenda.",
    },
    lead: {
      en: "AlmaRise D Brand is the sustainable fashion and home-textile label created by Alma and Shirish within KarmaRise D Global, crafted in India for women and independent boutiques across Spain and the rest of Europe.",
      es: "AlmaRise D Brand es la marca propia de moda sostenible y textil de hogar creada por Alma y Shirish dentro de KarmaRise D Global, confeccionada en la India para mujeres y comercios independientes de España y el resto de Europa.",
    },
    body: {
      en: "Every piece starts with respect for fabric that already exists or fibre that would otherwise go unused, shaped for real European schedules rather than glass display cases.",
      es: "Cada pieza nace del respeto hacia tejidos que ya guardan una vida propia o hacia fibras naturales que merecen aprovecharse, pensada para acompañarte en la calle y no para quedarse colgada en el armario.",
    },
    photo: {
      src: "/images/almarise/alma-indian-woman-folded-silk-sarees-home.jpeg",
      width: 1200,
      height: 1600,
      alt: {
        en: "Alma and a smiling Indian woman standing in a doorway holding a folded stack of green, saffron-yellow, and crimson silk sarees with woven gold borders",
        es: "Alma y una mujer india sonriendo junto a una puerta mientras sostienen una pila doblada de saris de seda en verde, amarillo azafrán y carmesí con cenefas doradas",
      },
    } satisfies EditorialPhoto,
    lines: [
      {
        id: "reborn",
        name: "AlmaRise D Reborn",
        description: {
          en: "In Marathi families they are called thevnitlya sadya, treasured cotton, linen, and silk sarees that Indian women have kept folded for years and that carry a story. We recut each individual saree into one-of-a-kind everyday garments: shrugs, kimonos, tunics, loose jackets, and dresses with zero second copies.",
          es: "En las casas de Maharashtra se conocen como thevnitlya sadya: saris de algodón, lino y seda que mujeres indias han guardado y que tienen una historia que contar. Transformamos cada sari en prendas de uso diario irrepetibles, como kimonos abiertos, túnicas, chaquetas fluidas y vestidos sin una segunda copia igual.",
        },
      },
      {
        id: "organic",
        name: "AlmaRise D Organic",
        description: {
          en: "Breathable garments developed with organic dyes and plant or fruit-waste fabrics such as sugarcane, orange, banana, and pineapple, among others, chosen for their soft handfeel and natural drape in warm weather.",
          es: "Prendas transpirables trabajadas con tintes orgánicos y tejidos de fibras vegetales y restos de fruta como caña de azúcar, naranja, plátano y piña, entre otros, elegidos por su tacto suave y su caída natural.",
        },
      },
      {
        id: "home-decor",
        name: "AlmaRise D Home Decor",
        description: {
          en: "Natural textile pieces for European homes, including cushion covers, table runners, placemats, and woven throws crafted alongside specialist cotton weavers and textile makers in India.",
          es: "Decoración textil natural para el hogar, con cojines, caminos de mesa, manteles individuales y textiles de salón hechos junto a productores de tejidos de algodón y telares especializados en la India.",
        },
      },
    ] satisfies readonly AboutLinePillar[],
  },
  circle: {
    heading: {
      en: "The circle behind every saree",
      es: "El círculo detrás de cada sari",
    },
    paragraphs: {
      en: [
        "Shirish sums up AlmaRise D Reborn in one continuous circle: the saree belonged to a woman in India, a woman cuts and stitches it in our studio, and a woman wears it on the other side of the world.",
        "Kept sarees are sourced directly from households with full consent through fair payment or voluntary handover. In our sunlit studio in Maharashtra, near Mumbai, we inspect every metre in natural daylight, check the strength of woven borders, and plan cuts around the cloth's lived character.",
        "Each silhouette goes through dressmaker-form adaptation so the garment moves comfortably on the metro, local train, or bus, revives a simple pair of jeans on a weekday morning, and steps just as naturally into an evening dinner.",
        "Pieces are cut and sewn across our studio, established family-run production units, and women artisan collectives in India. We spend full days on the ground talking directly with the makers, verifying ethical practices from a strict perspective of zero tolerance for the exploitation of minors, women, or men.",
      ] as const,
      es: [
        "Shirish resume AlmaRise D Reborn en un mismo círculo humano: el sari perteneció a una mujer en la India, una mujer lo corta y lo cose en nuestro estudio y otra mujer le da vida al otro lado del mundo.",
        "Cada sari guardado llega directamente de familias indias con pleno consentimiento, mediante un pago justo o entrega voluntaria. En nuestro estudio en Maharashtra, cerca de Mumbai, revisamos cada metro de tela con luz natural para respetar su caída, sus bordados y sus cenefas originales.",
        "Después trabajamos la adaptación en maniquí buscando siempre un corte cómodo que funcione de verdad en tu rutina: para ir en metro, tren de cercanías o autobús, dar nueva vida a unos vaqueros de diario o salir a cenar con una pieza ligera y especial.",
        "La confección se realiza entre nuestro propio estudio, unidades de producción de corte familiar y colectivos de artesanas en la India. Pasamos jornadas enteras sobre el terreno hablando directamente con quienes cosen cada prenda para comprobar prácticas éticas bajo una perspectiva de tolerancia cero ante la explotación.",
      ] as const,
    },
    photo: {
      src: "/images/almarise/alma-draping-saree-dress-form-studio.jpeg",
      width: 1440,
      height: 810,
      alt: {
        en: "Alma and a studio colleague beside an industrial sewing machine in daylight, draping a teal-blue embroidered saree onto a dressmaker form",
        es: "Alma y una compañera del estudio junto a una máquina de coser industrial con luz natural, adaptando un sari azul petróleo bordado sobre un maniquí",
      },
    } satisfies EditorialPhoto,
  },
  founders: {
    heading: {
      en: "Two founders between Spain and Maharashtra",
      es: "Dos fundadores entre España y Maharashtra",
    },
    lead: {
      en: "Alma and Shirish met after the lockdown at an online international language conference connected to Birla College. What began as conversations on English, Indian history, and women's livelihoods grew into KarmaRise D Global and AlmaRise D Brand.",
      es: "Alma y Shirish se conocieron tras el confinamiento en un congreso internacional de idiomas vinculado a Birla College. Lo que empezó como conversaciones sobre lengua inglesa, historia de la India y el trabajo de las mujeres acabó dando forma a KarmaRise D Global y AlmaRise D Brand.",
    },
    profiles: [
      {
        id: "alma",
        name: "Alma",
        role: {
          en: "Co-founder · Spain and the rest of Europe, product ergonomics, and fieldwork",
          es: "Cofundadora · España y el resto de Europa, ergonomía de prenda y trabajo sobre el terreno",
        },
        paragraphs: {
          en: [
            "Spanish entrepreneur and certified teacher of English as a foreign language with prior experience running her own companies and guiding international imports from Asia. Alma splits her year between Spain and India, listening closely to what women and independent boutiques actually wear and need.",
            "She tests every design through practical daily use: relaxed armholes that do not pull, light cotton linings so keys and glasses stay visible inside a bag, balanced strap drop, and smooth high-quality Japanese YKK zippers that never scratch your hands or snag a winter coat.",
          ],
          es: [
            "Emprendedora española y profesora titulada de inglés como lengua extranjera, con trayectoria dirigiendo sus propias empresas e importaciones internacionales en Asia. Alma divide su tiempo entre España y la India, escuchando de cerca lo que de verdad buscan las mujeres y los comercios independientes.",
            "Revisa cada diseño desde el uso cotidiano: sisas cómodas que no tiren, forros claros de algodón para ver bien el interior de un bolso, el largo exacto de la bandolera y cremalleras japonesas YKK de alta calidad que corren suaves sin arañar las manos ni enganchar los abrigos.",
          ],
        },
        linkedinHref: OFFICIAL_SOCIALS.almaLinkedIn,
        linkedinLabel: {
          en: "Alma on LinkedIn",
          es: "Alma en LinkedIn",
        },
      },
      {
        id: "shirish",
        name: "Shirish",
        role: {
          en: "Co-founder · Registered Bar Council advocate and India operations in Maharashtra",
          es: "Cofundador · Abogado colegiado en el Bar Council y operaciones desde Maharashtra",
        },
        paragraphs: {
          en: [
            "Indian lawyer and registered Bar Council advocate in Maharashtra. Shirish structures supplier contracts, mutual confidentiality agreements, in-person production verification across India, and export and customs compliance from Maharashtra to European ports and doors.",
            "He approaches fabric sourcing, natural dye testing, unbleached hangtag board, and export logistics with one steady habit: the solution lies inside the problem itself when you stay on the ground and refuse shortcuts.",
          ],
          es: [
            "Abogado indio colegiado en el Bar Council en Maharashtra. Shirish dirige la estructura jurídica, los contratos formales con proveedores, los acuerdos de confidencialidad, la supervisión presencial en las unidades de producción de la India y toda la logística de exportación y aduanas hacia Europa.",
            "Afronta la búsqueda de tejidos, las pruebas de tintes naturales, el cartón sin blanquear para etiquetas y los trámites de exportación con una convicción constante: la solución está dentro del propio problema cuando trabajas sobre el terreno sin buscar atajos.",
          ],
        },
        linkedinHref: OFFICIAL_SOCIALS.shirishLinkedIn,
        linkedinLabel: {
          en: "Shirish on LinkedIn",
          es: "Shirish en LinkedIn",
        },
      },
    ] satisfies readonly FounderProfile[],
  },
  initiative: {
    heading: {
      en: "The Women's Training Initiative",
      es: "La Iniciativa de formación para mujeres",
    },
    paragraphs: {
      en: [
        "Alongside our commercial work in AlmaRise D Brand and KarmaRise D Global, Shirish and Alma are preparing the Women's Training Initiative, a planned Section 8 training foundation in India.",
        "We do not believe in handouts or pity. Our aim is to offer women facing social or economic exclusion practical tailoring, cutting, and finishing skills that open a real second chance and dignified, independent work, fulfilling a plain duty we owe to society.",
      ] as const,
      es: [
        "En paralelo a la actividad comercial de AlmaRise D Brand y KarmaRise D Global, Shirish y Alma están preparando la Iniciativa de formación para mujeres, un programa formativo estructurado como entidad Section 8 en la India.",
        "Huimos de cualquier enfoque paternalista: buscamos enseñar un oficio real de corte, costura y acabados textiles que ofrezca a mujeres en situación de exclusión una segunda oportunidad y autonomía económica digna, como parte de nuestra responsabilidad directa con la sociedad.",
      ] as const,
    },
    statusNote: {
      en: "Current status: the Section 8 legal structure in India is in preparation, and programme applications are not yet open.",
      es: "Estado actual: la entidad Section 8 en la India se encuentra en fase de preparación y las solicitudes aún no están abiertas.",
    },
    ctaEarlyList: {
      en: "Join the early list",
      es: "Apuntarme a la lista de aviso",
    },
    ctaKarmarise: {
      en: "Explore KarmaRise D Global",
      es: "Conocer KarmaRise D Global",
    },
  },
} as const;

export const KARMARISE_PAGE_DATA = {
  meta: {
    title: {
      en: "KarmaRise D Global | Tailor-made manufacturing in India",
      es: "KarmaRise D Global | Producción a medida en la India",
    },
    description: {
      en: "Discover KarmaRise D Global, parent company of AlmaRise D Brand, managing tailor-made clothing, leather goods, textile accessories, and home decor manufacturing in India for Spain and the rest of Europe.",
      es: "Conoce KarmaRise D Global, empresa matriz de AlmaRise D Brand: fabricación a medida de prendas, piel, complementos textiles y hogar en la India para comercios de España y el resto de Europa.",
    },
  },
  breadcrumb: {
    home: { en: "Home", es: "Inicio" },
    current: { en: "KarmaRise D Global", es: "KarmaRise D Global" },
  },
  hero: {
    heading: {
      en: "KarmaRise D Global, our parent company between India and Europe.",
      es: "KarmaRise D Global, nuestra empresa matriz entre la India y Europa.",
    },
    paragraphs: {
      en: [
        "KarmaRise D Global, operated by Karmarise Global LLP, is the parent company behind AlmaRise D Brand. We built it for independent shopkeepers, boutiques, and fashion or lifestyle brands across Spain and the rest of Europe who lift the shutter of their shop every morning and want to offer tailor-made collections rather than anonymous wholesale stock.",
        "Because you listen to your customers every day and know how a piece should hang, feel, and last, you focus on your shop and your brand while Alma and Shirish manage Indian manufacturing step by step from Maharashtra.",
      ] as const,
      es: [
        "KarmaRise D Global, operada por Karmarise Global LLP, es la empresa matriz de la que nace AlmaRise D Brand. La creamos pensando en comercios independientes, tiendas multimarca y firmas de moda o estilo de vida en España y el resto de Europa: para ti, que subes el cierre de tu tienda cada día, escuchas a tus clientas lo que de verdad les gusta y quieres ofrecer moda a medida en lugar de comprar a un mayorista.",
        "Tú te centras en tu negocio y en el diseño que tienes en mente mientras Alma, junto con Shirish, gestiona cada fase en la India sobre el terreno desde Maharashtra.",
      ] as const,
    },
    photo: {
      src: "/images/almarise/reviewing-saree-garment-sketches-india.jpeg",
      width: 1600,
      height: 1200,
      alt: {
        en: "Alma and a designer seated at a studio table reviewing fabric swatch photographs and garment sketches together",
        es: "Alma y una diseñadora sentadas ante una mesa de estudio revisando fotografías de muestras textiles y bocetos de prendas",
      },
    } satisfies EditorialPhoto,
  },
  categories: {
    heading: {
      en: "Four manufacturing categories across India",
      es: "Cuatro líneas de fabricación en todo el territorio indio",
    },
    lead: {
      en: "India is vast, and no single city excels at every material. We match each brief to specialist artisan producers across northern, eastern, western, and southern India, including places such as Kolkata, Kanpur, Agra, and Chennai, with core supervision and quality control anchored in Maharashtra.",
      es: "La India es inmensa y cada oficio tiene su propio origen. Asignamos cada proyecto a productores artesanos especialistas en todo el territorio indio, incluidos lugares tales como Calcuta, Kanpur, Agra y Chennai, manteniendo siempre la coordinación y la validación central desde Maharashtra.",
    },
    items: [
      {
        id: "clothing",
        title: {
          en: "Clothing and natural-fabric garments",
          es: "Prendas y artículos de moda",
        },
        description: {
          en: "Contemporary dresses, relaxed Western blouses, natural and washed denim, embroidered separates, and everyday garments in cotton, linen, silk, and varied natural fabrics, checked through dressmaker-form adaptation for comfortable European sizing.",
          es: "Vestidos actuales, blusas fluidas, denim natural y lavado, prendas bordadas y ropa de tejidos naturales y prendas de diversos tejidos, revisadas mediante adaptación en maniquí para evitar cualquier corte incómodo.",
        },
      },
      {
        id: "leather",
        title: {
          en: "Leather goods and contemporary bags",
          es: "Marroquinería y bolsos en piel",
        },
        description: {
          en: "Flat slim crossbodies, contemporary hobo bags, travel bags, and small leather goods crafted in Indian tanneries and leather ateliers, featuring vegetable tanning, light cotton linings, tested strap drop, and smooth high-quality Japanese YKK zippers.",
          es: "Bandoleras ligeras, bolsos actuales estilo hobo, bolsos de viaje y pequeña marroquinería hechos en curtidurías y marroquinerías indias, con opciones de curtido vegetal, forros claros de algodón, largo de bandolera medido y cremalleras japonesas YKK de alta calidad.",
        },
      },
      {
        id: "accessories",
        title: {
          en: "Textile accessories",
          es: "Complementos textiles",
        },
        description: {
          en: "Woven cotton and silk scarves, lightweight shawls, textured clutches, and brushed-canvas totes produced alongside family-run production units and women artisan collectives for distinctive boutique capsules.",
          es: "Pañuelos y chales de algodón o seda, carteras de mano con textura y bolsos de lona trabajados junto a unidades de producción familiares y colectivos de artesanas para dar personalidad propia a tu escaparate.",
        },
      },
      {
        id: "home-decor",
        title: {
          en: "Textile home decor",
          es: "Decoración textil del hogar",
        },
        description: {
          en: "Cushions, quilted bedcovers, table runners, placemats, and living-room linens developed with cotton fabric producers and specialist Indian looms, quilting, embroidery, and textile finishing facilities.",
          es: "Cojines, colchas ligeras, caminos de mesa, manteles individuales y ropa de mesa confeccionados junto a productores de tejidos de algodón y telares indios especializados, acolchados, bordados y confección textil.",
        },
      },
    ] satisfies readonly KarmariseCategoryItem[],
  },
  process: {
    heading: {
      en: "How we take every step to your shop door",
      es: "Así damos cada paso hasta la puerta de tu negocio",
    },
    lead: {
      en: "We do not promise effortless magic, because real manufacturing takes checking things two, three, and five times. Here is how we control quality and protect your designs from first conversation to delivery.",
      es: "Tengo que decir que fabricar bien no es cuestión de magia, sino de revisar cada detalle dos, tres y cinco veces. Así seguimos tu pedido desde la primera conversación hasta que recibes las cajas.",
    },
    photo: {
      src: "/images/almarise/almarise-sewing-studio-wide-view-india.jpg",
      width: 1600,
      height: 900,
      alt: {
        en: "Wide studio room in India with wooden floors, two industrial sewing machine tables, a dressmaker form before tall sunlit windows, and a woman inspecting folded fabric at a worktable",
        es: "Vista amplia del estudio en la India con suelo de madera, dos mesas con máquinas de coser industriales, un maniquí frente a ventanales con luz natural y una mujer revisando tejido sobre una mesa de trabajo",
      },
    } satisfies EditorialPhoto,
    steps: [
      {
        stepCounter: "01 / 04",
        title: {
          en: "Personal call with Alma and written meeting conclusions",
          es: "Llamada personal con Alma y conclusiones de la reunión",
        },
        description: {
          en: "Share the garment, bag, or home textile piece you have in mind on a personal video call. Right after the call, Alma sends clear written meeting conclusions so every measurement and trim stays aligned, backed by a mutual NDA and formal written contracts to protect your confidentiality.",
          es: "Comparte con nosotros la prenda o colección que te ronda en la cabeza en una llamada personal con Alma. Tras la llamada enviamos por escrito las conclusiones de la reunión para que ningún detalle se pierda. Para una mayor protección de la confidencialidad, ponemos a tu disposición un acuerdo NDA y contratos formales.",
        },
      },
      {
        stepCounter: "02 / 04",
        title: {
          en: "Physical colour test swatches and finished sample approval",
          es: "Prueba física de color y aprobación de la muestra terminada",
        },
        description: {
          en: "Phone photos distort dye shades, so we create a physical colour test swatch reviewed in natural daylight across fabrics, leather, hardware, and linings. We then inspect the finished sample in India first, flag small refinements openly, and send it so you approve it in your own hands before piece cutting begins.",
          es: "Como las pantallas alteran los tonos reales, preparamos una prueba física de color revisada con luz natural en tejidos, pieles, fornituras y forros. Después validamos en la India la muestra terminada, cuidando el control de remates antes del envío para que quede previamente revisada y aprobada por ti antes de comenzar con el corte de las piezas.",
        },
      },
      {
        stepCounter: "03 / 04",
        title: {
          en: "In-person supervision at vetted family-run production units",
          es: "Supervisión presencial en unidades de producción familiares",
        },
        description: {
          en: "Shirish and Alma follow production in person at established family-run production units and women artisan collectives, speaking directly with workers to verify ethical practices from a zero-tolerance perspective toward exploitation and calling you live if a technical decision arises.",
          es: "Junto con Shirish seguimos tu pedido en unidades de producción y fábricas de corte familiar y colectivos de artesanas, hablando directamente con su gente para comprobar prácticas éticas bajo una perspectiva de tolerancia cero ante la explotación, y te llamamos en directo en caso de necesitar tomar una decisión.",
        },
      },
      {
        stepCounter: "04 / 04",
        title: {
          en: "European customs labelling, protective packaging, and delivery",
          es: "Etiquetado europeo, empaquetado protector y entrega en tu puerta",
        },
        description: {
          en: "From day one we prepare composition and care labelling compliant with European customs regulations alongside protective export packaging, managing freight and customs clearance from Maharashtra right to the boxes at your shop door.",
          es: "Planificamos desde el primer día el etiquetado conforme al reglamento europeo para presentar en aduanas, así como el embalaje protector y el empaquetado final, coordinando el transporte desde Maharashtra hasta las cajas en la puerta de tu negocio.",
        },
      },
    ] satisfies readonly KarmariseProcessStep[],
  },
  bridge: {
    heading: {
      en: "How KarmaRise D Global and AlmaRise D Brand connect",
      es: "Cómo se unen KarmaRise D Global y AlmaRise D Brand",
    },
    paragraphs: {
      en: [
        "Developing AlmaRise D Brand in parallel keeps both founders hands-on every week with saree pattern cutting, organic plant-fibre dyes, cotton linings, zippers, hangtags, and European freight.",
        "Independent boutiques and buyers can collaborate with us in two ways: join the AlmaRise D Brand early list to stock our one-of-a-kind saree garments, organic pieces, and natural home textiles in your shop, or develop your own custom private-label run through KarmaRise D Global.",
      ] as const,
      es: [
        "Desarrollar AlmaRise D Brand en paralelo nos mantiene cada semana con las manos en el patronaje de saris, los tintes orgánicos, los forros, las cremalleras, el etiquetado y los envíos hacia Europa.",
        "Si tienes un comercio o una marca, puedes dar el salto con nosotros por dos vías: apuntarte a la lista de aviso de AlmaRise D Brand para contar en tu tienda con nuestras cápsulas de AlmaRise D Reborn, AlmaRise D Organic y AlmaRise D Home Decor, o fabricar tu propia colección a medida a través de KarmaRise D Global.",
      ] as const,
    },
    callSupportNote: {
      en: "For private-label manufacturing enquiries or to arrange a personal call with Alma in Spanish, English, or Portuguese, visit KarmaRise D Global or write directly to hola@karmarisedglobal.com.",
      es: "Para consultas de fabricación de marca propia o concertar una llamada personal con Alma en español, inglés o portugués, visita la web de KarmaRise D Global o escríbenos directamente a hola@karmarisedglobal.com.",
    },
    ctaKarmariseSite: {
      en: "Visit KarmaRise D Global",
      es: "Visitar KarmaRise D Global",
    },
    ctaStockAlmarise: {
      en: "Stock AlmaRise D Brand in your shop",
      es: "Llevar AlmaRise D Brand a mi tienda",
    },
  },
} as const;
