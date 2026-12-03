import type { SiteLanguage } from "@/data/coming-soon";
import { OFFICIAL_SOCIALS } from "@/data/socials";

export type LegalRouteSlug =
  | "/legal-notice"
  | "/privacy-policy"
  | "/cookie-policy"
  | "/terms";

export function localizePath(path: string, language: SiteLanguage): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (language === "es") {
    return clean === "/" ? "/es" : `/es${clean}`;
  }
  return clean;
}

export interface LegalNavLinkItem {
  readonly href: LegalRouteSlug;
  readonly label: Record<SiteLanguage, string>;
  readonly shortLabel: Record<SiteLanguage, string>;
}

export const LEGAL_NAV_LINKS: readonly LegalNavLinkItem[] = [
  {
    href: "/legal-notice",
    label: { en: "Legal notice", es: "Aviso legal" },
    shortLabel: { en: "Legal notice", es: "Aviso legal" },
  },
  {
    href: "/privacy-policy",
    label: { en: "Privacy policy", es: "Política de privacidad" },
    shortLabel: { en: "Privacy", es: "Privacidad" },
  },
  {
    href: "/cookie-policy",
    label: { en: "Cookie policy", es: "Política de cookies" },
    shortLabel: { en: "Cookies", es: "Cookies" },
  },
  {
    href: "/terms",
    label: { en: "Website terms", es: "Condiciones de uso" },
    shortLabel: { en: "Terms", es: "Condiciones" },
  },
];

export const LEGAL_ENTITY = {
  legalName: "Karmarise Global LLP",
  parentBrand: "KarmaRise D Global",
  parentUrl: "https://karmarisedglobal.com",
  llpin: "ACO-3878",
  gstin: "27ABDFK8128R1ZL",
  registeredOffice:
    "2nd floor, Guru Charan Apartment, Ulhasnagar, Maharashtra, India, 421002",
  registeredOfficeLines: [
    "2nd floor, Guru Charan Apartment",
    "Ulhasnagar, Maharashtra, India, 421002",
  ],
  mapsUrl:
    "https://www.google.com/maps/place/Guru+Charan/@19.2324905,73.1534675,49m/data=!3m1!1e3!4m6!3m5!1s0x3be7943c1ba890cf:0x3c332f2cfae05f64!8m2!3d19.2325!4d73.1536!16s%2Fg%2F1pyqv_7by?entry=ttu&g_ep=EgoyMDI2MTExMC4wIKXMDSoASAFQAw%3D%3D",
  whatsappHref: "https://wa.me/34611722276",
  phoneSpain: "+34 611 722 276",
  phoneSpainHref: "tel:+34611722276",
  phoneIndia: "+91 8530009798",
  phoneIndiaHref: "tel:+918530009798",
  primaryEmail: "hola@karmarisedglobal.com",
  supportEmail: "support@karmarisedglobal.com",
  indiaEmail: "namaste@karmarisedglobal.com",
  storiesEmail: "stories@karmarisedglobal.com",
  accountsEmail: "accounts@karmarisedglobal.com",
} as const;

export const LEGAL_DATES = {
  effective: {
    en: "15 May 2025",
    es: "15 de mayo de 2025",
  },
  updated: {
    en: "3 December 2026",
    es: "3 de diciembre de 2026",
  },
} as const;

export interface EntityFactRow {
  readonly id: string;
  readonly label: Record<SiteLanguage, string>;
  readonly type: "text" | "code" | "date" | "address";
  readonly value: Record<SiteLanguage, string>;
}

