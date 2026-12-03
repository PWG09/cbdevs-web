// All visitor-facing copy, per locale. Spanish is the source; every other locale must
// provide exactly the same keys (enforced by the `Dictionary` type).
// Pure module: imported by server components, structured data and `node --test`.

import type { Locale } from "./config.ts";

const es = {
  meta: {
    title: "CB Dev Studio (CBDEVS) — Diseño y desarrollo web, apps y soluciones para negocios",
    description:
      "Diseñamos y desarrollamos sitios web, apps, sistemas a la medida y automatizaciones para negocios que quieren crecer en línea.",
    contactTitle: "Contacto",
    contactDescription:
      "Cuéntanos sobre tu proyecto de sitio web, sistema o automatización y CB Dev Studio te contacta para conocer los detalles.",
  },
  nav: {
    label: "Principal",
    homeLabel: "inicio",
    services: "Servicios",
    process: "Proceso",
    contact: "Contacto",
    language: "Idioma",
  },
  home: {
    eyebrow: "WEB • APPS • SOLUCIONES",
    titleStart: "Tu negocio merece una presencia digital que",
    titleHighlight: "trabaje por ti.",
    intro:
      "diseñamos y desarrollamos sitios web y apps modernos, rápidos y hechos a la medida, además de sistemas y automatizaciones para negocios que quieren crecer en línea.",
    introPrefix: "En",
    ctaPrimary: "Quiero mi sitio",
    ctaSecondary: "Ver servicios",
    servicesTitle: "Lo que hacemos",
    processTitle: "Un proceso claro",
    steps: [
      { title: "Entendemos", text: "Conocemos tu negocio, tus objetivos y lo que necesitas lograr en línea." },
      { title: "Construimos", text: "Diseñamos y desarrollamos una solución enfocada en resultados." },
      { title: "Lanzamos", text: "Probamos, optimizamos y dejamos todo listo para que tus clientes te encuentren." },
    ],
    contactEyebrow: "03 • EMPECEMOS",
    contactTitle: "¿Tienes una idea?",
    contactText: "Cuéntanos qué necesitas y nos ponemos en contacto contigo.",
    contactCta: "Contactar a",
    footerTagline: "Diseño y desarrollo web",
  },
  services: [
    {
      title: "Sitios web",
      description:
        "Páginas web profesionales, rápidas y adaptadas a celular, pensadas para que tus visitantes te encuentren y se conviertan en clientes.",
    },
    {
      title: "Sistemas personalizados",
      description: "Herramientas internas, paneles y plataformas hechas a la medida de cómo trabaja tu negocio.",
    },
    {
      title: "Automatización",
      description: "Conectamos formularios, pagos, datos y procesos para que dediques menos tiempo a tareas manuales.",
    },
    {
      title: "Mantenimiento",
      description: "Mejoras, seguridad, rendimiento y soporte continuo después del lanzamiento de tu sitio.",
    },
  ],
  contactPage: {
    back: "← CB Dev Studio",
    eyebrow: "HABLEMOS",
    title: "Cuéntanos sobre tu proyecto.",
    intro: "Déjanos tus datos y una breve descripción. Te contactaremos para conocer los detalles.",
    steps: [
      "Revisamos tu mensaje.",
      "Te contactamos por el medio que nos dejes.",
      "Agendamos una llamada y te enviamos una propuesta.",
    ],
  },
  form: {
    name: "Nombre *",
    email: "Email *",
    phone: "Teléfono / WhatsApp",
    company: "Empresa o negocio",
    service: "¿Qué necesitas?",
    servicePlaceholder: "Selecciona una opción",
    budget: "Presupuesto estimado",
    budgetPlaceholder: "Selecciona un rango",
    message: "Cuéntanos de tu proyecto *",
    honeypot: "Sitio web",
    consent: "Acepto que CB Dev Studio me contacte por email, teléfono o WhatsApp sobre esta solicitud. *",
    submit: "Enviar mensaje →",
    sending: "Enviando…",
    sendFailed: "No se pudo enviar el mensaje. Intenta de nuevo.",
    offline: "No hay conexión. Revisa tu internet e intenta de nuevo.",
    successEyebrow: "MENSAJE RECIBIDO",
    successTitle: "Gracias, ya tenemos tu solicitud.",
    successText: "Un miembro del equipo revisará tu proyecto y te contactará pronto por email, teléfono o WhatsApp.",
    sendAnother: "Enviar otro mensaje",
    serviceLabels: {
      "Sitio Web": "Sitio web",
      "Aplicación Web": "Aplicación web",
      "Software Personalizado/Automatización": "Software personalizado / automatización",
      Otro: "Otro",
    },
    budgetLabels: {
      lt_10k: "Menos de $10,000 MXN",
      "10k_30k": "$10,000 – $30,000 MXN",
      "30k_80k": "$30,000 – $80,000 MXN",
      gt_80k: "Más de $80,000 MXN",
      unknown: "Aún no lo sé",
    },
  },
  notFound: {
    title: "No encontramos esta página.",
    text: "Puede que el enlace esté mal escrito o que la página ya no exista.",
    home: "Ir al inicio",
  },
};

