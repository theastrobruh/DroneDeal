export type LanguageCode = 'es' | 'en' | 'de' | 'fr' | 'pt' | 'it';

export interface LanguageMeta {
  code: LanguageCode;
  shortLabel: string;
  nativeName: string;
  dateLocale: string;
}

export const LANGUAGES: LanguageMeta[] = [
  { code: 'es', shortLabel: 'ES', nativeName: 'Español', dateLocale: 'es-ES' },
  { code: 'en', shortLabel: 'EN', nativeName: 'English', dateLocale: 'en-US' },
  { code: 'de', shortLabel: 'DE', nativeName: 'Deutsch', dateLocale: 'de-DE' },
  { code: 'fr', shortLabel: 'FR', nativeName: 'Français', dateLocale: 'fr-FR' },
  { code: 'pt', shortLabel: 'PT', nativeName: 'Português', dateLocale: 'pt-PT' },
  { code: 'it', shortLabel: 'IT', nativeName: 'Italiano', dateLocale: 'it-IT' },
];

export interface Translations {
  loading: string;
  nav: {
    calculator: string;
    tariffs: string;
    history: string;
    newQuote: string;
    newShort: string;
    quickGuide: string;
    mobileBuild: string;
    mobileTicket: string;
    mobileRates: string;
    mobileArchive: string;
    currencyLabel: string;
    languageLabel: string;
    settingsLabel: string;
  };
  tutorial: {
    stepOf: (current: number, total: number) => string;
    skip: string;
    back: string;
    next: string;
    finish: string;
    localNoticeTitle: string;
    localNoticeDesc: string;
    slides: {
      title: string;
      desc: string;
    }[];
  };
  hero: {
    title: string;
    subtitle: string;
    backToEdit: string;
    footerLeft: string;
    footerRight: string;
  };
  presets: {
    inmobiliaria: { title: string; subtitle: string; defaultTitle: string };
    negocio: { title: string; subtitle: string; defaultTitle: string };
    evento: { title: string; subtitle: string; defaultTitle: string };
    inspeccion: { title: string; subtitle: string; defaultTitle: string };
  };
  builder: {
    secMission: string;
    secDelivery: string;
    secRisk: string;
    secClient: string;
    jumpMission: string;
    jumpBatteries: string;
    jumpDelivery: string;
    jumpRisk: string;
    jumpClient: string;
    missionHeading: string;
    missionSub: string;
    batteriesHeading: string;
    perBattery: string;
    minEach: string;
    batSingular: string;
    batPlural: string;
    flightLabel: string;
    subtotalLabel: string;
    extraHoursLabel: string;
    deliveryHeading: string;
    deliverySub: string;
    rawTitle: string;
    rawDesc: string;
    reelTitle: string;
    reelDesc: string;
    proTitle: string;
    proDesc: string;
    photosLabel: string;
    panoTitle: string;
    panoSub: string;
    deliveryTime: string;
    revisionsIncluded: string;
    roundSingular: string;
    roundPlural: string;
    riskHeading: string;
    riskSub: string;
    roundTripKm: string;
    tollsLabel: string;
    zoneRiskLabel: string;
    riskOpen: string;
    riskOpenDesc: string;
    riskUrban: string;
    riskUrbanDesc: string;
    riskComplex: string;
    riskComplexDesc: string;
    permitTitle: string;
    permitSub: string;
    spotterTitle: string;
    spotterSub: string;
    goldenTitle: string;
    goldenSub: string;
    clientHeading: string;
    toggleExtra: string;
    hideExtra: string;
    clientName: string;
    clientPlaceholder: string;
    projectTitle: string;
    projectPlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    clientPhone: string;
    clientPhonePlaceholder: string;
    discountLabel: string;
    taxLabel: string;
    depositLabel: string;
    weatherTitle: string;
    weatherSub: string;
    weatherActive: string;
    notesLabel: string;
    notesPlaceholder: string;
  };
  preview: {
    tabSummary: string;
    tabCosts: string;
    tabWhatsapp: string;
    save: string;
    saved: string;
    totalLabel: string;
    defaultProjectTitle: string;
    clientTbd: string;
    forClient: string;
    flightShort: string;
    deliveryShort: string;
    validityShort: string;
    subtotalService: string;
    discount: string;
    tax: string;
    deposit: string;
    balance: string;
    marginHealth: string;
    netLabel: string;
    costsExplain: (hours: number) => string;
    freeProfit: string;
    netMargin: string;
    hourlyRate: string;
    costBatteries: string;
    costCycles: string;
    costRiskFund: string;
    costFuel: string;
    costStorage: string;
    minCost: string;
    waReady: string;
    waChars: string;
    copyWa: string;
    copied: string;
    downloadPdf: string;
    openWa: string;
  };
  tariffs: {
    title: string;
    subtitle: string;
    reset: string;
    backToCalc: string;
    identityHeading: string;
    currencyDefault: string;
    languageDefault: string;
    brandLabel: string;
    pilotLabel: string;
    droneLabel: string;
    phoneLabel: string;
    ratesHeading: string;
    fields: Record<string, string>;
  };
  history: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    emptyTitle: string;
    emptySub: string;
    createFirst: string;
    noMatches: string;
    colFolio: string;
    colClient: string;
    colScope: string;
    colDate: string;
    colTotal: string;
    colActions: string;
    unnamedClient: string;
    defaultWork: string;
    load: string;
    copiedShort: string;
  };
  pricing: {
    flightOp: (count: number, unit: string) => string;
    flightOpDetail: (min: number) => string;
    siteHours: (h: number) => string;
    siteHoursDetail: string;
    rawLabel: string;
    rawDetail: string;
    basicLabel: string;
    basicDetail: (rev: number, unit: string) => string;
    proLabel: string;
    proDetail: (rev: number, unit: string) => string;
    photosLabel: (n: number) => string;
    photosDetail: string;
    panoLabel: string;
    panoDetail: string;
    travelLabel: (km: number) => string;
    travelDetail: string;
    tollsLabel: string;
    tollsDetail: string;
    riskMedLabel: string;
    riskMedDetail: string;
    riskHighLabel: string;
    riskHighDetail: string;
    permitLabel: string;
    permitDetail: string;
    spotterLabel: string;
    spotterDetail: string;
    goldenLabel: string;
    goldenDetail: string;
    waGreeting: (name: string) => string;
    waNoNameGreeting: string;
    waFolio: string;
    waLocation: string;
    waIncludes: string;
    waAerialOp: (count: number, unit: string, min: number) => string;
    waRawDelivery: string;
    waBasicDelivery: (rev: number, unit: string) => string;
    waProDelivery: (rev: number, unit: string) => string;
    waPhotos: (n: number) => string;
    waPano: string;
    waTravel: (km: number) => string;
    waSafety: string;
    waBreakdown: string;
    waDiscount: (pct: number) => string;
    waTax: (pct: number) => string;
    waTotal: string;
    waDeliveryTime: (days: number, unit: string) => string;
    waPaymentSplit: (dep: number, depAmt: string, rem: number, remAmt: string) => string;
    waPaymentFull: string;
    waWeatherNote: string;
    waNotes: string;
    waValidity: (days: number) => string;
    daySingular: string;
    dayPlural: string;
    pdfEstimate: string;
    pdfDate: string;
    pdfClient: string;
    pdfTbd: string;
    pdfLocation: string;
    pdfScope: (bats: number, unit: string, min: number, days: number, dayUnit: string, val: number) => string;
    pdfColConcept: string;
    pdfColAmount: string;
    pdfSubtotal: string;
    pdfTotal: string;
    pdfTermsTitle: string;
    pdfWeatherClause: string;
    pdfNotesPrefix: string;
    pdfFooter: (pilot: string, days: number) => string;
  };
}