export const ENTITY_FACT_ROWS: readonly EntityFactRow[] = [
  {
    id: "legal-name",
    label: { en: "Registered legal name", es: "Denominación social" },
    type: "text",
    value: { en: LEGAL_ENTITY.legalName, es: LEGAL_ENTITY.legalName },
  },
  {
    id: "brands",
    label: {
      en: "Commercial and public brands",
      es: "Marcas comerciales y públicas",
    },
    type: "text",
    value: {
      en: "AlmaRise D Brand (AlmaRise D Reborn, AlmaRise D Organic, AlmaRise D Home Decor) · Owned brand of KarmaRise D Global",
      es: "AlmaRise D Brand (AlmaRise D Reborn, AlmaRise D Organic y AlmaRise D Home Decor) · Marca propia de KarmaRise D Global",
    },
  },
  {
    id: "registry",
    label: { en: "Legal form and registry", es: "Forma jurídica y registro" },
    type: "text",
    value: {
      en: "Limited Liability Partnership registered with the Registrar of Companies, Mumbai (Ministry of Corporate Affairs, Government of India)",
      es: "Limited Liability Partnership inscrita ante el Registrar of Companies, Mumbai (Ministerio de Asuntos Corporativos, Gobierno de la India)",
    },
  },
  {
    id: "llpin",
    label: {
      en: "LLP Identification Number (LLPIN)",
      es: "Número de identificación LLP (LLPIN)",
    },
    type: "code",
    value: { en: LEGAL_ENTITY.llpin, es: LEGAL_ENTITY.llpin },
  },
  {
    id: "incorporation",
    label: { en: "Date of incorporation", es: "Fecha de constitución" },
    type: "date",
    value: {
      en: LEGAL_DATES.effective.en,
      es: LEGAL_DATES.effective.es,
    },
  },
  {
    id: "gstin",
    label: {
      en: "Goods and Services Tax ID (GSTIN)",
      es: "Identificación fiscal GST (GSTIN)",
    },
    type: "code",
    value: { en: LEGAL_ENTITY.gstin, es: LEGAL_ENTITY.gstin },
  },
  {
    id: "registered-office",
    label: {
      en: "Registered office and principal place of business",
      es: "Domicilio social y sede principal",
    },
    type: "address",
    value: {
      en: LEGAL_ENTITY.registeredOffice,
      es: LEGAL_ENTITY.registeredOffice,
    },
  },
];

export interface OfficialEmailGroup {
  readonly id: string;
  readonly heading: Record<SiteLanguage, string>;
  readonly items: readonly {
    readonly email: string;
    readonly department: Record<SiteLanguage, string>;
  }[];
}

export const OFFICIAL_EMAIL_GROUPS: readonly OfficialEmailGroup[] = [
  {
    id: "almarise-and-commercial",
    heading: {
      en: "AlmaRise D Brand, boutiques, and commercial enquiries",
      es: "AlmaRise D Brand, comercios y consultas comerciales",
    },
    items: [
      {
        email: "hola@karmarisedglobal.com",
        department: {
          en: "Shopper, boutique (B2B), and Client intake across Spain, the rest of Europe, and internationally (Spanish, English, and Portuguese)",
          es: "Atención a clientas, comercios (B2B) y consultas en España, el resto de Europa e internacional (español, inglés y portugués)",
        },
      },
      {
        email: "stories@karmarisedglobal.com",
        department: {
          en: "AlmaRise D Brand, editorial Stories, press, and media enquiries",
          es: "Consultas sobre AlmaRise D Brand, Historias editoriales, prensa y medios",
        },
      },
      {
        email: "namaste@karmarisedglobal.com",
        department: {
          en: "India Client and general commercial intake",
          es: "Atención comercial general y consultas en la India",
        },
      },
    ],
  },
  {
    id: "founders-and-operations",
    heading: {
      en: "Founders and Indian production partners",
      es: "Fundadores y unidades de producción en la India",
    },
    items: [
      {
        email: "alma@karmarisedglobal.com",
        department: {
          en: "Alma, Co-Founder and operations across Spain, the rest of Europe, and India",
          es: "Alma, cofundadora y operaciones en España, el resto de Europa y la India",
        },
      },
      {
        email: "shirish@karmarisedglobal.com",
        department: {
          en: "Shirish, Designated Partner and India operations",
          es: "Shirish, socio director y operaciones en la India",
        },
      },
      {
        email: "partners@karmarisedglobal.com",
        department: {
          en: "Manufacturing Partners, family-run production units, and artisan collectives in India",
          es: "Unidades de producción colaboradoras, fábricas familiares y colectivos de artesanas en la India",
        },
      },
    ],
  },
  {
    id: "privacy-support-accounts",
    heading: {
      en: "Privacy, support, and invoicing",
      es: "Privacidad, soporte y facturación",
    },
    items: [
      {
        email: "support@karmarisedglobal.com",
        department: {
          en: "Customer support, data protection, and Statutory Grievance Officer",
          es: "Soporte, protección de datos y responsable de reclamaciones",
        },
      },
      {
        email: "accounts@karmarisedglobal.com",
        department: {
          en: "Billing, invoicing, export paperwork, and GST documentation",
          es: "Facturación, documentación de exportación y gestión GST",
        },
      },
    ],
  },
];