export type Dictionary = typeof es;

const en: Dictionary = {
  meta: {
    title: "CB Dev Studio (CBDEVS) — Web design and development, apps and business solutions",
    description:
      "We design and build websites, apps, custom systems and automations for businesses that want to grow online.",
    contactTitle: "Contact",
    contactDescription:
      "Tell us about your website, system or automation project and CB Dev Studio will get in touch to learn the details.",
  },
  nav: {
    label: "Main",
    homeLabel: "home",
    services: "Services",
    process: "Process",
    contact: "Contact",
    language: "Language",
  },
  home: {
    eyebrow: "WEB • APPS • SOLUTIONS",
    titleStart: "Your business deserves a digital presence that",
    titleHighlight: "works for you.",
    intro:
      "we design and build modern, fast, made-to-measure websites and apps, plus systems and automations for businesses that want to grow online.",
    introPrefix: "At",
    ctaPrimary: "Get my website",
    ctaSecondary: "See services",
    servicesTitle: "What we do",
    processTitle: "A clear process",
    steps: [
      { title: "We listen", text: "We get to know your business, your goals and what you need to achieve online." },
      { title: "We build", text: "We design and develop a solution focused on results." },
      { title: "We launch", text: "We test, optimize and get everything ready so your customers can find you." },
    ],
    contactEyebrow: "03 • LET'S START",
    contactTitle: "Have an idea?",
    contactText: "Tell us what you need and we'll get in touch with you.",
    contactCta: "Contact",
    footerTagline: "Web design and development",
  },
  services: [
    {
      title: "Websites",
      description:
        "Professional, fast, mobile-friendly websites built so visitors can find you and become customers.",
    },
    {
      title: "Custom systems",
      description: "Internal tools, dashboards and platforms tailored to the way your business works.",
    },
    {
      title: "Automation",
      description: "We connect forms, payments, data and processes so you spend less time on manual tasks.",
    },
    {
      title: "Maintenance",
      description: "Improvements, security, performance and ongoing support after your site launches.",
    },
  ],
  contactPage: {
    back: "← CB Dev Studio",
    eyebrow: "LET'S TALK",
    title: "Tell us about your project.",
    intro: "Leave your details and a short description. We'll reach out to learn more.",
    steps: [
      "We review your message.",
      "We contact you the way you prefer.",
      "We schedule a call and send you a proposal.",
    ],
  },
  form: {
    name: "Name *",
    email: "Email *",
    phone: "Phone / WhatsApp",
    company: "Company or business",
    service: "What do you need?",
    servicePlaceholder: "Choose an option",
    budget: "Estimated budget",
    budgetPlaceholder: "Choose a range",
    message: "Tell us about your project *",
    honeypot: "Website",
    consent: "I agree that CB Dev Studio may contact me by email, phone or WhatsApp about this request. *",
    submit: "Send message →",
    sending: "Sending…",
    sendFailed: "We couldn't send your message. Please try again.",
    offline: "No connection. Check your internet and try again.",
    successEyebrow: "MESSAGE RECEIVED",
    successTitle: "Thank you, we have your request.",
    successText: "A team member will review your project and contact you soon by email, phone or WhatsApp.",
    sendAnother: "Send another message",
    serviceLabels: {
      "Sitio Web": "Website",
      "Aplicación Web": "Web application",
      "Software Personalizado/Automatización": "Custom software / automation",
      Otro: "Other",
    },
    budgetLabels: {
      lt_10k: "Under $10,000 MXN (Mexican pesos)",
      "10k_30k": "$10,000 – $30,000 MXN",
      "30k_80k": "$30,000 – $80,000 MXN",
      gt_80k: "Over $80,000 MXN",
      unknown: "Not sure yet",
    },
  },
  notFound: {
    title: "We couldn't find this page.",
    text: "The link may be mistyped, or the page may no longer exist.",
    home: "Go to the homepage",
  },
};