const ES: Translations = {
  loading: 'Cargando estudio de presupuestos aéreos...',
  nav: {
    calculator: 'Cotizador',
    tariffs: 'Mis Tarifas',
    history: 'Historial',
    newQuote: 'Nuevo Presupuesto',
    newShort: 'Nuevo',
    quickGuide: 'Guía rápida',
    mobileBuild: 'Armar',
    mobileTicket: 'Ticket',
    mobileRates: 'Tarifas',
    mobileArchive: 'Archivo',
    currencyLabel: 'Moneda:',
    languageLabel: 'Idioma',
    settingsLabel: 'Configuración',
  },
  tutorial: {
    stepOf: (c, t) => `Paso 0${c} de 0${t}`,
    skip: 'Saltar guía',
    back: 'Anterior',
    next: 'Siguiente',
    finish: 'Empezar a cotizar',
    localNoticeTitle: '100% local en tu navegador',
    localNoticeDesc:
      'Nada se sube ni se guarda en la nube. Tus tarifas, clientes y presupuestos viven únicamente en este dispositivo.',
    slides: [
      {
        title: 'Toca baterías y ajusta tu vuelo',
        desc: 'Selecciona las baterías a consumir, horas de espera en sitio y distancia de traslado. El total se recalcula en vivo.',
      },
      {
        title: 'RAW, edición y riesgos ocultos',
        desc: 'Elige entrega en crudo o video editado, suma fotos aéreas y activa recargos de zona urbana, permisos o spotter.',
      },
      {
        title: 'Cuida tu margen y envía al cliente',
        desc: 'Revisa tus costos operativos reales en "Costos" y comparte el presupuesto listo por WhatsApp o PDF en un toque.',
      },
    ],
  },
  hero: {
    title: 'Arma tu presupuesto de vuelo',
    subtitle: 'Toca las baterías, desliza distancias y activa riesgos ocultos. Resumen listo para WhatsApp y PDF.',
    backToEdit: 'Volver a editar vuelo',
    footerLeft: 'DroneDeal · Calculadora de presupuestos para pilotos de dron',
    footerRight: 'Tarifas e historial guardados localmente en tu navegador.',
  },
  presets: {
    inmobiliaria: {
      title: 'Terreno o Propiedad',
      subtitle: 'Lotes, casas, desarrollos inmobiliarios',
      defaultTitle: 'Cobertura aérea de terreno y entorno',
    },
    negocio: {
      title: 'Local o Negocio',
      subtitle: 'Restaurante, hotel, fachada, reel comercial',
      defaultTitle: 'Video promocional aéreo para negocio local',
    },
    evento: {
      title: 'Evento o Activación',
      subtitle: 'Bodas, deportivos, inauguraciones',
      defaultTitle: 'Cobertura aérea de evento',
    },
    inspeccion: {
      title: 'Obra o Inspección',
      subtitle: 'Avance de construcción, techumbres, naves',
      defaultTitle: 'Levantamiento visual y seguimiento de obra',
    },
  },
  builder: {
    secMission: '01. Elige la misión base',
    secDelivery: '03. Entrega: ¿RAW o video editado?',
    secRisk: '04. Traslado, riesgo y extras',
    secClient: '05. Cliente y cierre',
    jumpMission: 'Misión',
    jumpBatteries: 'Baterías',
    jumpDelivery: 'Entrega',
    jumpRisk: 'Riesgo',
    jumpClient: 'Cliente',
    missionHeading: '01. Elige la misión base',
    missionSub: 'Toca una plantilla para prellenar todo en 1 segundo.',
    batteriesHeading: '02. Baterías y tiempo',
    perBattery: 'por batería',
    minEach: 'min c/u',
    batSingular: 'bat',
    batPlural: 'bats',
    flightLabel: 'Vuelo',
    subtotalLabel: 'Subtotal',
    extraHoursLabel: 'Tiempo extra en sitio / espera',
    deliveryHeading: '03. Entrega: ¿RAW o video editado?',
    deliverySub: 'Selecciona el nivel de entrega y fotos aéreas adicionales.',
    rawTitle: 'Crudo (RAW)',
    rawDesc: 'Clips originales sin edición enviados por nube.',
    reelTitle: 'Edición Reel',
    reelDesc: 'Video 30–60s con música, cortes y color básico.',
    proTitle: 'Edición Pro',
    proDesc: 'Color avanzado, rótulos y vertical + horizontal.',
    photosLabel: 'Fotos aéreas retocadas',
    panoTitle: 'Foto panorámica 360° aérea',
    panoSub: 'Ideal para terrenos grandes y vistas de entorno',
    deliveryTime: 'Plazo de entrega',
    revisionsIncluded: 'Cambios incluidos',
    roundSingular: 'ronda',
    roundPlural: 'rondas',
    riskHeading: '04. Traslado, riesgo y extras',
    riskSub: 'Cubre combustible, peajes y el riesgo real de la zona.',
    roundTripKm: 'Distancia ida y vuelta',
    tollsLabel: 'Peajes / parking',
    zoneRiskLabel: 'Riesgo de la zona',
    riskOpen: 'Abierta',
    riskOpenDesc: 'Terreno despejado, línea de vista limpia, sin cables ni obstáculos.',
    riskUrban: 'Urbana',
    riskUrbanDesc: 'Calle, edificios, postes o árboles cercanos que exigen mayor control.',
    riskComplex: 'Compleja',
    riskComplexDesc: 'Estructuras altas, viento fuerte, interferencia RF o vuelo cercano.',
    permitTitle: 'Permisos / espacio aéreo',
    permitSub: 'Gestión con administración o autoridad',
    spotterTitle: 'Observador en tierra (Spotter)',
    spotterSub: 'Asistente de seguridad en zona concurrida',
    goldenTitle: 'Amanecer / Hora dorada / Nocturno',
    goldenSub: 'Horario especial o iluminación auxiliar',
    clientHeading: '05. Cliente y cierre',
    toggleExtra: 'Descuento, IVA y notas',
    hideExtra: 'Ocultar ajustes',
    clientName: 'Cliente o empresa',
    clientPlaceholder: 'Ej. Inmobiliaria del Valle',
    projectTitle: 'Título del proyecto',
    projectPlaceholder: 'Ej. Tomas aéreas de terreno',
    locationLabel: 'Ubicación / Zona',
    locationPlaceholder: 'Ej. Zona Norte / Km 14',
    clientPhone: 'WhatsApp del cliente (opcional)',
    clientPhonePlaceholder: 'Ej. +1 305 555 0199',
    discountLabel: 'Descuento rápido',
    taxLabel: 'IVA / Impuesto',
    depositLabel: 'Anticipo',
    weatherTitle: 'Cláusula de clima (lluvia / viento >35 km/h)',
    weatherSub: 'Reagendar sin costo si no es seguro volar',
    weatherActive: 'Activa',
    notesLabel: 'Notas adicionales para el cliente',
    notesPlaceholder: 'Ej. Entrega vía enlace seguro de Google Drive.',
  },
  preview: {
    tabSummary: 'Resumen',
    tabCosts: 'Costos',
    tabWhatsapp: 'WhatsApp',
    save: 'Guardar',
    saved: 'Guardado',
    totalLabel: 'Total',
    defaultProjectTitle: 'Presupuesto de Producción Aérea',
    clientTbd: 'Cliente por definir',
    forClient: 'Para',
    flightShort: 'vuelo',
    deliveryShort: 'Entrega',
    validityShort: 'Vigencia',
    subtotalService: 'Subtotal servicio',
    discount: 'Descuento',
    tax: 'Impuestos',
    deposit: 'Anticipo',
    balance: 'Saldo',
    marginHealth: 'Salud de tu ganancia',
    netLabel: 'neto',
    costsExplain: (h) =>
      `Lo que realmente ganas tras descontar ciclos de batería, desgaste de dron, combustible y horas de edición (${h} h totales).`,
    freeProfit: 'Ganancia libre',
    netMargin: 'Margen neto',
    hourlyRate: 'Pago / hora',
    costBatteries: 'Desgaste de baterías',
    costCycles: 'ciclos',
    costRiskFund: 'Fondo de riesgo, hélices y equipo (12%)',
    costFuel: 'Combustible, desgaste auto y peajes',
    costStorage: 'Discos SSD, nube y licencias',
    minCost: 'Costo mínimo (no bajar de aquí)',
    waReady: 'Mensaje listo para enviar al cliente',
    waChars: 'chars',
    copyWa: 'Copiar WhatsApp',
    copied: '¡Copiado!',
    downloadPdf: 'Descargar PDF',
    openWa: 'Abrir directamente en WhatsApp',
  },
  tariffs: {
    title: 'Mis tarifas y perfil de piloto',
    subtitle: 'Ajusta tus precios base según tu equipo y ciudad. Se guardan automáticamente.',
    reset: 'Restaurar base',
    backToCalc: 'Volver al cotizador',
    identityHeading: 'Identidad, idioma y moneda',
    currencyDefault: 'Moneda de trabajo (ajusta valores sugeridos al cambiar)',
    languageDefault: 'Idioma de la aplicación y presupuestos',
    brandLabel: 'Nombre comercial o estudio',
    pilotLabel: 'Nombre del piloto',
    droneLabel: 'Dron / equipo principal (aparece en PDF)',
    phoneLabel: 'Teléfono / WhatsApp de contacto',
    ratesHeading: 'Tabulador de operación, edición y logística',
    fields: {
      ratePerBattery: 'Tarifa por batería volada',
      ratePerSiteHour: 'Hora adicional en sitio',
      batteryWearCost: 'Desgaste interno / batería',
      rawHandlingFee: 'Entrega en crudo (RAW)',
      basicEditFee: 'Edición básica / Reel',
      proEditFee: 'Edición comercial Pro',
      photoUnitFee: 'Foto aérea retocada (c/u)',
      panorama360Fee: 'Panorámica 360° aérea',
      ratePerKm: 'Traslado cobrado por km',
      vehicleWearPerKm: 'Costo real auto por km',
      airspacePermitFee: 'Gestión de permisos',
      spotterFee: 'Observador (Spotter)',
      goldenHourFee: 'Horario amanecer / nocturno',
    },
  },
  history: {
    title: 'Historial de presupuestos',
    subtitle: 'Reutiliza cotizaciones anteriores cuando un cliente vuelva a pedirte vuelo.',
    searchPlaceholder: 'Buscar cliente, folio o proyecto...',
    emptyTitle: 'Aún no has guardado presupuestos',
    emptySub: 'Arma una cotización y presiona "Guardar" en la vista previa para conservar un registro y reutilizarlo después.',
    createFirst: 'Crear primer presupuesto',
    noMatches: 'No se encontraron presupuestos que coincidan con',
    colFolio: 'Folio',
    colClient: 'Cliente y proyecto',
    colScope: 'Alcance',
    colDate: 'Fecha',
    colTotal: 'Total',
    colActions: 'Acciones',
    unnamedClient: 'Cliente sin nombre',
    defaultWork: 'Trabajo con dron',
    load: 'Cargar',
    copiedShort: 'Copiado',
  },
  pricing: {
    flightOp: (c, u) => `Operación de vuelo (${c} ${u})`,
    flightOpDetail: (m) => `~${m} min efectivos de vuelo, armado de equipo y verificación de seguridad`,
    siteHours: (h) => `Tiempo adicional en sitio (${h} h)`,
    siteHoursDetail: 'Scouting previo, espera en locación y coordinación con cliente',
    rawLabel: 'Entrega de material en crudo (RAW / D-Log)',
    rawDetail: 'Descarga segura, respaldo en la nube y selección limpia de clips sin edición',
    basicLabel: 'Edición básica de video (Reel 30–60s)',
    basicDetail: (r, u) => `Selección de tomas, cortes al ritmo, color básico y música libre · ${r} ${u}`,
    proLabel: 'Edición comercial profesional (Horizontal + Vertical)',
    proDetail: (r, u) => `Etalonaje avanzado, diseño sonoro, títulos/ubicación · ${r} ${u}`,
    photosLabel: (n) => `Fotografía aérea retocada (${n} fotos)`,
    photosDetail: 'Revelado digital en alta resolución listo para web e impresión',
    panoLabel: 'Fotografía panorámica 360° aérea',
    panoDetail: 'Captura esférica y cosido interactivo de entorno completo',
    travelLabel: (km) => `Desplazamiento (${km} km ida y vuelta)`,
    travelDetail: 'Combustible, desgaste vehicular y tiempo de traslado del equipo',
    tollsLabel: 'Peajes y estacionamiento',
    tollsDetail: 'Gastos directos de acceso a la locación',
    riskMedLabel: 'Complejidad urbana / riesgo moderado (+15%)',
    riskMedDetail: 'Obstáculos urbanos, cableado, control de entorno y margen de seguridad',
    riskHighLabel: 'Zona compleja / alto riesgo operativo (+35%)',
    riskHighDetail: 'Estructuras altas, interferencias, viento o vuelo de precisión cercano',
    permitLabel: 'Gestión de permisos y autorización de vuelo',
    permitDetail: 'Coordinación previa con administración de sitio o control de espacio aéreo',
    spotterLabel: 'Asistente / observador visual en tierra (Spotter)',
    spotterDetail: 'Personal dedicado a vigilancia de perímetro, tráfico y seguridad aérea',
    goldenLabel: 'Ventana de horario especial (Amanecer / Hora dorada / Nocturno)',
    goldenDetail: 'Bloqueo de agenda en horario crítico y equipo de iluminación auxiliar',
    waGreeting: (n) => `Hola ${n}, te comparto el presupuesto para el trabajo con dron:`,
    waNoNameGreeting: 'Hola, te comparto el presupuesto para el trabajo con dron:',
    waFolio: 'Folio',
    waLocation: 'Ubicación',
    waIncludes: 'Incluye',
    waAerialOp: (c, u, m) => `Operación aérea (${c} ${u} / ~${m} min de vuelo efectivo)`,
    waRawDelivery: 'Entrega de material en crudo (RAW / sin edición)',
    waBasicDelivery: (r, u) => `Video editado listo para compartir (${r} ${u})`,
    waProDelivery: (r, u) => `Edición comercial profesional horizontal + vertical (${r} ${u})`,
    waPhotos: (n) => `${n} fotografías aéreas retocadas en alta resolución`,
    waPano: '1 fotografía panorámica 360° aérea',
    waTravel: (km) => `Traslado al sitio incluido (${km} km ida y vuelta)`,
    waSafety: 'Protocolo de seguridad y logística de zona',
    waBreakdown: 'Desglose',
    waDiscount: (p) => `Descuento aplicado (${p}%)`,
    waTax: (p) => `Impuestos (${p}%)`,
    waTotal: 'Total del servicio',
    waDeliveryTime: (d, u) => `Plazo de entrega: ${d} ${u} tras el vuelo.`,
    waPaymentSplit: (dp, da, rp, ra) =>
      `Forma de pago: ${dp}% anticipo (${da}) para apartar fecha y ${rp}% (${ra}) contra entrega.`,
    waPaymentFull: 'Forma de pago: 100% previo al vuelo.',
    waWeatherNote:
      'Nota: En caso de lluvia o viento fuerte (>35 km/h), reagendamos sin costo para cuidar tu seguridad y la calidad de las tomas.',
    waNotes: 'Observaciones',
    waValidity: (d) => `Vigencia de esta cotización: ${d} días.`,
    daySingular: 'día hábil',
    dayPlural: 'días hábiles',
    pdfEstimate: 'PRESUPUESTO',
    pdfDate: 'Fecha',
    pdfClient: 'Cliente',
    pdfTbd: 'Por definir',
    pdfLocation: 'Ubicación',
    pdfScope: (b, u, m, d, du, v) =>
      `Alcance operativo: ${b} ${u} (~${m} min vuelo) · Entrega en ${d} ${du} · Vigencia: ${v} días`,
    pdfColConcept: 'CONCEPTO Y DETALLE DEL SERVICIO',
    pdfColAmount: 'IMPORTE',
    pdfSubtotal: 'Subtotal',
    pdfTotal: 'TOTAL',
    pdfTermsTitle: 'Términos y condiciones del servicio',
    pdfWeatherClause:
      'Seguridad meteorológica: Si hay lluvia, niebla densa o rachas de viento superiores a 35 km/h, la sesión se reprograma sin penalización.',
    pdfNotesPrefix: 'Notas adicionales',
    pdfFooter: (p, d) => `Presupuesto emitido por ${p} · Válido por ${d} días`,
  },
};