export const OFFICIAL_SOCIAL_DIRECTORY: ReadonlyArray<{
  readonly id: string;
  readonly href: string;
  readonly label: Record<SiteLanguage, string>;
  readonly note: Record<SiteLanguage, string>;
}> = [
  {
    id: "almarise-instagram",
    href: OFFICIAL_SOCIALS.almariseInstagram,
    label: {
      en: "AlmaRise D Brand on Instagram",
      es: "AlmaRise D Brand en Instagram",
    },
    note: {
      en: "AlmaRise D Reborn, AlmaRise D Organic, and AlmaRise D Home Decor",
      es: "AlmaRise D Reborn, AlmaRise D Organic y AlmaRise D Home Decor",
    },
  },
  {
    id: "karmarise-instagram",
    href: OFFICIAL_SOCIALS.karmariseInstagram,
    label: {
      en: "KarmaRise D Global on Instagram",
      es: "KarmaRise D Global en Instagram",
    },
    note: {
      en: "Materials, samples, and studio work in India",
      es: "Materiales, muestras y trabajo sobre el terreno en la India",
    },
  },
  {
    id: "karmarise-linkedin",
    href: OFFICIAL_SOCIALS.karmariseLinkedIn,
    label: {
      en: "KarmaRise D Global on LinkedIn",
      es: "KarmaRise D Global en LinkedIn",
    },
    note: {
      en: "Parent company updates and B2B manufacturing notes",
      es: "Actualizaciones de la empresa matriz y notas de producción B2B",
    },
  },
  {
    id: "alma-linkedin",
    href: OFFICIAL_SOCIALS.almaLinkedIn,
    label: {
      en: "Alma on LinkedIn",
      es: "Alma en LinkedIn",
    },
    note: {
      en: "Co-Founder and European operations",
      es: "Cofundadora y operaciones en España y el resto de Europa",
    },
  },
  {
    id: "shirish-linkedin",
    href: OFFICIAL_SOCIALS.shirishLinkedIn,
    label: {
      en: "Shirish on LinkedIn",
      es: "Shirish en LinkedIn",
    },
    note: {
      en: "Designated Partner, Bar Council advocate, and India operations",
      es: "Socio director, abogado colegiado en el Bar Council y operaciones en la India",
    },
  },
];

export interface CookieInventoryItem {
  readonly id: string;
  readonly name: Record<SiteLanguage, string>;
  readonly storageType: Record<SiteLanguage, string>;
  readonly provider: Record<SiteLanguage, string>;
  readonly purpose: Record<SiteLanguage, string>;
  readonly duration: Record<SiteLanguage, string>;
  readonly category: Record<SiteLanguage, string>;
}

export const ALMARISE_COOKIE_INVENTORY: readonly CookieInventoryItem[] = [
  {
    id: "hosting-security",
    name: {
      en: "Network security and bot protection",
      es: "Seguridad de red y protección frente a abusos",
    },
    storageType: {
      en: "Technical server and edge logs",
      es: "Registros técnicos de servidor y red",
    },
    provider: {
      en: "Hosting and security provider",
      es: "Proveedor de alojamiento y seguridad",
    },
    purpose: {
      en: "Delivers pages reliably and protects the website against automated abuse and denial-of-service traffic.",
      es: "Garantiza la entrega segura de las páginas y protege el sitio web frente a tráfico automatizado o abusivo.",
    },
    duration: {
      en: "Session / short operational window",
      es: "Sesión / ventana técnica breve",
    },
    category: {
      en: "Strictly necessary",
      es: "Estrictamente necesaria",
    },
  },
  {
    id: "route-language",
    name: {
      en: "Language route selection",
      es: "Selección de idioma mediante ruta",
    },
    storageType: {
      en: "URL path (/ and /es)",
      es: "Ruta URL (/ y /es)",
    },
    provider: {
      en: "AlmaRise D Brand (Karmarise Global LLP)",
      es: "AlmaRise D Brand (Karmarise Global LLP)",
    },
    purpose: {
      en: "Serves the website in English (en-GB) or Peninsular Spanish (es-ES) without placing tracking cookies on your device.",
      es: "Muestra el sitio web en inglés (en-GB) o español (es-ES) sin instalar cookies de seguimiento en su dispositivo.",
    },
    duration: {
      en: "No persistent cookie stored",
      es: "No guarda cookie persistente",
    },
    category: {
      en: "Strictly necessary",
      es: "Estrictamente necesaria",
    },
  },
];