const pt: Dictionary = {
  meta: {
    title: "CB Dev Studio (CBDEVS) — Design e desenvolvimento web, apps e soluções para empresas",
    description:
      "Criamos e desenvolvemos sites, apps, sistemas sob medida e automações para empresas que querem crescer online.",
    contactTitle: "Contato",
    contactDescription:
      "Conte-nos sobre seu projeto de site, sistema ou automação e a CB Dev Studio entrará em contato para entender os detalhes.",
  },
  nav: {
    label: "Principal",
    homeLabel: "início",
    services: "Serviços",
    process: "Processo",
    contact: "Contato",
    language: "Idioma",
  },
  home: {
    eyebrow: "WEB • APPS • SOLUÇÕES",
    titleStart: "Sua empresa merece uma presença digital que",
    titleHighlight: "trabalhe por você.",
    intro:
      "criamos e desenvolvemos sites e apps modernos, rápidos e sob medida, além de sistemas e automações para empresas que querem crescer online.",
    introPrefix: "Na",
    ctaPrimary: "Quero meu site",
    ctaSecondary: "Ver serviços",
    servicesTitle: "O que fazemos",
    processTitle: "Um processo claro",
    steps: [
      { title: "Entendemos", text: "Conhecemos sua empresa, seus objetivos e o que você precisa alcançar online." },
      { title: "Construímos", text: "Projetamos e desenvolvemos uma solução focada em resultados." },
      { title: "Lançamos", text: "Testamos, otimizamos e deixamos tudo pronto para que seus clientes encontrem você." },
    ],
    contactEyebrow: "03 • VAMOS COMEÇAR",
    contactTitle: "Tem uma ideia?",
    contactText: "Conte-nos do que você precisa e entraremos em contato.",
    contactCta: "Falar com a",
    footerTagline: "Design e desenvolvimento web",
  },
  services: [
    {
      title: "Sites",
      description:
        "Sites profissionais, rápidos e adaptados ao celular, pensados para que seus visitantes encontrem você e virem clientes.",
    },
    {
      title: "Sistemas personalizados",
      description: "Ferramentas internas, painéis e plataformas feitos sob medida para o jeito que sua empresa trabalha.",
    },
    {
      title: "Automação",
      description: "Conectamos formulários, pagamentos, dados e processos para você gastar menos tempo com tarefas manuais.",
    },
    {
      title: "Manutenção",
      description: "Melhorias, segurança, desempenho e suporte contínuo depois do lançamento do seu site.",
    },
  ],
  contactPage: {
    back: "← CB Dev Studio",
    eyebrow: "VAMOS CONVERSAR",
    title: "Conte-nos sobre seu projeto.",
    intro: "Deixe seus dados e uma breve descrição. Entraremos em contato para conhecer os detalhes.",
    steps: [
      "Analisamos sua mensagem.",
      "Entramos em contato pelo meio que você indicar.",
      "Agendamos uma chamada e enviamos uma proposta.",
    ],
  },
  form: {
    name: "Nome *",
    email: "E-mail *",
    phone: "Telefone / WhatsApp",
    company: "Empresa ou negócio",
    service: "Do que você precisa?",
    servicePlaceholder: "Selecione uma opção",
    budget: "Orçamento estimado",
    budgetPlaceholder: "Selecione uma faixa",
    message: "Conte-nos sobre seu projeto *",
    honeypot: "Site",
    consent: "Aceito que a CB Dev Studio entre em contato comigo por e-mail, telefone ou WhatsApp sobre esta solicitação. *",
    submit: "Enviar mensagem →",
    sending: "Enviando…",
    sendFailed: "Não foi possível enviar a mensagem. Tente novamente.",
    offline: "Sem conexão. Verifique sua internet e tente novamente.",
    successEyebrow: "MENSAGEM RECEBIDA",
    successTitle: "Obrigado, recebemos sua solicitação.",
    successText: "Um membro da equipe analisará seu projeto e entrará em contato em breve por e-mail, telefone ou WhatsApp.",
    sendAnother: "Enviar outra mensagem",
    serviceLabels: {
      "Sitio Web": "Site",
      "Aplicación Web": "Aplicação web",
      "Software Personalizado/Automatización": "Software personalizado / automação",
      Otro: "Outro",
    },
    budgetLabels: {
      lt_10k: "Menos de $10.000 MXN (pesos mexicanos)",
      "10k_30k": "$10.000 – $30.000 MXN",
      "30k_80k": "$30.000 – $80.000 MXN",
      gt_80k: "Mais de $80.000 MXN",
      unknown: "Ainda não sei",
    },
  },
  notFound: {
    title: "Não encontramos esta página.",
    text: "O link pode estar digitado errado ou a página pode não existir mais.",
    home: "Ir para o início",
  },
};