const EN: Translations = {
  loading: 'Loading aerial quote studio...',
  nav: {
    calculator: 'Calculator',
    tariffs: 'My Rates',
    history: 'History',
    newQuote: 'New Quote',
    newShort: 'New',
    quickGuide: 'Quick guide',
    mobileBuild: 'Build',
    mobileTicket: 'Quote',
    mobileRates: 'Rates',
    mobileArchive: 'Saved',
    currencyLabel: 'Currency:',
    languageLabel: 'Language',
    settingsLabel: 'Settings',
  },
  tutorial: {
    stepOf: (c, t) => `Step 0${c} of 0${t}`,
    skip: 'Skip guide',
    back: 'Back',
    next: 'Next',
    finish: 'Start quoting',
    localNoticeTitle: '100% local in your browser',
    localNoticeDesc:
      'Nothing is uploaded or stored in the cloud. Your rates, clients, and quotes stay strictly on this device.',
    slides: [
      {
        title: 'Tap batteries & adjust your flight',
        desc: 'Pick battery count, extra on-site time, and round-trip distance. Your total updates live.',
      },
      {
        title: 'RAW, editing & hidden zone risks',
        desc: 'Choose RAW delivery or edited video, add aerial photos, and include urban risk, permits, or spotter fees.',
      },
      {
        title: 'Protect your margin & send',
        desc: 'Check real operating costs in "Costs" and send a clean breakdown via WhatsApp or PDF in one tap.',
      },
    ],
  },
  hero: {
    title: 'Build your drone flight quote',
    subtitle: 'Tap batteries, slide distances, and toggle hidden risks. Ready-to-send summary for WhatsApp & PDF.',
    backToEdit: 'Back to flight setup',
    footerLeft: 'DroneDeal · Drone job quote calculator for pilots',
    footerRight: 'Rates and quote history are saved locally in your browser.',
  },
  presets: {
    inmobiliaria: {
      title: 'Land / Real Estate',
      subtitle: 'Lots, homes, commercial developments',
      defaultTitle: 'Aerial real estate & surroundings coverage',
    },
    negocio: {
      title: 'Local Business',
      subtitle: 'Restaurant, hotel, storefront, promo reel',
      defaultTitle: 'Promotional aerial video for local business',
    },
    evento: {
      title: 'Event / Activation',
      subtitle: 'Weddings, sports, brand launches',
      defaultTitle: 'Aerial event coverage',
    },
    inspeccion: {
      title: 'Site / Inspection',
      subtitle: 'Construction progress, roofs, warehouses',
      defaultTitle: 'Visual survey & construction site tracking',
    },
  },
  builder: {
    secMission: '01. Choose base mission',
    secDelivery: '03. Delivery: RAW or edited video?',
    secRisk: '04. Travel, risk & add-ons',
    secClient: '05. Client & closing terms',
    jumpMission: 'Mission',
    jumpBatteries: 'Batteries',
    jumpDelivery: 'Delivery',
    jumpRisk: 'Risk',
    jumpClient: 'Client',
    missionHeading: '01. Choose base mission',
    missionSub: 'Tap a preset to pre-fill everything in 1 second.',
    batteriesHeading: '02. Batteries & on-site time',
    perBattery: 'per battery',
    minEach: 'min ea',
    batSingular: 'bat',
    batPlural: 'bats',
    flightLabel: 'Flight',
    subtotalLabel: 'Subtotal',
    extraHoursLabel: 'Extra on-site / standby time',
    deliveryHeading: '03. Delivery: RAW or edited video?',
    deliverySub: 'Choose output type and optional aerial photography.',
    rawTitle: 'RAW Footage',
    rawDesc: 'Unedited original clips delivered via cloud link.',
    reelTitle: 'Reel Edit',
    reelDesc: '30–60s video with music, cuts & basic color.',
    proTitle: 'Pro Edit',
    proDesc: 'Advanced grading, titles & 16:9 + 9:16 exports.',
    photosLabel: 'Retouched aerial photos',
    panoTitle: '360° aerial panorama photo',
    panoSub: 'Great for large properties & full-site views',
    deliveryTime: 'Turnaround time',
    revisionsIncluded: 'Revisions included',
    roundSingular: 'round',
    roundPlural: 'rounds',
    riskHeading: '04. Travel, risk & add-ons',
    riskSub: 'Cover fuel, tolls, and real airspace complexity.',
    roundTripKm: 'Round-trip distance',
    tollsLabel: 'Tolls / parking',
    zoneRiskLabel: 'Flight zone risk level',
    riskOpen: 'Open',
    riskOpenDesc: 'Open field, clean line of sight, no power lines or obstacles.',
    riskUrban: 'Urban',
    riskUrbanDesc: 'Street, buildings, power lines, or trees requiring extra care.',
    riskComplex: 'Complex',
    riskComplexDesc: 'Tall structures, high wind, RF interference, or tight flying.',
    permitTitle: 'Permits / airspace clearance',
    permitSub: 'Coordination with property management or authorities',
    spotterTitle: 'Visual observer (Spotter)',
    spotterSub: 'Ground safety assistant in busy areas',
    goldenTitle: 'Sunrise / Golden hour / Night',
    goldenSub: 'Dedicated light window or strobe lighting',
    clientHeading: '05. Client & closing terms',
    toggleExtra: 'Discount, tax & notes',
    hideExtra: 'Hide options',
    clientName: 'Client or company name',
    clientPlaceholder: 'e.g. Skyline Realty',
    projectTitle: 'Project title',
    projectPlaceholder: 'e.g. Aerial lot & building shoot',
    locationLabel: 'Location / Area',
    locationPlaceholder: 'e.g. North District / Mile 14',
    clientPhone: 'Client WhatsApp (optional)',
    clientPhonePlaceholder: 'e.g. +1 305 555 0199',
    discountLabel: 'Quick discount',
    taxLabel: 'Tax / VAT',
    depositLabel: 'Deposit',
    weatherTitle: 'Weather reschedule clause (rain / wind >35 km/h)',
    weatherSub: 'Reschedule free of charge if unsafe to fly',
    weatherActive: 'Active',
    notesLabel: 'Additional notes for client',
    notesPlaceholder: 'e.g. Delivered via secure Google Drive link.',
  },
  preview: {
    tabSummary: 'Summary',
    tabCosts: 'Costs',
    tabWhatsapp: 'WhatsApp',
    save: 'Save',
    saved: 'Saved',
    totalLabel: 'Total',
    defaultProjectTitle: 'Aerial Production Quote',
    clientTbd: 'Client TBD',
    forClient: 'For',
    flightShort: 'flight',
    deliveryShort: 'Delivery',
    validityShort: 'Valid',
    subtotalService: 'Service subtotal',
    discount: 'Discount',
    tax: 'Tax',
    deposit: 'Deposit',
    balance: 'Balance',
    marginHealth: 'Profit margin health',
    netLabel: 'net',
    costsExplain: (h) =>
      `True take-home profit after battery cycles, drone wear, fuel, and editing hours (${h} h total).`,
    freeProfit: 'Net profit',
    netMargin: 'Net margin',
    hourlyRate: 'Rate / hour',
    costBatteries: 'Battery cycle wear',
    costCycles: 'cycles',
    costRiskFund: 'Risk reserve, props & gear wear (12%)',
    costFuel: 'Fuel, vehicle wear & tolls',
    costStorage: 'SSD storage, cloud & software',
    minCost: 'Break-even floor (do not go below)',
    waReady: 'Formatted message ready to send',
    waChars: 'chars',
    copyWa: 'Copy WhatsApp',
    copied: 'Copied!',
    downloadPdf: 'Download PDF',
    openWa: 'Open directly in WhatsApp',
  },
  tariffs: {
    title: 'My rates & pilot profile',
    subtitle: 'Customize base rates for your gear and market. Saved automatically.',
    reset: 'Reset defaults',
    backToCalc: 'Back to calculator',
    identityHeading: 'Identity, language & currency',
    currencyDefault: 'Working currency (updates suggested rates)',
    languageDefault: 'App & quote language',
    brandLabel: 'Studio or brand name',
    pilotLabel: 'Pilot name',
    droneLabel: 'Primary drone / rig (shown on PDF)',
    phoneLabel: 'Contact phone / WhatsApp',
    ratesHeading: 'Operations, editing & travel rates',
    fields: {
      ratePerBattery: 'Rate per battery flown',
      ratePerSiteHour: 'Extra on-site hour',
      batteryWearCost: 'Internal wear / battery',
      rawHandlingFee: 'RAW delivery handling',
      basicEditFee: 'Basic Reel edit',
      proEditFee: 'Pro commercial edit',
      photoUnitFee: 'Retouched aerial photo (ea)',
      panorama360Fee: '360° aerial panorama',
      ratePerKm: 'Client travel rate / km',
      vehicleWearPerKm: 'Actual vehicle cost / km',
      airspacePermitFee: 'Airspace permit handling',
      spotterFee: 'Visual observer (Spotter)',
      goldenHourFee: 'Sunrise / Night window',
    },
  },
  history: {
    title: 'Quote history',
    subtitle: 'Reuse past estimates when a returning client requests another flight.',
    searchPlaceholder: 'Search client, ID or project...',
    emptyTitle: 'No saved quotes yet',
    emptySub: 'Build an estimate and tap "Save" in the preview panel to keep a record for later.',
    createFirst: 'Create first quote',
    noMatches: 'No quotes matched',
    colFolio: 'Quote ID',
    colClient: 'Client & project',
    colScope: 'Scope',
    colDate: 'Date',
    colTotal: 'Total',
    colActions: 'Actions',
    unnamedClient: 'Unnamed client',
    defaultWork: 'Drone shoot',
    load: 'Load',
    copiedShort: 'Copied',
  },
  pricing: {
    flightOp: (c, u) => `Flight operation (${c} ${u})`,
    flightOpDetail: (m) => `~${m} min effective flight time, setup & safety checks`,
    siteHours: (h) => `Extra on-site time (${h} h)`,
    siteHoursDetail: 'Site scouting, standby time & client coordination',
    rawLabel: 'RAW footage delivery (D-Log / unedited)',
    rawDetail: 'Secure offload, cloud backup & clean clip selection without editing',
    basicLabel: 'Basic video edit (30–60s Reel)',
    basicDetail: (r, u) => `Clip selection, music sync, basic color & licensed audio · ${r} ${u}`,
    proLabel: 'Pro commercial edit (Horizontal + Vertical)',
    proDetail: (r, u) => `Advanced grading, sound design & location callouts · ${r} ${u}`,
    photosLabel: (n) => `Retouched aerial photos (${n} photos)`,
    photosDetail: 'High-resolution color-graded stills ready for web & print',
    panoLabel: '360° aerial panorama photo',
    panoDetail: 'Spherical capture and full-environment stitch',
    travelLabel: (km) => `Travel (${km} km round trip)`,
    travelDetail: 'Fuel, vehicle wear & crew transit time',
    tollsLabel: 'Tolls & parking',
    tollsDetail: 'Direct site access expenses',
    riskMedLabel: 'Urban complexity / moderate risk (+15%)',
    riskMedDetail: 'Urban obstacles, power lines, perimeter control & safety margin',
    riskHighLabel: 'Complex zone / high operational risk (+35%)',
    riskHighDetail: 'Tall structures, RF interference, wind or precision close flying',
    permitLabel: 'Airspace clearance & flight permits',
    permitDetail: 'Prior coordination with venue management or airspace control',
    spotterLabel: 'Ground visual observer (Spotter)',
    spotterDetail: 'Dedicated safety assistant for traffic and perimeter watch',
    goldenLabel: 'Special light window (Sunrise / Golden hour / Night)',
    goldenDetail: 'Priority schedule block and auxiliary strobe lighting',
    waGreeting: (n) => `Hi ${n}, here is the quote for the drone shoot:`,
    waNoNameGreeting: 'Hi, here is the quote for the drone shoot:',
    waFolio: 'Ref',
    waLocation: 'Location',
    waIncludes: 'Included',
    waAerialOp: (c, u, m) => `Aerial operation (${c} ${u} / ~${m} min effective flight)`,
    waRawDelivery: 'RAW footage delivery (unedited original clips)',
    waBasicDelivery: (r, u) => `Edited video ready to share (${r} ${u})`,
    waProDelivery: (r, u) => `Pro commercial edit horizontal + vertical (${r} ${u})`,
    waPhotos: (n) => `${n} high-resolution retouched aerial photos`,
    waPano: '1 aerial 360° panorama photo',
    waTravel: (km) => `Round-trip travel included (${km} km)`,
    waSafety: 'Safety protocol & zone logistics',
    waBreakdown: 'Breakdown',
    waDiscount: (p) => `Discount applied (${p}%)`,
    waTax: (p) => `Tax (${p}%)`,
    waTotal: 'Total estimate',
    waDeliveryTime: (d, u) => `Turnaround: ${d} ${u} after the flight.`,
    waPaymentSplit: (dp, da, rp, ra) =>
      `Payment terms: ${dp}% deposit (${da}) to lock the date and ${rp}% (${ra}) upon delivery.`,
    waPaymentFull: 'Payment terms: 100% prior to flight.',
    waWeatherNote:
      'Note: In case of rain or strong wind (>35 km/h), we reschedule at no extra cost for safety and shot quality.',
    waNotes: 'Notes',
    waValidity: (d) => `Quote valid for ${d} days.`,
    daySingular: 'business day',
    dayPlural: 'business days',
    pdfEstimate: 'ESTIMATE',
    pdfDate: 'Date',
    pdfClient: 'Client',
    pdfTbd: 'TBD',
    pdfLocation: 'Location',
    pdfScope: (b, u, m, d, du, v) =>
      `Flight scope: ${b} ${u} (~${m} min flight) · Delivery in ${d} ${du} · Valid: ${v} days`,
    pdfColConcept: 'SERVICE ITEM & DESCRIPTION',
    pdfColAmount: 'AMOUNT',
    pdfSubtotal: 'Subtotal',
    pdfTotal: 'TOTAL',
    pdfTermsTitle: 'Terms & service conditions',
    pdfWeatherClause:
      'Weather safety: In case of rain, dense fog, or wind gusts above 35 km/h, the session will be rescheduled at no penalty.',
    pdfNotesPrefix: 'Additional notes',
    pdfFooter: (p, d) => `Estimate issued by ${p} · Valid for ${d} days`,
  },
};