export interface BrowserGuideItem {
  readonly browser: string;
  readonly steps: Record<SiteLanguage, readonly string[]>;
}

export const BROWSER_GUIDES: readonly BrowserGuideItem[] = [
  {
    browser: "Google Chrome",
    steps: {
      en: ["Settings", "Privacy and security", "Cookies and other site data"],
      es: [
        "Configuración",
        "Privacidad y seguridad",
        "Cookies y otros datos de sitios",
      ],
    },
  },
  {
    browser: "Mozilla Firefox",
    steps: {
      en: ["Settings", "Privacy & Security", "Cookies and Site Data"],
      es: ["Ajustes", "Privacidad y seguridad", "Cookies y datos del sitio"],
    },
  },
  {
    browser: "Apple Safari",
    steps: {
      en: ["Settings / Preferences", "Privacy", "Manage Website Data"],
      es: [
        "Ajustes / Preferencias",
        "Privacidad",
        "Gestionar datos de sitios web",
      ],
    },
  },
  {
    browser: "Microsoft Edge",
    steps: {
      en: [
        "Settings",
        "Cookies and site permissions",
        "Manage and delete cookies and site data",
      ],
      es: [
        "Configuración",
        "Cookies y permisos del sitio",
        "Administrar y eliminar cookies y datos del sitio",
      ],
    },
  },
];

export interface DataProcessorItem {
  readonly id: string;
  readonly processor: Record<SiteLanguage, string>;
  readonly role: Record<SiteLanguage, string>;
  readonly dataProcessed: Record<SiteLanguage, string>;
  readonly locationAndSafeguard: Record<SiteLanguage, string>;
}

export const ALMARISE_DATA_PROCESSORS: readonly DataProcessorItem[] = [
  {
    id: "hosting-and-security",
    processor: {
      en: "Website hosting and network security",
      es: "Alojamiento web y seguridad de red",
    },
    role: {
      en: "Serves the AlmaRise D Brand website, assets, and abuse-prevention controls.",
      es: "Sirve las páginas y recursos de AlmaRise D Brand y aplica controles de seguridad frente a abusos.",
    },
    dataProcessed: {
      en: "Standard technical connection metadata (IP address, request headers, and temporary security logs).",
      es: "Metadatos técnicos estándar de conexión (dirección IP, cabeceras de solicitud y registros temporales de seguridad).",
    },
    locationAndSafeguard: {
      en: "EU / US and global network (European Commission Standard Contractual Clauses and applicable transfer safeguards).",
      es: "UE / EE. UU. y red global (Cláusulas Contractuales Tipo de la Comisión Europea y garantías aplicables).",
    },
  },
  {
    id: "email-and-communications",
    processor: {
      en: "Direct email and launch-list communications",
      es: "Correo directo y avisos de lanzamiento",
    },
    role: {
      en: "Handles B2C early-list messages, B2B boutique enquiries, and customer support correspondence sent to official @karmarisedglobal.com mailboxes.",
      es: "Gestiona las comunicaciones de aviso de lanzamiento B2C, consultas de comercios B2B y soporte enviadas a los buzones oficiales @karmarisedglobal.com.",
    },
    dataProcessed: {
      en: "Contact email address, optional boutique or company name, preferred language, and message contents.",
      es: "Correo electrónico de contacto, nombre opcional de comercio o empresa, idioma preferido y contenido del mensaje.",
    },
    locationAndSafeguard: {
      en: "European Union / US infrastructure subject to GDPR and European Commission Standard Contractual Clauses.",
      es: "Infraestructura en la Unión Europea / EE. UU. sujeta al RGPD y a Cláusulas Contractuales Tipo de la Comisión Europea.",
    },
  },
];