const fr: Dictionary = {
  meta: {
    title: "CB Dev Studio (CBDEVS) — Conception et développement web, applications et solutions pour entreprises",
    description:
      "Nous concevons et développons des sites web, des applications, des systèmes sur mesure et des automatisations pour les entreprises qui veulent se développer en ligne.",
    contactTitle: "Contact",
    contactDescription:
      "Parlez-nous de votre projet de site, de système ou d'automatisation et CB Dev Studio vous contactera pour en connaître les détails.",
  },
  nav: {
    label: "Principale",
    homeLabel: "accueil",
    services: "Services",
    process: "Méthode",
    contact: "Contact",
    language: "Langue",
  },
  home: {
    eyebrow: "WEB • APPS • SOLUTIONS",
    titleStart: "Votre entreprise mérite une présence en ligne qui",
    titleHighlight: "travaille pour vous.",
    intro:
      "nous concevons et développons des sites web et des applications modernes, rapides et sur mesure, ainsi que des systèmes et des automatisations pour les entreprises qui veulent se développer en ligne.",
    introPrefix: "Chez",
    ctaPrimary: "Je veux mon site",
    ctaSecondary: "Voir les services",
    servicesTitle: "Ce que nous faisons",
    processTitle: "Une méthode claire",
    steps: [
      { title: "Comprendre", text: "Nous découvrons votre entreprise, vos objectifs et ce que vous devez accomplir en ligne." },
      { title: "Construire", text: "Nous concevons et développons une solution axée sur les résultats." },
      { title: "Lancer", text: "Nous testons, optimisons et préparons tout pour que vos clients vous trouvent." },
    ],
    contactEyebrow: "03 • COMMENÇONS",
    contactTitle: "Vous avez une idée ?",
    contactText: "Dites-nous ce dont vous avez besoin et nous vous contacterons.",
    contactCta: "Contacter",
    footerTagline: "Conception et développement web",
  },
  services: [
    {
      title: "Sites web",
      description:
        "Des sites professionnels, rapides et adaptés au mobile, pensés pour que vos visiteurs vous trouvent et deviennent clients.",
    },
    {
      title: "Systèmes sur mesure",
      description: "Outils internes, tableaux de bord et plateformes adaptés à la façon dont votre entreprise travaille.",
    },
    {
      title: "Automatisation",
      description: "Nous connectons formulaires, paiements, données et processus pour réduire vos tâches manuelles.",
    },
    {
      title: "Maintenance",
      description: "Améliorations, sécurité, performances et accompagnement continu après la mise en ligne de votre site.",
    },
  ],
  contactPage: {
    back: "← CB Dev Studio",
    eyebrow: "PARLONS-EN",
    title: "Parlez-nous de votre projet.",
    intro: "Laissez-nous vos coordonnées et une courte description. Nous vous contacterons pour en savoir plus.",
    steps: [
      "Nous lisons votre message.",
      "Nous vous contactons par le moyen que vous indiquez.",
      "Nous planifions un appel et vous envoyons une proposition.",
    ],
  },
  form: {
    name: "Nom *",
    email: "E-mail *",
    phone: "Téléphone / WhatsApp",
    company: "Entreprise ou activité",
    service: "De quoi avez-vous besoin ?",
    servicePlaceholder: "Choisissez une option",
    budget: "Budget estimé",
    budgetPlaceholder: "Choisissez une fourchette",
    message: "Parlez-nous de votre projet *",
    honeypot: "Site web",
    consent: "J'accepte que CB Dev Studio me contacte par e-mail, téléphone ou WhatsApp au sujet de cette demande. *",
    submit: "Envoyer le message →",
    sending: "Envoi…",
    sendFailed: "Le message n'a pas pu être envoyé. Veuillez réessayer.",
    offline: "Pas de connexion. Vérifiez votre connexion internet et réessayez.",
    successEyebrow: "MESSAGE REÇU",
    successTitle: "Merci, nous avons bien reçu votre demande.",
    successText: "Un membre de l'équipe examinera votre projet et vous contactera bientôt par e-mail, téléphone ou WhatsApp.",
    sendAnother: "Envoyer un autre message",
    serviceLabels: {
      "Sitio Web": "Site web",
      "Aplicación Web": "Application web",
      "Software Personalizado/Automatización": "Logiciel sur mesure / automatisation",
      Otro: "Autre",
    },
    budgetLabels: {
      lt_10k: "Moins de 10 000 $ MXN (pesos mexicains)",
      "10k_30k": "10 000 – 30 000 $ MXN",
      "30k_80k": "30 000 – 80 000 $ MXN",
      gt_80k: "Plus de 80 000 $ MXN",
      unknown: "Je ne sais pas encore",
    },
  },
  notFound: {
    title: "Nous ne trouvons pas cette page.",
    text: "Le lien est peut-être mal saisi, ou la page n'existe plus.",
    home: "Retour à l'accueil",
  },
};

export const DICTIONARIES: Record<Locale, Dictionary> = { es, en, pt, fr };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}