const DE: Translations = {
  loading: 'Drohnen-Kalkulator wird geladen...',
  nav: {
    calculator: 'Kalkulator',
    tariffs: 'Meine Tarife',
    history: 'Verlauf',
    newQuote: 'Neues Angebot',
    newShort: 'Neu',
    quickGuide: 'Kurzanleitung',
    mobileBuild: 'Planen',
    mobileTicket: 'Angebot',
    mobileRates: 'Tarife',
    mobileArchive: 'Archiv',
    currencyLabel: 'Währung:',
    languageLabel: 'Sprache',
    settingsLabel: 'Einstellungen',
  },
  tutorial: {
    stepOf: (c, t) => `Schritt 0${c} von 0${t}`,
    skip: 'Überspringen',
    back: 'Zurück',
    next: 'Weiter',
    finish: 'Jetzt kalkulieren',
    localNoticeTitle: '100% lokal im Browser',
    localNoticeDesc:
      'Nichts wird in die Cloud hochgeladen. Deine Tarife, Kunden und Angebote bleiben ausschließlich auf diesem Gerät.',
    slides: [
      {
        title: 'Akkus antippen & Flug planen',
        desc: 'Wähle Akku-Anzahl, Wartezeit vor Ort und Anfahrtsstrecke. Der Gesamtpreis aktualisiert sich live.',
      },
      {
        title: 'RAW, Schnitt & Zonenrisiko',
        desc: 'Wähle Rohmaterial oder fertigen Schnitt, ergänze Luftbilder und berücksichtige Genehmigungen oder Spotter.',
      },
      {
        title: 'Marge prüfen & direkt senden',
        desc: 'Prüfe deine echten Betriebskosten unter "Kosten" und sende das Angebot per WhatsApp oder PDF.',
      },
    ],
  },
  hero: {
    title: 'Drohnen-Angebot in Sekunden erstellen',
    subtitle: 'Akkus antippen, Strecke einstellen und versteckte Risiken einplanen. Direkt bereit für WhatsApp & PDF.',
    backToEdit: 'Zurück zum Flugplan',
    footerLeft: 'DroneDeal · Angebotskalkulator für Drohnenpiloten',
    footerRight: 'Tarife und Verlauf werden lokal im Browser gespeichert.',
  },
  presets: {
    inmobiliaria: {
      title: 'Immobilie / Grund',
      subtitle: 'Grundstücke, Häuser, Bauprojekte',
      defaultTitle: 'Luftaufnahmen Immobilie & Umgebung',
    },
    negocio: {
      title: 'Gewerbe / Lokal',
      subtitle: 'Hotel, Restaurant, Laden, Werbereel',
      defaultTitle: 'Image-Video aus der Luft für Unternehmen',
    },
    evento: {
      title: 'Event / Aktion',
      subtitle: 'Hochzeiten, Sport, Eröffnungen',
      defaultTitle: 'Luftaufnahmen Event-Begleitung',
    },
    inspeccion: {
      title: 'Bau / Inspektion',
      subtitle: 'Baufortschritt, Dächer, Industriehallen',
      defaultTitle: 'Visuelle Inspektion & Baudokumentation',
    },
  },
  builder: {
    secMission: '01. Basis-Einsatz wählen',
    secDelivery: '03. Lieferung: RAW oder Schnitt?',
    secRisk: '04. Anfahrt, Risiko & Extras',
    secClient: '05. Kunde & Abschluss',
    jumpMission: 'Einsatz',
    jumpBatteries: 'Akkus',
    jumpDelivery: 'Schnitt',
    jumpRisk: 'Risiko',
    jumpClient: 'Kunde',
    missionHeading: '01. Basis-Einsatz wählen',
    missionSub: 'Vorlage antippen, um alle Werte sofort vorzufüllen.',
    batteriesHeading: '02. Akkus & Einsatzzeit',
    perBattery: 'pro Akku',
    minEach: 'Min/Akku',
    batSingular: 'Akku',
    batPlural: 'Akkus',
    flightLabel: 'Flugzeit',
    subtotalLabel: 'Zwischensumme',
    extraHoursLabel: 'Zusätzliche Zeit vor Ort / Wartezeit',
    deliveryHeading: '03. Lieferung: RAW oder Schnitt?',
    deliverySub: 'Wähle das Lieferformat und optionale Luftbilder.',
    rawTitle: 'Rohdaten (RAW)',
    rawDesc: 'Unbearbeitete Originalclips per Cloud-Link.',
    reelTitle: 'Reel-Schnitt',
    reelDesc: '30–60s Video mit Musik, Schnitt & Basisfarben.',
    proTitle: 'Pro-Schnitt',
    proDesc: 'Profi-Grading, Titel & 16:9 + 9:16 Formate.',
    photosLabel: 'Bearbeitete Luftbilder',
    panoTitle: '360°-Luftpanorama',
    panoSub: 'Ideal für große Grundstücke & Rundumblicke',
    deliveryTime: 'Lieferzeit',
    revisionsIncluded: 'Korrekturschleifen',
    roundSingular: 'Schleife',
    roundPlural: 'Schleifen',
    riskHeading: '04. Anfahrt, Risiko & Extras',
    riskSub: 'Decke Fahrtkosten, Maut und Luftraumrisiken ab.',
    roundTripKm: 'Strecke Hin & Zurück',
    tollsLabel: 'Maut / Parken',
    zoneRiskLabel: 'Risikostufe der Flugzone',
    riskOpen: 'Frei',
    riskOpenDesc: 'Freies Feld, klare Sichtlinie, keine Leitungen oder Hindernisse.',
    riskUrban: 'Urban',
    riskUrbanDesc: 'Gebäude, Straßen, Leitungen oder Bäume erfordern erhöhte Vorsicht.',
    riskComplex: 'Komplex',
    riskComplexDesc: 'Hohe Strukturen, starker Wind, Funkstörungen oder Nahflug.',
    permitTitle: 'Genehmigungen / Luftraumfreigabe',
    permitSub: 'Abstimmung mit Verwaltung oder Behörden',
    spotterTitle: 'Luftraumbeobachter (Spotter)',
    spotterSub: 'Sicherheitsassistent bei Publikumsverkehr',
    goldenTitle: 'Sonnenaufgang / Goldene Stunde / Nacht',
    goldenSub: 'Spezielles Zeitfenster oder Zusatzbeleuchtung',
    clientHeading: '05. Kunde & Abschluss',
    toggleExtra: 'Rabatt, MwSt & Notizen',
    hideExtra: 'Optionen ausblenden',
    clientName: 'Kunde oder Firma',
    clientPlaceholder: 'z. B. Nordblick Immobilien',
    projectTitle: 'Projekttitel',
    projectPlaceholder: 'z. B. Luftaufnahmen Gewerbegrundstück',
    locationLabel: 'Standort / Zone',
    locationPlaceholder: 'z. B. Gewerbegebiet Nord',
    clientPhone: 'WhatsApp des Kunden (optional)',
    clientPhonePlaceholder: 'z. B. +49 170 1234567',
    discountLabel: 'Schnellrabatt',
    taxLabel: 'MwSt / Steuer',
    depositLabel: 'Anzahlung',
    weatherTitle: 'Wetterklausel (Regen / Wind >35 km/h)',
    weatherSub: 'Kostenlose Verschiebung bei unsicherem Flugwetter',
    weatherActive: 'Aktiv',
    notesLabel: 'Zusätzliche Hinweise für den Kunden',
    notesPlaceholder: 'z. B. Bereitstellung per Google Drive Link.',
  },
  preview: {
    tabSummary: 'Übersicht',
    tabCosts: 'Kosten',
    tabWhatsapp: 'WhatsApp',
    save: 'Speichern',
    saved: 'Gespeichert',
    totalLabel: 'Gesamt',
    defaultProjectTitle: 'Angebot Drohnenproduktion',
    clientTbd: 'Kunde offen',
    forClient: 'Für',
    flightShort: 'Flug',
    deliveryShort: 'Lieferung',
    validityShort: 'Gültig',
    subtotalService: 'Zwischensumme',
    discount: 'Rabatt',
    tax: 'MwSt',
    deposit: 'Anzahlung',
    balance: 'Restbetrag',
    marginHealth: 'Gewinnmarge',
    netLabel: 'netto',
    costsExplain: (h) =>
      `Dein realer Gewinn nach Akkuverschleiß, Drohnenabnutzung, Fahrtkosten und Schnittzeit (${h} Std. gesamt).`,
    freeProfit: 'Reingewinn',
    netMargin: 'Nettomarge',
    hourlyRate: 'Stundensatz',
    costBatteries: 'Akku-Verschleiß',
    costCycles: 'Zyklen',
    costRiskFund: 'Risikorücklage, Propeller & Technik (12%)',
    costFuel: 'Kraftstoff, Fahrzeug & Maut',
    costStorage: 'SSD-Speicher, Cloud & Software',
    minCost: 'Mindestkosten (nicht unterschreiten)',
    waReady: 'Nachricht bereit zum Senden',
    waChars: 'Zeichen',
    copyWa: 'WhatsApp kopieren',
    copied: 'Kopiert!',
    downloadPdf: 'PDF laden',
    openWa: 'Direkt in WhatsApp öffnen',
  },
  tariffs: {
    title: 'Meine Tarife & Pilotenprofil',
    subtitle: 'Passe Grundpreise an deine Ausrüstung und Region an. Automatisch gespeichert.',
    reset: 'Standardwerte',
    backToCalc: 'Zurück zum Kalkulator',
    identityHeading: 'Profil, Sprache & Währung',
    currencyDefault: 'Arbeitswährung (aktualisiert Richtwerte)',
    languageDefault: 'Sprache der App & Angebote',
    brandLabel: 'Studio- oder Markenname',
    pilotLabel: 'Name des Piloten',
    droneLabel: 'Hauptdrohne (erscheint im PDF)',
    phoneLabel: 'Telefon / WhatsApp',
    ratesHeading: 'Tarife für Flug, Schnitt & Anfahrt',
    fields: {
      ratePerBattery: 'Preis pro geflogenem Akku',
      ratePerSiteHour: 'Zusätzliche Stunde vor Ort',
      batteryWearCost: 'Interner Verschleiß / Akku',
      rawHandlingFee: 'RAW-Übergabe & Backup',
      basicEditFee: 'Basis-Reel-Schnitt',
      proEditFee: 'Profi-Werbeschnitt',
      photoUnitFee: 'Bearbeitetes Luftbild (Stk.)',
      panorama360Fee: '360°-Luftpanorama',
      ratePerKm: 'Fahrtkosten pro km (Kunde)',
      vehicleWearPerKm: 'Echte Kfz-Kosten pro km',
      airspacePermitFee: 'Genehmigungsservice',
      spotterFee: 'Beobachter (Spotter)',
      goldenHourFee: 'Sonnenaufgang / Nachtflug',
    },
  },
  history: {
    title: 'Angebotsverlauf',
    subtitle: 'Gespeicherte Angebote schnell wiederverwenden.',
    searchPlaceholder: 'Kunde, Nummer oder Projekt suchen...',
    emptyTitle: 'Noch keine Angebote gespeichert',
    emptySub: 'Erstelle ein Angebot und tippe auf "Speichern", um es hier abzulegen.',
    createFirst: 'Erstes Angebot erstellen',
    noMatches: 'Keine Treffer für',
    colFolio: 'Nr.',
    colClient: 'Kunde & Projekt',
    colScope: 'Umfang',
    colDate: 'Datum',
    colTotal: 'Gesamt',
    colActions: 'Aktionen',
    unnamedClient: 'Unbenannter Kunde',
    defaultWork: 'Drohneneinsatz',
    load: 'Laden',
    copiedShort: 'Kopiert',
  },
  pricing: {
    flightOp: (c, u) => `Flugbetrieb (${c} ${u})`,
    flightOpDetail: (m) => `ca. ${m} Min. effektive Flugzeit, Aufbau & Sicherheitscheck`,
    siteHours: (h) => `Zusätzliche Einsatzzeit vor Ort (${h} Std.)`,
    siteHoursDetail: 'Location-Check, Wartezeit & Abstimmung vor Ort',
    rawLabel: 'Rohmaterial-Lieferung (RAW / D-Log)',
    rawDetail: 'Sichere Datensicherung, Cloud-Link & saubere Clip-Auswahl ohne Schnitt',
    basicLabel: 'Basis-Videoschnitt (Reel 30–60s)',
    basicDetail: (r, u) => `Clip-Auswahl, Musik, Basisfarbkorrektur · ${r} ${u}`,
    proLabel: 'Profi-Werbeschnitt (16:9 + 9:16)',
    proDetail: (r, u) => `Erweitertes Grading, Sounddesign & Texteinblendungen · ${r} ${u}`,
    photosLabel: (n) => `Bearbeitete Luftbilder (${n} Fotos)`,
    photosDetail: 'Hochauflösende Fotos für Web & Druck',
    panoLabel: '360°-Luftpanorama',
    panoDetail: 'Kugelpanorama der gesamten Umgebung',
    travelLabel: (km) => `Anfahrt (${km} km Hin & Zurück)`,
    travelDetail: 'Kraftstoff, Fahrzeugabnutzung & Reisezeit',
    tollsLabel: 'Maut & Parkgebühren',
    tollsDetail: 'Direkte Zugangskosten vor Ort',
    riskMedLabel: 'Urbanes Umfeld / moderates Risiko (+15%)',
    riskMedDetail: 'Gebäude, Leitungen, Umfeldabsicherung & Sicherheitszuschlag',
    riskHighLabel: 'Komplexe Zone / hohes Risiko (+35%)',
    riskHighDetail: 'Hohe Strukturen, Funkstörungen, Wind oder Präzisionsflug',
    permitLabel: 'Einholung von Fluggenehmigungen',
    permitDetail: 'Vorab-Abstimmung mit Eigentümern oder Luftfahrtbehörde',
    spotterLabel: 'Luftraumbeobachter (Spotter)',
    spotterDetail: 'Zusätzliche Sicherheitskraft am Boden',
    goldenLabel: 'Sonderzeitfenster (Sonnenaufgang / Goldene Stunde / Nacht)',
    goldenDetail: 'Exklusives Lichtfenster & Zusatzbeleuchtung',
    waGreeting: (n) => `Hallo ${n}, hier ist das Angebot für die Drohnenaufnahmen:`,
    waNoNameGreeting: 'Hallo, hier ist das Angebot für die Drohnenaufnahmen:',
    waFolio: 'Referenz',
    waLocation: 'Standort',
    waIncludes: 'Leistungen',
    waAerialOp: (c, u, m) => `Flugbetrieb (${c} ${u} / ca. ${m} Min. Flugzeit)`,
    waRawDelivery: 'Rohmaterial-Übergabe (RAW / ungeschnitten)',
    waBasicDelivery: (r, u) => `Fertig geschnittenes Video (${r} ${u})`,
    waProDelivery: (r, u) => `Profi-Schnitt horizontal + vertikal (${r} ${u})`,
    waPhotos: (n) => `${n} bearbeitete Luftbilder in voller Auflösung`,
    waPano: '1 Luftpanorama 360°',
    waTravel: (km) => `An- und Abfahrt inklusive (${km} km)`,
    waSafety: 'Sicherheitsprotokoll & Zonenlogistik',
    waBreakdown: 'Aufschlüsselung',
    waDiscount: (p) => `Rabatt (${p}%)`,
    waTax: (p) => `MwSt (${p}%)`,
    waTotal: 'Gesamtbetrag',
    waDeliveryTime: (d, u) => `Lieferzeit: ${d} ${u} nach dem Flug.`,
    waPaymentSplit: (dp, da, rp, ra) =>
      `Zahlung: ${dp}% Anzahlung (${da}) zur Terminreservierung und ${rp}% (${ra}) bei Lieferung.`,
    waPaymentFull: 'Zahlung: 100% vor Flugbeginn.',
    waWeatherNote:
      'Hinweis: Bei Regen oder starkem Wind (>35 km/h) verschieben wir den Termin kostenlos.',
    waNotes: 'Hinweise',
    waValidity: (d) => `Gültigkeit dieses Angebots: ${d} Tage.`,
    daySingular: 'Werktag',
    dayPlural: 'Werktage',
    pdfEstimate: 'ANGEBOT',
    pdfDate: 'Datum',
    pdfClient: 'Kunde',
    pdfTbd: 'Offen',
    pdfLocation: 'Standort',
    pdfScope: (b, u, m, d, du, v) =>
      `Einsatzumfang: ${b} ${u} (ca. ${m} Min. Flug) · Lieferung in ${d} ${du} · Gültig: ${v} Tage`,
    pdfColConcept: 'LEISTUNG & BESCHREIBUNG',
    pdfColAmount: 'BETRAG',
    pdfSubtotal: 'Zwischensumme',
    pdfTotal: 'GESAMT',
    pdfTermsTitle: 'Bedingungen & Hinweise',
    pdfWeatherClause:
      'Wettersicherheit: Bei Regen, dichtem Nebel oder Windböen über 35 km/h wird der Termin kostenfrei verschoben.',
    pdfNotesPrefix: 'Zusätzliche Hinweise',
    pdfFooter: (p, d) => `Angebot erstellt von ${p} · Gültig für ${d} Tage`,
  },
};

