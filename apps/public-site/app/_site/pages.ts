/** Every public page: its address, words for search engines and cards, form and questions. Page bodies are in ./content. */
export type Want = "visit" | "day" | "care" | "provider" | "host" | "county" | "partner" | "ask";
export type SitePageInfo = {
  path: string;
  lang: "en" | "es";
  /** Short name for the trail search engines show. The title answers when there is none. */
  name?: string;
  title: string;
  h1: string;
  description: string;
  /** The same page in the other language. */
  alt?: string;
  /** True while a fluent reader still has to approve the words. The address leads to the page in the other language. */
  held?: boolean;
  className: string;
  updated?: string;
  register?: { want: Want; button: string; heading: string; text: string; image: string[] };
  /** Answers may hold links written as [words](address). */
  faq?: { heading: string; items: { q: string; a: string }[] };
  graph?: Record<string, unknown>[];
};

const list = {
  home: {
    path: "/",
    lang: "en",
    title: "Care close to home in New York",
    h1: "Good health should be close to home.",
    description: "SozoRock® Health brings licensed care, screenings and health education to rural and underserved communities across New York State.",
    alt: "es",
    className: "",
    register: {
      want: "visit",
      button: "Register",
      heading: "Tell us what you need. We will help you take the next step.",
      text: "It takes about two minutes. A person on our team will write back to you. Please leave out health and money details.",
      image: ["bench", "A grandfather laughs with two children on a park bench"],
    },
    graph: [
      {
        "@type": "Service",
        name: "Health Equity Hubs",
        serviceType: "Telehealth access",
        description: "A private room, a SozoRock secure tablet and secure Wi-Fi in a trusted place, so a person can meet a licensed provider.",
        url: "https://health.sozorockfoundation.org/health-equity-hubs",
        provider: {
          "@id": "https://www.sozorockfoundation.org/#organization",
        },
        areaServed: {
          "@type": "State",
          name: "New York",
        },
      },
      {
        "@type": "Service",
        name: "Health Access Day",
        serviceType: "Health screening and education",
        description: "A day of screenings, health education and interpretation in each of the ten regions of New York. The 2027 schedule is tentative.",
        url: "https://health.sozorockfoundation.org/health-access-day",
        provider: {
          "@id": "https://www.sozorockfoundation.org/#organization",
        },
        areaServed: {
          "@type": "State",
          name: "New York",
        },
      },
      {
        "@type": "Service",
        name: "Primary Care Access Program",
        serviceType: "Primary care access",
        description: "Primary care, telehealth and help with transportation for New Yorkers 64 or younger with a chronic illness and financial need.",
        url: "https://health.sozorockfoundation.org/primary-care-access",
        provider: {
          "@id": "https://www.sozorockfoundation.org/#organization",
        },
        areaServed: {
          "@type": "State",
          name: "New York",
        },
      },
      {
        "@type": "Service",
        name: "Bring Your Own Platform (BYOP)",
        serviceType: "Telehealth access for licensed providers",
        description: "Licensed New York providers see patients on their own telehealth platform from a private room in a trusted place.",
        url: "https://health.sozorockfoundation.org/providers",
        provider: {
          "@id": "https://www.sozorockfoundation.org/#organization",
        },
        areaServed: {
          "@type": "State",
          name: "New York",
        },
      },
    ],
  },
  hubs: {
    path: "/health-equity-hubs",
    lang: "en",
    name: "Health Equity Hubs",
    title: "Health Equity Hubs for telehealth visits",
    h1: "See your provider from a room near you.",
    description: "A Health Equity Hub is a private room near you with a SozoRock secure tablet and secure Wi-Fi, so you can meet a licensed provider without a long drive.",
    className: "p-hubs",
    register: {
      want: "visit",
      button: "Register",
      heading: "Register for a hub.",
      text: "Tell us your county and the hub you prefer. We will write to you when a room is ready there. Please leave out health and money details.",
      image: ["porch", "A family of several ages sits on the steps of a front porch"],
    },
    faq: {
      heading: "Good to know before you go.",
      items: [
        {
          q: "Can I see my own provider?",
          a: "Yes, if your provider offers video visits. They join on the SozoRock secure tablet, so you keep the person who already knows you.",
        },
        {
          q: "Who holds my health record?",
          a: "Your provider does. We do not record the visit, and no patient record stays on the tablet.",
        },
        {
          q: "What if I am not used to tablets?",
          a: "The tablet is set up before you sit down. Tell us when you register if you would like help to start.",
        },
        {
          q: "What if I need care right away?",
          a: "A hub is not for emergencies. Call 911 in an emergency, or call or text 988 in a crisis.",
        },
      ],
    },
  },
  day: {
    path: "/health-access-day",
    lang: "en",
    name: "Health Access Day",
    title: "Health Access Day: screenings near you",
    h1: "One day can start a lifetime of care.",
    description: "Health Access Day brings screenings, health education and interpretation to a place people know, in each of the ten regions of New York in 2027.",
    className: "p-day",
    register: {
      want: "county",
      button: "Send request",
      heading: "Bring a Health Access Day to your community.",
      text: "Tell us your county and your role. We will write back to plan a date and place with you. You may also ask to hear when a day is set near you.",
      image: ["hug", "A young woman hugs an older man on a porch"],
    },
    graph: [
      {
        "@type": "Service",
        name: "Health Access Day",
        serviceType: "Health screening and education",
        provider: {
          "@id": "https://www.sozorockfoundation.org/#organization",
        },
        areaServed: {
          "@type": "State",
          name: "New York",
        },
      },
    ],
  },
  care: {
    path: "/primary-care-access",
    lang: "en",
    name: "Primary care",
    title: "Primary care for chronic illness in New York",
    h1: "A doctor for the whole year.",
    description: "The Primary Care Access Program connects New Yorkers 64 or younger, with a chronic illness and financial need, to primary care, telehealth and help with transportation.",
    alt: "es-care",
    className: "p-care",
    register: {
      want: "care",
      button: "Join the list",
      heading: "Join the primary care list.",
      text: "It takes about two minutes. We ask how to reach you and nothing about your health. Joining the list does not enroll you or promise a place.",
      image: ["garden", "A father holds his young daughter among orange flowers"],
    },
    faq: {
      heading: "Before you join.",
      items: [
        {
          q: "Is this health insurance?",
          a: "No. The program connects you with primary care. It does not replace health insurance.",
        },
        {
          q: "Does joining the list give me a place?",
          a: "No. It tells us you are interested, so we can write to you and go through the details with you.",
        },
        {
          q: "Who gives the care?",
          a: "All care is delivered by licensed providers in New York State.",
        },
        {
          q: "What do you ask me for?",
          a: "Your name, your county, the language you prefer, and an email or phone number. You also confirm that you live in New York State and are 64 or younger. Please do not send health or money details.",
        },
      ],
    },
    graph: [
      {
        "@type": "Service",
        name: "Primary Care Access Program",
        serviceType: "Primary care access",
        provider: {
          "@id": "https://www.sozorockfoundation.org/#organization",
        },
        areaServed: {
          "@type": "State",
          name: "New York",
        },
      },
    ],
  },
  providers: {
    path: "/providers",
    lang: "en",
    name: "Providers",
    title: "Telehealth rooms for New York providers",
    h1: "Your practice can reach the next county.",
    description: "Bring Your Own Platform (BYOP) lets licensed New York providers see patients on their own telehealth platform from a private room, with no cost and no agreement.",
    className: "p-providers",
    register: {
      want: "provider",
      button: "Register as a provider",
      heading: "Register as a provider.",
      text: "Tell us your license and where you would like to help. We will write back about rooms and times.",
      image: ["park", "An older couple walk arm in arm through a park"],
    },
    faq: {
      heading: "Questions providers ask.",
      items: [
        {
          q: "What does it cost me?",
          a: "Nothing. There is no cost to you and no agreement to sign.",
        },
        {
          q: "Do I have to change my platform?",
          a: "No. You keep the telehealth platform you use now, as long as it meets HIPAA, the federal privacy law.",
        },
        {
          q: "Who holds the patient record?",
          a: "You do. We do not record visits, and no patient record stays on our tablet.",
        },
        {
          q: "Can I see patients I do not know yet?",
          a: "You decide which patients you see, and you make every clinical decision.",
        },
      ],
    },
    graph: [
      {
        "@type": "Service",
        name: "Bring Your Own Platform (BYOP)",
        serviceType: "Telehealth access for licensed providers",
        provider: {
          "@id": "https://www.sozorockfoundation.org/#organization",
        },
        areaServed: {
          "@type": "State",
          name: "New York",
        },
      },
    ],
  },
  libraries: {
    path: "/libraries",
    lang: "en",
    name: "Libraries and communities",
    title: "Host a telehealth room at your library",
    h1: "Care can start at your library.",
    description: "Libraries, community centers and counties can host a Health Equity Hub. You offer a private room; we bring the SozoRock secure tablet and secure Wi-Fi.",
    className: "p-libraries",
    register: {
      want: "host",
      button: "Offer a room",
      heading: "Offer a room.",
      text: "Tell us the name of your library or center and your county. We will write back to talk about the room, the times and what your community needs.",
      image: ["read2", "A man reads a book in a library while a student works behind him"],
    },
    faq: {
      heading: "Questions hosts ask.",
      items: [
        {
          q: "Do our staff give medical advice?",
          a: "No. Licensed providers give all care by video. Your staff welcome people and point to the room, as they do today.",
        },
        {
          q: "Do we have to buy equipment?",
          a: "No. We bring the SozoRock secure tablet and secure Wi-Fi for the room.",
        },
        {
          q: "Will we hold health records?",
          a: "No. The record stays with the provider. Visits are not recorded, and no patient record stays on the tablet.",
        },
        {
          q: "Can a county take part?",
          a: "Yes. A county can ask for a Health Access Day, suggest a place for a hub, or both.",
        },
      ],
    },
  },
  insights: {
    path: "/insights",
    lang: "en",
    name: "Insights",
    title: "New York county health data and research",
    h1: "What stands between your county and good health?",
    description: "See how each of New York’s 62 counties compares on doctors, aging, chronic illness, rides, internet, language and poverty, with research from The SozoRock Foundation.",
    className: "p-insights",
    register: {
      want: "county",
      button: "Send request",
      heading: "Put the data to work where you live.",
      text: "Tell us your county and your role. We can talk through what the figures mean, which program fits and how it supports your county’s own health goals.",
      image: ["valley", "A road runs through a green valley town"],
    },
    graph: [
      {
        "@type": "Dataset",
        name: "New York county health access measures",
        description: "Nine measures of access to care for the 62 counties of New York State, from County Health Rankings, CDC PLACES and the Census Bureau.",
        creator: {
          "@id": "https://www.sozorockfoundation.org/#organization",
        },
        isBasedOn: ["https://www.countyhealthrankings.org/health-data/new-york", "https://www.cdc.gov/places/", "https://www.census.gov/programs-surveys/acs"],
        spatialCoverage: "New York State",
      },
    ],
  },
  explore: {
    path: "/explore",
    lang: "en",
    title: "Health data for every U.S. county",
    h1: "How healthy is your county?",
    description: "Compare any two U.S. counties on 21 measures of chronic illness, access to care and prevention, with the likely range for each one. Free to use and download.",
    className: "p-explore",
    register: {
      want: "county",
      button: "Send request",
      heading: "Put the data to work where you live.",
      text: "Tell us your county and your role. We can talk through what the figures mean and which program fits.",
      image: ["valley", "A road runs through a green valley town"],
    },
    faq: {
      heading: "Read the numbers with care.",
      items: [
        {
          q: "Do these numbers come from health records?",
          a: "No. The Centers for Disease Control and Prevention (CDC) makes these estimates with a model, using a large phone survey. They are not records of real patients.",
        },
        {
          q: "What does “likely between” mean?",
          a: "Every estimate has some room for error. The true figure most likely falls inside that range, which is called a 95% confidence interval. If two counties have ranges that overlap, the gap between them may not be real.",
        },
        {
          q: "Which year are the figures from?",
          a: "Most come from 2023 surveys. Dental visits, colorectal screening and mammograms come from 2022. The CDC released them in December 2025.",
        },
        {
          q: "Can I look up a city or a ZIP Code?",
          a: "These figures describe a whole county. A city or ZIP Code can cross county lines, so choose the county that covers most of it.",
        },
        {
          q: "Why is a figure missing?",
          a: "The CDC does not publish every measure for every county. We leave a gap as a gap and do not fill it with a guess.",
        },
      ],
    },
    graph: [
      {
        "@type": "Dataset",
        name: "County health, access and prevention measures for the United States",
        description: "21 modeled estimates for every U.S. county with 95% confidence intervals, from CDC PLACES, 2025 release.",
        creator: {
          "@id": "https://www.sozorockfoundation.org/#organization",
        },
        isBasedOn: "https://data.cdc.gov/d/i46a-9kgh",
        spatialCoverage: "United States",
      },
    ],
  },
  data: {
    path: "/evidence",
    lang: "en",
    title: "About the data",
    h1: "Every number here has a source.",
    description: "Where the health data on this site comes from, how we work out each figure, what it cannot tell you, and the files to download.",
    className: "p-data",
    register: {
      want: "ask",
      button: "Send question",
      heading: "Ask us about a figure.",
      text: "Tell us which number and which page. A person on our team will write back to you.",
      image: ["read2", "A man reads a book in a library while a student works behind him"],
    },
    faq: {
      heading: "How we work out the numbers.",
      items: [
        {
          q: "How did you get New York’s figures for diabetes and high blood pressure?",
          a: "The CDC gives an estimate for each county. We multiply it by the number of adults who live there, add up all 62 counties and divide by all adults. That gives 11.5% for diabetes, or about 1.8 million adults, and 32.6% for high blood pressure. These are our sums, not an official state survey.",
        },
        {
          q: "Why does the state report a different number for diabetes?",
          a: "New York State ran its own survey in 2024 and found that 12.3% of adults, about 1.9 million people, have been told they have diabetes. It is a different year and a different method, so the gap between the two is not a trend. [Read the state’s report, September 2026](https://www.health.ny.gov/statistics/brfss/reports/docs/2026-19_brfss_diabetes.pdf).",
        },
        {
          q: "What does “share of need met” mean?",
          a: "The federal government marks areas that are short of primary care doctors. It then compares the doctors those areas have with the number they would need to come off the list. On September 30, 2026 that share was 35.4% in New York and 46.8% nationwide. It does not tell you how many people get care or how long they wait.",
        },
        {
          q: "Who counts as a primary care doctor?",
          a: "County figures count physicians only, from 2022. Nurse practitioners and physician assistants also give primary care, but they are not in the count.",
        },
        {
          q: "Do these figures show the results of your programs?",
          a: "No. They describe communities and show where help is needed. When our programs have results to report, we will say so clearly and keep them apart.",
        },
      ],
    },
  },
  contact: {
    path: "/contact",
    lang: "en",
    title: "Contact us",
    h1: "How can we help?",
    description: "Contact SozoRock® Health about care near you, the primary care list, offering a room, seeing patients through BYOP, planning a Health Access Day or partnering with us.",
    className: "p-contact",
    register: {
      want: "ask",
      button: "Send",
      heading: "Write to us.",
      text: "It takes about two minutes. A person on our team will write back to you. Please leave out health and money details.",
      image: ["bench", "A grandfather laughs with two children on a park bench"],
    },
  },
  es: {
    path: "/es",
    lang: "es",
    title: "Atención médica cerca de casa",
    h1: "La buena salud debe estar cerca de casa.",
    description: "SozoRock® Health acerca la atención con licencia, las pruebas de detección y la educación en salud a comunidades rurales y desatendidas del estado de Nueva York.",
    alt: "home",
    held: true,
    className: "p-hubs",
    register: {
      want: "visit",
      button: "Registrarse",
      heading: "Díganos qué necesita.",
      text: "Toma unos dos minutos. Una persona de nuestro equipo le responderá. No incluya datos de salud ni de dinero.",
      image: ["bench", "Un abuelo ríe con dos niños en la banca de un parque"],
    },
    faq: {
      heading: "Antes de su visita.",
      items: [
        {
          q: "¿Puedo ver a mi propio proveedor?",
          a: "Sí, si su proveedor ofrece consultas por video. Se conecta en la tableta segura de SozoRock, así que usted sigue con quien ya le conoce.",
        },
        {
          q: "¿Quién guarda mi expediente médico?",
          a: "Su proveedor. No grabamos la consulta y en la tableta no queda ningún expediente.",
        },
        {
          q: "¿Y si no hablo inglés?",
          a: "Díganos en el formulario qué idioma prefiere. Health Access Day también ofrece interpretación.",
        },
        {
          q: "¿Y si necesito atención ahora mismo?",
          a: "Un centro no es para emergencias. Llame al 911 si hay una emergencia. En una crisis, llame al 988 y oprima 2 para español, o envíe AYUDA al 988.",
        },
      ],
    },
  },
  "es-care": {
    path: "/es/primary-care-access",
    lang: "es",
    title: "Atención primaria",
    h1: "Un médico para todo el año.",
    description: "El Programa de Acceso a la Atención Primaria conecta a personas de Nueva York de 64 años o menos, con una enfermedad crónica y necesidad económica, con atención primaria.",
    alt: "care",
    held: true,
    className: "p-care",
    register: {
      want: "care",
      button: "Unirse a la lista",
      heading: "Únase a la lista de atención primaria.",
      text: "Toma unos dos minutos. Le preguntamos cómo comunicarnos con usted y nada sobre su salud. Unirse a la lista no lo inscribe ni le promete un lugar.",
      image: ["garden", "Un padre carga a su hija pequeña entre flores anaranjadas"],
    },
    faq: {
      heading: "Antes de unirse.",
      items: [
        {
          q: "¿Es un seguro médico?",
          a: "No. El programa lo conecta con atención primaria. No reemplaza un seguro médico.",
        },
        {
          q: "¿Unirme a la lista me da un lugar?",
          a: "No. Nos dice que le interesa, para poder escribirle y repasar los detalles con usted.",
        },
        {
          q: "¿Quién brinda la atención?",
          a: "Toda la atención la brindan proveedores con licencia en el estado de Nueva York.",
        },
        {
          q: "¿Qué datos me piden?",
          a: "Su nombre, su condado, el idioma que prefiere y un correo electrónico o teléfono. También confirma que vive en el estado de Nueva York y tiene 64 años o menos. No envíe datos de salud ni de dinero.",
        },
      ],
    },
  },
  privacy: {
    path: "/privacy",
    lang: "en",
    title: "Privacy Notice",
    h1: "Privacy Notice",
    description: "What SozoRock® Health collects when you write to us, how we use it, how long we keep it and how to ask us to delete it.",
    alt: "es-privacy",
    className: "p-legal",
    updated: "Last updated December 25, 2026",
  },
  terms: {
    path: "/terms",
    lang: "en",
    title: "Terms of Use",
    h1: "Terms of Use",
    description: "The terms for using the SozoRock® Health website, including what the site can and cannot do for you.",
    alt: "es-terms",
    className: "p-legal",
    updated: "Last updated September 7, 2026",
  },
  accessibility: {
    path: "/accessibility",
    lang: "en",
    title: "Accessibility Statement",
    h1: "Accessibility Statement",
    description: "How SozoRock® Health makes this website usable for everyone, and how to report a barrier.",
    alt: "es-accessibility",
    className: "p-legal",
    updated: "Last updated September 7, 2026",
  },
  nondiscrimination: {
    path: "/nondiscrimination",
    lang: "en",
    title: "Nondiscrimination Notice",
    h1: "Nondiscrimination Notice",
    description: "SozoRock® Health welcomes everyone. How to ask for an accommodation or report a concern.",
    alt: "es-nondiscrimination",
    className: "p-legal",
    updated: "Last updated September 7, 2026",
  },
  "es-privacy": {
    path: "/es/privacy",
    lang: "es",
    title: "Aviso de privacidad",
    h1: "Aviso de privacidad",
    description: "Qué datos recopila SozoRock® Health, cómo los usa, cuánto tiempo los guarda y cómo pedir que los eliminemos.",
    alt: "privacy",
    held: true,
    className: "p-legal",
    updated: "Última actualización: 25 de diciembre de 2026",
  },
  "es-terms": {
    path: "/es/terms",
    lang: "es",
    title: "Condiciones de uso",
    h1: "Condiciones de uso",
    description: "Las condiciones de uso del sitio web de SozoRock® Health.",
    alt: "terms",
    className: "p-legal",
    updated: "Última actualización: 7 de septiembre de 2026",
  },
  "es-accessibility": {
    path: "/es/accessibility",
    lang: "es",
    title: "Declaración de accesibilidad",
    h1: "Declaración de accesibilidad",
    description: "Cómo SozoRock® Health hace accesible este sitio web y cómo informar de una barrera.",
    alt: "accessibility",
    className: "p-legal",
    updated: "Última actualización: 7 de septiembre de 2026",
  },
  "es-nondiscrimination": {
    path: "/es/nondiscrimination",
    lang: "es",
    title: "Aviso de no discriminación",
    h1: "Aviso de no discriminación",
    description: "SozoRock® Health recibe a todas las personas. Cómo pedir una adaptación o informar de una inquietud.",
    alt: "nondiscrimination",
    className: "p-legal",
    updated: "Última actualización: 7 de septiembre de 2026",
  },
} satisfies Record<string, SitePageInfo>;

export type SitePageName = keyof typeof list;
export const sitePages: Record<SitePageName, SitePageInfo> = list;

const all: Record<string, SitePageInfo> = sitePages;

/** The same page in the other language, when readers can open it. */
export function otherLanguage(name: SitePageName): SitePageInfo | undefined {
  const other = all[all[name].alt ?? ""];
  return other?.held ? undefined : other;
}

/** Pages a reader can open. */
export const openPages = (Object.keys(sitePages) as SitePageName[]).filter((name) => !all[name].held);

/** Addresses of held pages, each with the page that answers for it. */
export const heldPages = Object.values(all).filter((page) => page.held).map((page) => ({ from: page.path, to: all[page.alt!].path }));

/** The Spanish menu, footer and form go live with the Spanish homepage. */
export const spanishSite = !all.es.held;