const FR: Translations = {
  loading: 'Chargement du studio de devis aériens...',
  nav: {
    calculator: 'Calculateur',
    tariffs: 'Mes Tarifs',
    history: 'Historique',
    newQuote: 'Nouveau Devis',
    newShort: 'Nouveau',
    quickGuide: 'Guide rapide',
    mobileBuild: 'Créer',
    mobileTicket: 'Devis',
    mobileRates: 'Tarifs',
    mobileArchive: 'Archives',
    currencyLabel: 'Devise :',
    languageLabel: 'Langue',
    settingsLabel: 'Paramètres',
  },
  tutorial: {
    stepOf: (c, t) => `Étape 0${c} sur 0${t}`,
    skip: 'Passer',
    back: 'Précédent',
    next: 'Suivant',
    finish: 'Commencer',
    localNoticeTitle: '100% local dans votre navigateur',
    localNoticeDesc:
      'Rien n’est envoyé ni stocké dans le cloud. Vos tarifs, clients et devis restent uniquement sur cet appareil.',
    slides: [
      {
        title: 'Choisissez vos batteries & durée',
        desc: 'Sélectionnez le nombre de batteries, le temps sur place et la distance. Le total se met à jour en direct.',
      },
      {
        title: 'RAW, montage & risques de zone',
        desc: 'Optez pour des rushs bruts ou un montage vidéo, ajoutez des photos et activez permis ou spotter.',
      },
      {
        title: 'Protégez votre marge & envoyez',
        desc: 'Vérifiez vos coûts réels dans "Coûts" et envoyez le devis par WhatsApp ou PDF en un clic.',
      },
    ],
  },
  hero: {
    title: 'Créez votre devis drone en secondes',
    subtitle: 'Touchez les batteries, réglez les distances et activez les risques cachés. Prêt pour WhatsApp et PDF.',
    backToEdit: 'Modifier le vol',
    footerLeft: 'DroneDeal · Calculateur de devis pour télépilotes',
    footerRight: 'Tarifs et historique sauvegardés localement dans votre navigateur.',
  },
  presets: {
    inmobiliaria: {
      title: 'Immobilier / Terrain',
      subtitle: 'Terrains, maisons, programmes neufs',
      defaultTitle: 'Prises de vues aériennes immobilières',
    },
    negocio: {
      title: 'Commerce / Local',
      subtitle: 'Restaurant, hôtel, façade, reel promo',
      defaultTitle: 'Vidéo promotionnelle drone pour commerce',
    },
    evento: {
      title: 'Événement',
      subtitle: 'Mariages, sport, inaugurations',
      defaultTitle: 'Couverture aérienne d’événement',
    },
    inspeccion: {
      title: 'Chantier / Inspection',
      subtitle: 'Suivi de travaux, toitures, entrepôts',
      defaultTitle: 'Inspection visuelle et suivi de chantier',
    },
  },
  builder: {
    secMission: '01. Choisir la mission',
    secDelivery: '03. Livraison : RAW ou montage ?',
    secRisk: '04. Déplacement, risque & options',
    secClient: '05. Client & conditions',
    jumpMission: 'Mission',
    jumpBatteries: 'Batteries',
    jumpDelivery: 'Montage',
    jumpRisk: 'Risque',
    jumpClient: 'Client',
    missionHeading: '01. Choisir la mission',
    missionSub: 'Touchez un modèle pour tout pré-remplir en 1 seconde.',
    batteriesHeading: '02. Batteries & temps sur site',
    perBattery: 'par batterie',
    minEach: 'min/bat',
    batSingular: 'bat',
    batPlural: 'bats',
    flightLabel: 'Vol',
    subtotalLabel: 'Sous-total',
    extraHoursLabel: 'Temps supplémentaire sur place',
    deliveryHeading: '03. Livraison : RAW ou montage ?',
    deliverySub: 'Choisissez le format de livraison et les photos aériennes.',
    rawTitle: 'Rushs bruts (RAW)',
    rawDesc: 'Fichiers originaux sans montage envoyés via le cloud.',
    reelTitle: 'Montage Reel',
    reelDesc: 'Vidéo 30–60s avec musique, rythme et couleur.',
    proTitle: 'Montage Pro',
    proDesc: 'Étalonnage avancé, titres et formats 16:9 + 9:16.',
    photosLabel: 'Photos aériennes retouchées',
    panoTitle: 'Photo panoramique 360° aérienne',
    panoSub: 'Idéal pour grands terrains et vues globales',
    deliveryTime: 'Délai de livraison',
    revisionsIncluded: 'Allers-retours inclus',
    roundSingular: 'révision',
    roundPlural: 'révisions',
    riskHeading: '04. Déplacement, risque & options',
    riskSub: 'Couvrez carburant, péages et complexité de la zone.',
    roundTripKm: 'Distance aller-retour',
    tollsLabel: 'Péages / parking',
    zoneRiskLabel: 'Niveau de risque de la zone',
    riskOpen: 'Ouverte',
    riskOpenDesc: 'Terrain dégagé, vue directe, sans câbles ni obstacles.',
    riskUrban: 'Urbaine',
    riskUrbanDesc: 'Rue, bâtiments, câbles ou arbres exigeant une vigilance accrue.',
    riskComplex: 'Complexe',
    riskComplexDesc: 'Structures hautes, vent fort, interférences ou vol technique.',
    permitTitle: 'Autorisations / espace aérien',
    permitSub: 'Démarches auprès des autorités ou gestionnaires',
    spotterTitle: 'Observateur au sol (Spotter)',
    spotterSub: 'Assistant sécurité en zone fréquentée',
    goldenTitle: 'Lever du jour / Heure dorée / Nuit',
    goldenSub: 'Créneau lumineux dédié ou éclairage auxiliaire',
    clientHeading: '05. Client & conditions',
    toggleExtra: 'Remise, TVA & notes',
    hideExtra: 'Masquer les options',
    clientName: 'Client ou entreprise',
    clientPlaceholder: 'ex. Agence Horizon',
    projectTitle: 'Titre du projet',
    projectPlaceholder: 'ex. Vues aériennes du domaine',
    locationLabel: 'Lieu / Zone',
    locationPlaceholder: 'ex. Secteur Nord / Km 14',
    clientPhone: 'WhatsApp du client (optionnel)',
    clientPhonePlaceholder: 'ex. +33 6 12 34 56 78',
    discountLabel: 'Remise rapide',
    taxLabel: 'TVA / Taxe',
    depositLabel: 'Acompte',
    weatherTitle: 'Clause météo (pluie / vent >35 km/h)',
    weatherSub: 'Report sans frais si les conditions sont dangereuses',
    weatherActive: 'Active',
    notesLabel: 'Notes complémentaires pour le client',
    notesPlaceholder: 'ex. Livraison via lien Google Drive sécurisé.',
  },
  preview: {
    tabSummary: 'Résumé',
    tabCosts: 'Coûts',
    tabWhatsapp: 'WhatsApp',
    save: 'Enregistrer',
    saved: 'Enregistré',
    totalLabel: 'Total',
    defaultProjectTitle: 'Devis Production Aérienne',
    clientTbd: 'Client à définir',
    forClient: 'Pour',
    flightShort: 'vol',
    deliveryShort: 'Livraison',
    validityShort: 'Validité',
    subtotalService: 'Sous-total',
    discount: 'Remise',
    tax: 'TVA',
    deposit: 'Acompte',
    balance: 'Solde',
    marginHealth: 'Santé de votre marge',
    netLabel: 'net',
    costsExplain: (h) =>
      `Bénéfice réel après usure des batteries, amortissement du drone, carburant et montage (${h} h au total).`,
    freeProfit: 'Bénéfice net',
    netMargin: 'Marge nette',
    hourlyRate: 'Taux / heure',
    costBatteries: 'Usure des batteries',
    costCycles: 'cycles',
    costRiskFund: 'Réserve risque, hélices & matériel (12%)',
    costFuel: 'Carburant, véhicule & péages',
    costStorage: 'Stockage SSD, cloud & logiciels',
    minCost: 'Seuil de rentabilité minimum',
    waReady: 'Message prêt à envoyer au client',
    waChars: 'car.',
    copyWa: 'Copier WhatsApp',
    copied: 'Copié !',
    downloadPdf: 'Télécharger PDF',
    openWa: 'Ouvrir dans WhatsApp',
  },
  tariffs: {
    title: 'Mes tarifs & profil télépilote',
    subtitle: 'Ajustez vos tarifs de base selon votre matériel. Sauvegarde automatique.',
    reset: 'Réinitialiser',
    backToCalc: 'Retour au calculateur',
    identityHeading: 'Identité, langue & devise',
    currencyDefault: 'Devise de travail (met à jour les tarifs)',
    languageDefault: 'Langue de l’application et des devis',
    brandLabel: 'Nom commercial ou studio',
    pilotLabel: 'Nom du pilote',
    droneLabel: 'Drone principal (affiché sur le PDF)',
    phoneLabel: 'Téléphone / WhatsApp',
    ratesHeading: 'Grille de vol, montage & déplacement',
    fields: {
      ratePerBattery: 'Tarif par batterie volée',
      ratePerSiteHour: 'Heure supplémentaire sur site',
      batteryWearCost: 'Usure interne / batterie',
      rawHandlingFee: 'Gestion livraison RAW',
      basicEditFee: 'Montage Reel basique',
      proEditFee: 'Montage commercial Pro',
      photoUnitFee: 'Photo aérienne retouchée (u.)',
      panorama360Fee: 'Panorama 360° aérien',
      ratePerKm: 'Tarif trajet / km (client)',
      vehicleWearPerKm: 'Coût réel véhicule / km',
      airspacePermitFee: 'Gestion des autorisations',
      spotterFee: 'Observateur au sol (Spotter)',
      goldenHourFee: 'Créneau lever / nuit',
    },
  },
  history: {
    title: 'Historique des devis',
    subtitle: 'Réutilisez vos devis précédents en un clic.',
    searchPlaceholder: 'Rechercher client, réf. ou projet...',
    emptyTitle: 'Aucun devis enregistré',
    emptySub: 'Créez un devis et appuyez sur "Enregistrer" pour le retrouver ici.',
    createFirst: 'Créer un premier devis',
    noMatches: 'Aucun résultat pour',
    colFolio: 'Réf.',
    colClient: 'Client & projet',
    colScope: 'Contenu',
    colDate: 'Date',
    colTotal: 'Total',
    colActions: 'Actions',
    unnamedClient: 'Client sans nom',
    defaultWork: 'Prestation drone',
    load: 'Charger',
    copiedShort: 'Copié',
  },
  pricing: {
    flightOp: (c, u) => `Prestation de vol (${c} ${u})`,
    flightOpDetail: (m) => `~${m} min de vol effectif, installation et contrôles de sécurité`,
    siteHours: (h) => `Temps supplémentaire sur site (${h} h)`,
    siteHoursDetail: 'Repérage, attente et coordination sur place',
    rawLabel: 'Livraison des rushs bruts (RAW / D-Log)',
    rawDetail: 'Sauvegarde sécurisée sur le cloud et sélection brute sans montage',
    basicLabel: 'Montage vidéo basique (Reel 30–60s)',
    basicDetail: (r, u) => `Sélection des plans, musique libre et colorimétrie · ${r} ${u}`,
    proLabel: 'Montage commercial Pro (Horizontal + Vertical)',
    proDetail: (r, u) => `Étalonnage avancé, design sonore et titrages · ${r} ${u}`,
    photosLabel: (n) => `Photos aériennes retouchées (${n} photos)`,
    photosDetail: 'Photos haute résolution prêtes pour le web et l’impression',
    panoLabel: 'Photo panoramique 360° aérienne',
    panoDetail: 'Capture sphérique complète de l’environnement',
    travelLabel: (km) => `Déplacement (${km} km aller-retour)`,
    travelDetail: 'Carburant, usure du véhicule et temps de trajet',
    tollsLabel: 'Péages et stationnement',
    tollsDetail: 'Frais directs d’accès au site',
    riskMedLabel: 'Zone urbaine / risque modéré (+15%)',
    riskMedDetail: 'Obstacles urbains, câbles, contrôle du périmètre et sécurité',
    riskHighLabel: 'Zone complexe / risque élevé (+35%)',
    riskHighDetail: 'Structures hautes, interférences RF, vent ou vol de précision',
    permitLabel: 'Demande d’autorisation de vol',
    permitDetail: 'Coordination préalable avec les gestionnaires ou autorités',
    spotterLabel: 'Observateur visuel au sol (Spotter)',
    spotterDetail: 'Assistant dédié à la surveillance du périmètre',
    goldenLabel: 'Créneau spécial (Aube / Heure dorée / Nuit)',
    goldenDetail: 'Blocage horaire spécifique et éclairage d’appoint',
    waGreeting: (n) => `Bonjour ${n}, voici le devis pour la prestation drone :`,
    waNoNameGreeting: 'Bonjour, voici le devis pour la prestation drone :',
    waFolio: 'Réf.',
    waLocation: 'Lieu',
    waIncludes: 'Inclus',
    waAerialOp: (c, u, m) => `Opération aérienne (${c} ${u} / ~${m} min de vol effectif)`,
    waRawDelivery: 'Livraison des rushs bruts (RAW sans montage)',
    waBasicDelivery: (r, u) => `Vidéo montée prête à publier (${r} ${u})`,
    waProDelivery: (r, u) => `Montage commercial Pro horizontal + vertical (${r} ${u})`,
    waPhotos: (n) => `${n} photos aériennes retouchées en haute résolution`,
    waPano: '1 photo panoramique 360° aérienne',
    waTravel: (km) => `Déplacement inclus (${km} km aller-retour)`,
    waSafety: 'Protocole de sécurité et logistique de zone',
    waBreakdown: 'Détail',
    waDiscount: (p) => `Remise appliquée (${p}%)`,
    waTax: (p) => `TVA (${p}%)`,
    waTotal: 'Total du devis',
    waDeliveryTime: (d, u) => `Délai de livraison : ${d} ${u} après le vol.`,
    waPaymentSplit: (dp, da, rp, ra) =>
      `Règlement : ${dp}% d’acompte (${da}) à la réservation et ${rp}% (${ra}) à la livraison.`,
    waPaymentFull: 'Règlement : 100% avant le vol.',
    waWeatherNote:
      'Note : En cas de pluie ou de vent fort (>35 km/h), la séance est reportée sans frais pour votre sécurité.',
    waNotes: 'Remarques',
    waValidity: (d) => `Devis valable ${d} jours.`,
    daySingular: 'jour ouvré',
    dayPlural: 'jours ouvrés',
    pdfEstimate: 'DEVIS',
    pdfDate: 'Date',
    pdfClient: 'Client',
    pdfTbd: 'À définir',
    pdfLocation: 'Lieu',
    pdfScope: (b, u, m, d, du, v) =>
      `Périmètre : ${b} ${u} (~${m} min vol) · Livraison en ${d} ${du} · Validité : ${v} jours`,
    pdfColConcept: 'PRESTATION & DÉTAIL',
    pdfColAmount: 'MONTANT',
    pdfSubtotal: 'Sous-total',
    pdfTotal: 'TOTAL',
    pdfTermsTitle: 'Conditions générales du service',
    pdfWeatherClause:
      'Sécurité météo : En cas de pluie, brouillard dense ou rafales > 35 km/h, la session est reportée sans pénalité.',
    pdfNotesPrefix: 'Notes',
    pdfFooter: (p, d) => `Devis émis par ${p} · Valable ${d} jours`,
  },
};

const PT: Translations = {
  loading: 'Carregando estúdio de orçamentos aéreos...',
  nav: {
    calculator: 'Calculadora',
    tariffs: 'Minhas Tarifas',
    history: 'Histórico',
    newQuote: 'Novo Orçamento',
    newShort: 'Novo',
    quickGuide: 'Guia rápido',
    mobileBuild: 'Montar',
    mobileTicket: 'Resumo',
    mobileRates: 'Tarifas',
    mobileArchive: 'Arquivo',
    currencyLabel: 'Moeda:',
    languageLabel: 'Idioma',
    settingsLabel: 'Configurações',
  },
  tutorial: {
    stepOf: (c, t) => `Passo 0${c} de 0${t}`,
    skip: 'Pular guia',
    back: 'Anterior',
    next: 'Próximo',
    finish: 'Começar a orçar',
    localNoticeTitle: '100% local no seu navegador',
    localNoticeDesc:
      'Nada é enviado ou salvo na nuvem. Suas tarifas, clientes e orçamentos ficam apenas neste dispositivo.',
    slides: [
      {
        title: 'Toque nas baterias e ajuste o voo',
        desc: 'Escolha quantas baterias vai usar, tempo extra no local e distância. O total atualiza na hora.',
      },
      {
        title: 'RAW, edição e riscos da área',
        desc: 'Defina entrega em bruto ou vídeo editado, adicione fotos aéreas e ative licenças ou observador.',
      },
      {
        title: 'Proteja sua margem e envie',
        desc: 'Confira seus custos reais em "Custos" e envie o orçamento pronto por WhatsApp ou PDF.',
      },
    ],
  },
  hero: {
    title: 'Monte seu orçamento de drone em segundos',
    subtitle: 'Toque nas baterias, ajuste distâncias e inclua riscos ocultos. Resumo pronto para WhatsApp e PDF.',
    backToEdit: 'Voltar para editar voo',
    footerLeft: 'DroneDeal · Calculadora de orçamentos para pilotos de drone',
    footerRight: 'Tarifas e histórico salvos localmente no seu navegador.',
  },
  presets: {
    inmobiliaria: {
      title: 'Terreno / Imóvel',
      subtitle: 'Lotes, casas, empreendimentos',
      defaultTitle: 'Cobertura aérea de imóvel e entorno',
    },
    negocio: {
      title: 'Comércio / Local',
      subtitle: 'Restaurante, hotel, fachada, reel comercial',
      defaultTitle: 'Vídeo promocional aéreo para negócio local',
    },
    evento: {
      title: 'Evento / Ação',
      subtitle: 'Casamentos, esportes, inaugurações',
      defaultTitle: 'Cobertura aérea de evento',
    },
    inspeccion: {
      title: 'Obra / Inspeção',
      subtitle: 'Andamento de obra, telhados, galpões',
      defaultTitle: 'Levantamento visual e acompanhamento de obra',
    },
  },
  builder: {
    secMission: '01. Escolha a missão base',
    secDelivery: '03. Entrega: RAW ou editado?',
    secRisk: '04. Deslocamento, risco e extras',
    secClient: '05. Cliente e fechamento',
    jumpMission: 'Missão',
    jumpBatteries: 'Baterias',
    jumpDelivery: 'Entrega',
    jumpRisk: 'Risco',
    jumpClient: 'Cliente',
    missionHeading: '01. Escolha a missão base',
    missionSub: 'Toque em um modelo para preencher tudo em 1 segundo.',
    batteriesHeading: '02. Baterias e tempo no local',
    perBattery: 'por bateria',
    minEach: 'min/bat',
    batSingular: 'bat',
    batPlural: 'bats',
    flightLabel: 'Voo',
    subtotalLabel: 'Subtotal',
    extraHoursLabel: 'Tempo adicional no local / espera',
    deliveryHeading: '03. Entrega: RAW ou editado?',
    deliverySub: 'Escolha o formato de entrega e fotos aéreas extras.',
    rawTitle: 'Bruto (RAW)',
    rawDesc: 'Clipes originais sem edição enviados pela nuvem.',
    reelTitle: 'Edição Reel',
    reelDesc: 'Vídeo de 30–60s com música, cortes e cor básica.',
    proTitle: 'Edição Pro',
    proDesc: 'Cor avançada, legendas e formatos 16:9 + 9:16.',
    photosLabel: 'Fotos aéreas tratadas',
    panoTitle: 'Foto panorâmica 360° aérea',
    panoSub: 'Ideal para terrenos amplos e vistas completas',
    deliveryTime: 'Prazo de entrega',
    revisionsIncluded: 'Revisões incluídas',
    roundSingular: 'revisão',
    roundPlural: 'revisões',
    riskHeading: '04. Deslocamento, risco e extras',
    riskSub: 'Cubra combustível, pedágios e risco real da área.',
    roundTripKm: 'Distância ida e volta',
    tollsLabel: 'Pedágios / parking',
    zoneRiskLabel: 'Nível de risco da área',
    riskOpen: 'Aberta',
    riskOpenDesc: 'Área livre, linha de visada limpa, sem fios ou obstáculos.',
    riskUrban: 'Urbana',
    riskUrbanDesc: 'Rua, prédios, cabos ou árvores exigindo maior controle.',
    riskComplex: 'Complexa',
    riskComplexDesc: 'Estruturas altas, vento forte, interferência RF ou voo próximo.',
    permitTitle: 'Autorizações / espaço aéreo',
    permitSub: 'Coordenação com administração ou órgãos locais',
    spotterTitle: 'Observador em solo (Spotter)',
    spotterSub: 'Assistente de segurança em área movimentada',
    goldenTitle: 'Amanhecer / Hora dourada / Noturno',
    goldenSub: 'Janela especial de luz ou iluminação auxiliar',
    clientHeading: '05. Cliente e fechamento',
    toggleExtra: 'Desconto, imposto e notas',
    hideExtra: 'Ocultar ajustes',
    clientName: 'Cliente ou empresa',
    clientPlaceholder: 'Ex. Imobiliária Horizonte',
    projectTitle: 'Título do projeto',
    projectPlaceholder: 'Ex. Imagens aéreas do terreno',
    locationLabel: 'Localização / Região',
    locationPlaceholder: 'Ex. Zona Norte / Km 14',
    clientPhone: 'WhatsApp do cliente (opcional)',
    clientPhonePlaceholder: 'Ex. +55 11 99999-0000',
    discountLabel: 'Desconto rápido',
    taxLabel: 'Imposto / IVA',
    depositLabel: 'Sinal',
    weatherTitle: 'Cláusula climática (chuva / vento >35 km/h)',
    weatherSub: 'Reagendar sem custo se não for seguro voar',
    weatherActive: 'Ativa',
    notesLabel: 'Observações adicionais para o cliente',
    notesPlaceholder: 'Ex. Entrega via link seguro do Google Drive.',
  },
  preview: {
    tabSummary: 'Resumo',
    tabCosts: 'Custos',
    tabWhatsapp: 'WhatsApp',
    save: 'Salvar',
    saved: 'Salvo',
    totalLabel: 'Total',
    defaultProjectTitle: 'Orçamento de Produção Aérea',
    clientTbd: 'Cliente a definir',
    forClient: 'Para',
    flightShort: 'voo',
    deliveryShort: 'Entrega',
    validityShort: 'Validade',
    subtotalService: 'Subtotal do serviço',
    discount: 'Desconto',
    tax: 'Impostos',
    deposit: 'Sinal',
    balance: 'Saldo',
    marginHealth: 'Saúde do seu lucro',
    netLabel: 'líquido',
    costsExplain: (h) =>
      `Seu lucro real após descontar ciclos de bateria, desgaste do drone, combustível e edição (${h} h totais).`,
    freeProfit: 'Lucro líquido',
    netMargin: 'Margem líquida',
    hourlyRate: 'Valor / hora',
    costBatteries: 'Desgaste das baterias',
    costCycles: 'ciclos',
    costRiskFund: 'Reserva de risco, hélices e equipe (12%)',
    costFuel: 'Combustível, veículo e pedágios',
    costStorage: 'Armazenamento SSD, nuvem e software',
    minCost: 'Custo mínimo (não cobrar abaixo)',
    waReady: 'Mensagem pronta para enviar ao cliente',
    waChars: 'car.',
    copyWa: 'Copiar WhatsApp',
    copied: 'Copiado!',
    downloadPdf: 'Baixar PDF',
    openWa: 'Abrir direto no WhatsApp',
  },
  tariffs: {
    title: 'Minhas tarifas e perfil de piloto',
    subtitle: 'Ajuste seus preços base conforme seu equipamento. Salvo automaticamente.',
    reset: 'Restaurar padrão',
    backToCalc: 'Voltar à calculadora',
    identityHeading: 'Identidade, idioma e moeda',
    currencyDefault: 'Moeda de trabalho (atualiza valores sugeridos)',
    languageDefault: 'Idioma do aplicativo e orçamentos',
    brandLabel: 'Nome comercial ou estúdio',
    pilotLabel: 'Nome do piloto',
    droneLabel: 'Drone principal (aparece no PDF)',
    phoneLabel: 'Telefone / WhatsApp de contato',
    ratesHeading: 'Tabela de operação, edição e deslocamento',
    fields: {
      ratePerBattery: 'Valor por bateria voada',
      ratePerSiteHour: 'Hora adicional no local',
      batteryWearCost: 'Desgaste interno / bateria',
      rawHandlingFee: 'Entrega em bruto (RAW)',
      basicEditFee: 'Edição básica / Reel',
      proEditFee: 'Edição comercial Pro',
      photoUnitFee: 'Foto aérea tratada (un.)',
      panorama360Fee: 'Panorâmica 360° aérea',
      ratePerKm: 'Deslocamento cobrado / km',
      vehicleWearPerKm: 'Custo real do carro / km',
      airspacePermitFee: 'Gestão de autorizações',
      spotterFee: 'Observador (Spotter)',
      goldenHourFee: 'Horário amanhecer / noturno',
    },
  },
  history: {
    title: 'Histórico de orçamentos',
    subtitle: 'Reutilize orçamentos anteriores quando o cliente solicitar novo voo.',
    searchPlaceholder: 'Buscar cliente, código ou projeto...',
    emptyTitle: 'Nenhum orçamento salvo ainda',
    emptySub: 'Monte um orçamento e toque em "Salvar" no painel de resumo para guardar aqui.',
    createFirst: 'Criar primeiro orçamento',
    noMatches: 'Nenhum resultado para',
    colFolio: 'Código',
    colClient: 'Cliente e projeto',
    colScope: 'Escopo',
    colDate: 'Data',
    colTotal: 'Total',
    colActions: 'Ações',
    unnamedClient: 'Cliente sem nome',
    defaultWork: 'Trabalho com drone',
    load: 'Carregar',
    copiedShort: 'Copiado',
  },
  pricing: {
    flightOp: (c, u) => `Operação de voo (${c} ${u})`,
    flightOpDetail: (m) => `~${m} min efetivos de voo, montagem e checagem de segurança`,
    siteHours: (h) => `Tempo adicional no local (${h} h)`,
    siteHoursDetail: 'Reconhecimento prévio, espera e coordenação com cliente',
    rawLabel: 'Entrega de material bruto (RAW / D-Log)',
    rawDetail: 'Backup seguro na nuvem e seleção limpa de clipes sem edição',
    basicLabel: 'Edição básica de vídeo (Reel 30–60s)',
    basicDetail: (r, u) => `Seleção de cenas, trilha sonora e cor básica · ${r} ${u}`,
    proLabel: 'Edição comercial Pro (Horizontal + Vertical)',
    proDetail: (r, u) => `Colorização avançada, sound design e legendas · ${r} ${u}`,
    photosLabel: (n) => `Fotografias aéreas tratadas (${n} fotos)`,
    photosDetail: 'Imagens em alta resolução prontas para web e impressão',
    panoLabel: 'Foto panorâmica 360° aérea',
    panoDetail: 'Captura esférica completa do entorno',
    travelLabel: (km) => `Deslocamento (${km} km ida e volta)`,
    travelDetail: 'Combustível, desgaste veicular e tempo de trajeto',
    tollsLabel: 'Pedágios e estacionamento',
    tollsDetail: 'Gastos diretos de acesso ao local',
    riskMedLabel: 'Complexidade urbana / risco moderado (+15%)',
    riskMedDetail: 'Obstáculos urbanos, fiação, controle de perímetro e segurança',
    riskHighLabel: 'Zona complexa / alto risco operacional (+35%)',
    riskHighDetail: 'Estruturas altas, interferência RF, vento ou voo de precisão',
    permitLabel: 'Gestão de autorizações de voo',
    permitDetail: 'Coordenação prévia com administração ou controle aéreo',
    spotterLabel: 'Observador visual em solo (Spotter)',
    spotterDetail: 'Assistente dedicado à vigilância de perímetro e tráfego',
    goldenLabel: 'Janela de horário especial (Amanhecer / Hora dourada / Noturno)',
    goldenDetail: 'Reserva exclusiva de luz e iluminação auxiliar',
    waGreeting: (n) => `Olá ${n}, segue o orçamento para o serviço com drone:`,
    waNoNameGreeting: 'Olá, segue o orçamento para o serviço com drone:',
    waFolio: 'Ref',
    waLocation: 'Local',
    waIncludes: 'Inclui',
    waAerialOp: (c, u, m) => `Operação aérea (${c} ${u} / ~${m} min de voo efetivo)`,
    waRawDelivery: 'Entrega de material bruto (RAW sem edição)',
    waBasicDelivery: (r, u) => `Vídeo editado pronto para publicar (${r} ${u})`,
    waProDelivery: (r, u) => `Edição comercial Pro horizontal + vertical (${r} ${u})`,
    waPhotos: (n) => `${n} fotos aéreas tratadas em alta resolução`,
    waPano: '1 foto panorâmica 360° aérea',
    waTravel: (km) => `Deslocamento incluído (${km} km ida e volta)`,
    waSafety: 'Protocolo de segurança e logística da área',
    waBreakdown: 'Detalhamento',
    waDiscount: (p) => `Desconto aplicado (${p}%)`,
    waTax: (p) => `Impostos (${p}%)`,
    waTotal: 'Total do serviço',
    waDeliveryTime: (d, u) => `Prazo de entrega: ${d} ${u} após o voo.`,
    waPaymentSplit: (dp, da, rp, ra) =>
      `Pagamento: ${dp}% de sinal (${da}) para reservar a data e ${rp}% (${ra}) na entrega.`,
    waPaymentFull: 'Pagamento: 100% antes do voo.',
    waWeatherNote:
      'Nota: Em caso de chuva ou vento forte (>35 km/h), reagendamos sem custo para segurança e qualidade.',
    waNotes: 'Observações',
    waValidity: (d) => `Validade deste orçamento: ${d} dias.`,
    daySingular: 'dia útil',
    dayPlural: 'dias úteis',
    pdfEstimate: 'ORÇAMENTO',
    pdfDate: 'Data',
    pdfClient: 'Cliente',
    pdfTbd: 'A definir',
    pdfLocation: 'Local',
    pdfScope: (b, u, m, d, du, v) =>
      `Escopo: ${b} ${u} (~${m} min voo) · Entrega em ${d} ${du} · Validade: ${v} dias`,
    pdfColConcept: 'DESCRIÇÃO DO SERVIÇO',
    pdfColAmount: 'VALOR',
    pdfSubtotal: 'Subtotal',
    pdfTotal: 'TOTAL',
    pdfTermsTitle: 'Termos e condições do serviço',
    pdfWeatherClause:
      'Segurança climática: Em caso de chuva, neblina ou rajadas acima de 35 km/h, a sessão é reagendada sem multa.',
    pdfNotesPrefix: 'Notas adicionais',
    pdfFooter: (p, d) => `Orçamento emitido por ${p} · Válido por ${d} dias`,
  },
};

const IT: Translations = {
  loading: 'Caricamento studio preventivi aerei...',
  nav: {
    calculator: 'Calcolatore',
    tariffs: 'Tariffe',
    history: 'Storico',
    newQuote: 'Nuovo Preventivo',
    newShort: 'Nuovo',
    quickGuide: 'Guida rapida',
    mobileBuild: 'Crea',
    mobileTicket: 'Riepilogo',
    mobileRates: 'Tariffe',
    mobileArchive: 'Archivio',
    currencyLabel: 'Valuta:',
    languageLabel: 'Lingua',
    settingsLabel: 'Impostazioni',
  },
  tutorial: {
    stepOf: (c, t) => `Passo 0${c} di 0${t}`,
    skip: 'Salta guida',
    back: 'Indietro',
    next: 'Avanti',
    finish: 'Inizia ora',
    localNoticeTitle: '100% locale nel browser',
    localNoticeDesc:
      'Nulla viene salvato nel cloud. Le tue tariffe, i clienti e i preventivi restano solo su questo dispositivo.',
    slides: [
      {
        title: 'Seleziona batterie e durata volo',
        desc: 'Scegli il numero di batterie, le ore sul posto e la distanza. Il totale si aggiorna in tempo reale.',
      },
      {
        title: 'RAW, montaggio e rischi zona',
        desc: 'Scegli file grezzi o video montato, aggiungi foto aeree e attiva permessi o osservatore.',
      },
      {
        title: 'Controlla il margine e invia',
        desc: 'Verifica i costi reali nella scheda "Costi" e invia il preventivo via WhatsApp o PDF.',
      },
    ],
  },
  hero: {
    title: 'Crea il tuo preventivo drone in pochi secondi',
    subtitle: 'Tocca le batterie, regola le distanze e includi i costi nascosti. Pronto per WhatsApp e PDF.',
    backToEdit: 'Torna al volo',
    footerLeft: 'DroneDeal · Calcolatore preventivi per piloti di drone',
    footerRight: 'Tariffe e storico salvati localmente nel browser.',
  },
  presets: {
    inmobiliaria: {
      title: 'Immobiliare / Terreno',
      subtitle: 'Terreni, ville, cantieri residenziali',
      defaultTitle: 'Riprese aeree immobile e dintorni',
    },
    negocio: {
      title: 'Attività / Locale',
      subtitle: 'Ristorante, hotel, vetrina, reel promo',
      defaultTitle: 'Video promozionale aereo per attività locale',
    },
    evento: {
      title: 'Evento / Cerimonia',
      subtitle: 'Matrimoni, sport, inaugurazioni',
      defaultTitle: 'Copertura aerea evento',
    },
    inspeccion: {
      title: 'Cantiere / Ispezione',
      subtitle: 'Avanzamento lavori, tetti, capannoni',
      defaultTitle: 'Ispezione visiva e monitoraggio cantiere',
    },
  },
  builder: {
    secMission: '01. Scegli la missione base',
    secDelivery: '03. Consegna: RAW o montaggio?',
    secRisk: '04. Trasferta, rischio ed extra',
    secClient: '05. Cliente e condizioni',
    jumpMission: 'Missione',
    jumpBatteries: 'Batterie',
    jumpDelivery: 'Consegna',
    jumpRisk: 'Rischio',
    jumpClient: 'Cliente',
    missionHeading: '01. Scegli la missione base',
    missionSub: 'Tocca un modello per precompilare tutto in 1 secondo.',
    batteriesHeading: '02. Batterie e tempo sul posto',
    perBattery: 'a batteria',
    minEach: 'min/bat',
    batSingular: 'bat',
    batPlural: 'bat',
    flightLabel: 'Volo',
    subtotalLabel: 'Subtotale',
    extraHoursLabel: 'Tempo extra sul posto / attesa',
    deliveryHeading: '03. Consegna: RAW o montaggio?',
    deliverySub: 'Scegli il formato finale e le foto aeree aggiuntive.',
    rawTitle: 'Grezzo (RAW)',
    rawDesc: 'Clip originali non montate inviate su cloud.',
    reelTitle: 'Montaggio Reel',
    reelDesc: 'Video 30–60s con musica, tagli e colore base.',
    proTitle: 'Montaggio Pro',
    proDesc: 'Color grading avanzato, titoli e 16:9 + 9:16.',
    photosLabel: 'Foto aeree ritoccate',
    panoTitle: 'Foto panoramica 360° aerea',
    panoSub: 'Ideale per grandi terreni e viste complete',
    deliveryTime: 'Tempi di consegna',
    revisionsIncluded: 'Revisioni incluse',
    roundSingular: 'revisione',
    roundPlural: 'revisioni',
    riskHeading: '04. Trasferta, rischio ed extra',
    riskSub: 'Copri carburante, pedaggi e complessità dell’area.',
    roundTripKm: 'Distanza andata e ritorno',
    tollsLabel: 'Pedaggi / parcheggio',
    zoneRiskLabel: 'Livello di rischio della zona',
    riskOpen: 'Aperta',
    riskOpenDesc: 'Campo aperto, linea visiva libera, nessun cavo o ostacolo.',
    riskUrban: 'Urbana',
    riskUrbanDesc: 'Strade, edifici, cavi o alberi che richiedono maggiore attenzione.',
    riskComplex: 'Complessa',
    riskComplexDesc: 'Strutture alte, vento forte, interferenze RF o volo ravvicinato.',
    permitTitle: 'Permessi / spazio aereo',
    permitSub: 'Gestione con amministrazione o enti locali',
    spotterTitle: 'Osservatore a terra (Spotter)',
    spotterSub: 'Assistente alla sicurezza in aree affollate',
    goldenTitle: 'Alba / Golden hour / Notturno',
    goldenSub: 'Finestra di luce dedicata o luci ausiliarie',
    clientHeading: '05. Cliente e condizioni',
    toggleExtra: 'Sconto, IVA e note',
    hideExtra: 'Nascondi opzioni',
    clientName: 'Cliente o azienda',
    clientPlaceholder: 'es. Immobiliare Aurora',
    projectTitle: 'Titolo del progetto',
    projectPlaceholder: 'es. Riprese aeree proprietà',
    locationLabel: 'Luogo / Zona',
    locationPlaceholder: 'es. Zona Nord / Km 14',
    clientPhone: 'WhatsApp cliente (opzionale)',
    clientPhonePlaceholder: 'es. +39 333 1234567',
    discountLabel: 'Sconto rapido',
    taxLabel: 'IVA / Imposte',
    depositLabel: 'Acconto',
    weatherTitle: 'Clausola meteo (pioggia / vento >35 km/h)',
    weatherSub: 'Riprogrammazione gratuita se il volo non è sicuro',
    weatherActive: 'Attiva',
    notesLabel: 'Note aggiuntive per il cliente',
    notesPlaceholder: 'es. Consegna tramite link sicuro Google Drive.',
  },
  preview: {
    tabSummary: 'Riepilogo',
    tabCosts: 'Costi',
    tabWhatsapp: 'WhatsApp',
    save: 'Salva',
    saved: 'Salvato',
    totalLabel: 'Totale',
    defaultProjectTitle: 'Preventivo Produzione Aerea',
    clientTbd: 'Cliente da definire',
    forClient: 'Per',
    flightShort: 'volo',
    deliveryShort: 'Consegna',
    validityShort: 'Validità',
    subtotalService: 'Subtotale servizio',
    discount: 'Sconto',
    tax: 'IVA',
    deposit: 'Acconto',
    balance: 'Saldo',
    marginHealth: 'Margine di guadagno',
    netLabel: 'netto',
    costsExplain: (h) =>
      `Guadagno reale dopo usura batterie, ammortamento drone, carburante e ore di montaggio (${h} h totali).`,
    freeProfit: 'Utile netto',
    netMargin: 'Margine netto',
    hourlyRate: 'Tariffa / ora',
    costBatteries: 'Usura batterie',
    costCycles: 'cicli',
    costRiskFund: 'Fondo rischi, eliche e attrezzatura (12%)',
    costFuel: 'Carburante, veicolo e pedaggi',
    costStorage: 'Archiviazione SSD, cloud e software',
    minCost: 'Costo minimo (sotto questo è perdita)',
    waReady: 'Messaggio pronto per il cliente',
    waChars: 'car.',
    copyWa: 'Copia WhatsApp',
    copied: 'Copiato!',
    downloadPdf: 'Scarica PDF',
    openWa: 'Apri su WhatsApp',
  },
  tariffs: {
    title: 'Tariffe e profilo pilota',
    subtitle: 'Personalizza i prezzi base per la tua attrezzatura. Salvati automaticamente.',
    reset: 'Ripristina base',
    backToCalc: 'Torna al calcolatore',
    identityHeading: 'Identità, lingua e valuta',
    currencyDefault: 'Valuta di lavoro (aggiorna i valori)',
    languageDefault: 'Lingua app e preventivi',
    brandLabel: 'Nome studio o brand',
    pilotLabel: 'Nome del pilota',
    droneLabel: 'Drone principale (visibile nel PDF)',
    phoneLabel: 'Telefono / WhatsApp',
    ratesHeading: 'Tariffario operazioni, montaggio e trasferta',
    fields: {
      ratePerBattery: 'Tariffa per batteria volata',
      ratePerSiteHour: 'Ora extra sul posto',
      batteryWearCost: 'Usura interna / batteria',
      rawHandlingFee: 'Gestione consegna RAW',
      basicEditFee: 'Montaggio base / Reel',
      proEditFee: 'Montaggio commerciale Pro',
      photoUnitFee: 'Foto aerea ritoccata (cad.)',
      panorama360Fee: 'Panorama aereo 360°',
      ratePerKm: 'Tariffa trasferta / km',
      vehicleWearPerKm: 'Costo reale auto / km',
      airspacePermitFee: 'Gestione permessi',
      spotterFee: 'Osservatore (Spotter)',
      goldenHourFee: 'Alba / Notturno',
    },
  },
  history: {
    title: 'Storico preventivi',
    subtitle: 'Riutilizza preventivi passati per nuovi voli.',
    searchPlaceholder: 'Cerca cliente, codice o progetto...',
    emptyTitle: 'Nessun preventivo salvato',
    emptySub: 'Crea un preventivo e premi "Salva" per archiviarlo qui.',
    createFirst: 'Crea primo preventivo',
    noMatches: 'Nessun risultato per',
    colFolio: 'Cod.',
    colClient: 'Cliente e progetto',
    colScope: 'Dettagli',
    colDate: 'Data',
    colTotal: 'Totale',
    colActions: 'Azioni',
    unnamedClient: 'Cliente senza nome',
    defaultWork: 'Servizio drone',
    load: 'Carica',
    copiedShort: 'Copiato',
  },
  pricing: {
    flightOp: (c, u) => `Operazione di volo (${c} ${u})`,
    flightOpDetail: (m) => `~${m} min di volo effettivo, preparazione e controlli`,
    siteHours: (h) => `Tempo extra sul posto (${h} h)`,
    siteHoursDetail: 'Sopralluogo, attesa e coordinamento',
    rawLabel: 'Consegna materiale grezzo (RAW / D-Log)',
    rawDetail: 'Backup sicuro su cloud e selezione clip senza montaggio',
    basicLabel: 'Montaggio video base (Reel 30–60s)',
    basicDetail: (r, u) => `Selezione clip, musica e colore base · ${r} ${u}`,
    proLabel: 'Montaggio commerciale Pro (16:9 + 9:16)',
    proDetail: (r, u) => `Color grading avanzato, audio design e titoli · ${r} ${u}`,
    photosLabel: (n) => `Foto aeree ritoccate (${n} foto)`,
    photosDetail: 'Immagini ad alta risoluzione pronte per web e stampa',
    panoLabel: 'Foto panoramica aerea 360°',
    panoDetail: 'Scatto sferico completo dell’ambiente',
    travelLabel: (km) => `Trasferta (${km} km andata e ritorno)`,
    travelDetail: 'Carburante, usura veicolo e tempo di viaggio',
    tollsLabel: 'Pedaggi e parcheggio',
    tollsDetail: 'Spese dirette di accesso',
    riskMedLabel: 'Contesto urbano / rischio moderato (+15%)',
    riskMedDetail: 'Ostacoli urbani, cavi, controllo perimetro e sicurezza',
    riskHighLabel: 'Zona complessa / rischio elevato (+35%)',
    riskHighDetail: 'Strutture alte, interferenze RF, vento o volo di precisione',
    permitLabel: 'Gestione permessi di volo',
    permitDetail: 'Coordinamento preventivo con gestori o autorità',
    spotterLabel: 'Osservatore a terra (Spotter)',
    spotterDetail: 'Assistente dedicato alla sicurezza del perimetro',
    goldenLabel: 'Fascia oraria speciale (Alba / Golden hour / Notturno)',
    goldenDetail: 'Finestra di luce dedicata e illuminazione ausiliaria',
    waGreeting: (n) => `Ciao ${n}, ecco il preventivo per il servizio con drone:`,
    waNoNameGreeting: 'Ciao, ecco il preventivo per il servizio con drone:',
    waFolio: 'Rif',
    waLocation: 'Luogo',
    waIncludes: 'Include',
    waAerialOp: (c, u, m) => `Operazione aerea (${c} ${u} / ~${m} min di volo effettivo)`,
    waRawDelivery: 'Consegna file grezzi (RAW senza montaggio)',
    waBasicDelivery: (r, u) => `Video montato pronto da condividere (${r} ${u})`,
    waProDelivery: (r, u) => `Montaggio commerciale Pro orizzontale + verticale (${r} ${u})`,
    waPhotos: (n) => `${n} foto aeree ritoccate ad alta risoluzione`,
    waPano: '1 foto panoramica 360° aerea',
    waTravel: (km) => `Trasferta inclusa (${km} km A/R)`,
    waSafety: 'Protocollo di sicurezza e logistica area',
    waBreakdown: 'Dettaglio',
    waDiscount: (p) => `Sconto applicato (${p}%)`,
    waTax: (p) => `IVA (${p}%)`,
    waTotal: 'Totale del servizio',
    waDeliveryTime: (d, u) => `Consegna: ${d} ${u} dopo il volo.`,
    waPaymentSplit: (dp, da, rp, ra) =>
      `Pagamento: ${dp}% di acconto (${da}) alla conferma e ${rp}% (${ra}) alla consegna.`,
    waPaymentFull: 'Pagamento: 100% prima del volo.',
    waWeatherNote:
      'Nota: In caso di pioggia o vento forte (>35 km/h), riprogrammiamo senza costi aggiuntivi.',
    waNotes: 'Note',
    waValidity: (d) => `Validità del preventivo: ${d} giorni.`,
    daySingular: 'giorno lavorativo',
    dayPlural: 'giorni lavorativi',
    pdfEstimate: 'PREVENTIVO',
    pdfDate: 'Data',
    pdfClient: 'Cliente',
    pdfTbd: 'Da definire',
    pdfLocation: 'Luogo',
    pdfScope: (b, u, m, d, du, v) =>
      `Dettagli: ${b} ${u} (~${m} min volo) · Consegna in ${d} ${du} · Validità: ${v} giorni`,
    pdfColConcept: 'VOCE & DESCRIZIONE',
    pdfColAmount: 'IMPORTO',
    pdfSubtotal: 'Subtotale',
    pdfTotal: 'TOTALE',
    pdfTermsTitle: 'Termini e condizioni del servizio',
    pdfWeatherClause:
      'Sicurezza meteo: In caso di pioggia, nebbia fitta o raffiche superiori a 35 km/h, la sessione viene spostata senza penali.',
    pdfNotesPrefix: 'Note aggiuntive',
    pdfFooter: (p, d) => `Preventivo emesso da ${p} · Valido per ${d} giorni`,
  },
};

const DICTIONARIES: Record<LanguageCode, Translations> = {
  es: ES,
  en: EN,
  de: DE,
  fr: FR,
  pt: PT,
  it: IT,
};

export function getTranslations(lang: LanguageCode): Translations {
  return DICTIONARIES[lang] ?? ES;
}

export function getDateLocale(lang: LanguageCode): string {
  return LANGUAGES.find((l) => l.code === lang)?.dateLocale ?? 'es-ES';
}
