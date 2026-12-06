import { jsPDF } from 'jspdf';
import {
  getDateLocale,
  getTranslations,
  type LanguageCode,
} from '../i18n/translations';
import type {
  CurrencyCode,
  ProjectCategory,
  QuoteBreakdown,
  QuoteInput,
  QuoteLineItem,
  TariffConfig,
} from '../types/quote';

export const CURRENCY_META: Record<
  CurrencyCode,
  { symbol: string; locale: string; label: string }
> = {
  USD: { symbol: 'US$', locale: 'en-US', label: 'USD ($)' },
  EUR: { symbol: '€', locale: 'es-ES', label: 'EUR (€)' },
  MXN: { symbol: '$', locale: 'es-MX', label: 'MXN ($)' },
  COP: { symbol: '$', locale: 'es-CO', label: 'COP ($)' },
  ARS: { symbol: '$', locale: 'es-AR', label: 'ARS ($)' },
  CLP: { symbol: '$', locale: 'es-CL', label: 'CLP ($)' },
};

export function getDefaultTariffsForCurrency(currency: CurrencyCode): TariffConfig {
  const baseInfo = {
    pilotName: 'Aero Pilot',
    pilotBrand: 'DroneDeal Studio',
    pilotPhone: '',
    droneModel: 'DJI Mavic 3 / Mini 4 Pro',
  };

  switch (currency) {
    case 'EUR':
      return {
        ...baseInfo,
        currency: 'EUR',
        ratePerBattery: 60,
        ratePerSiteHour: 40,
        batteryWearCost: 10,
        rawHandlingFee: 25,
        basicEditFee: 100,
        proEditFee: 220,
        photoUnitFee: 7,
        panorama360Fee: 40,
        ratePerKm: 0.65,
        vehicleWearPerKm: 0.3,
        airspacePermitFee: 50,
        spotterFee: 75,
        goldenHourFee: 40,
      };
    case 'COP':
      return {
        ...baseInfo,
        currency: 'COP',
        ratePerBattery: 180000,
        ratePerSiteHour: 120000,
        batteryWearCost: 35000,
        rawHandlingFee: 80000,
        basicEditFee: 300000,
        proEditFee: 650000,
        photoUnitFee: 20000,
        panorama360Fee: 120000,
        ratePerKm: 2200,
        vehicleWearPerKm: 1100,
        airspacePermitFee: 150000,
        spotterFee: 200000,
        goldenHourFee: 120000,
      };
    case 'ARS':
      return {
        ...baseInfo,
        currency: 'ARS',
        ratePerBattery: 45000,
        ratePerSiteHour: 30000,
        batteryWearCost: 9000,
        rawHandlingFee: 20000,
        basicEditFee: 75000,
        proEditFee: 160000,
        photoUnitFee: 5500,
        panorama360Fee: 32000,
        ratePerKm: 600,
        vehicleWearPerKm: 300,
        airspacePermitFee: 40000,
        spotterFee: 55000,
        goldenHourFee: 30000,
      };
    case 'CLP':
      return {
        ...baseInfo,
        currency: 'CLP',
        ratePerBattery: 55000,
        ratePerSiteHour: 35000,
        batteryWearCost: 10000,
        rawHandlingFee: 25000,
        basicEditFee: 95000,
        proEditFee: 210000,
        photoUnitFee: 7000,
        panorama360Fee: 40000,
        ratePerKm: 650,
        vehicleWearPerKm: 320,
        airspacePermitFee: 45000,
        spotterFee: 65000,
        goldenHourFee: 35000,
      };
    case 'MXN':
      return {
        ...baseInfo,
        currency: 'MXN',
        ratePerBattery: 950,
        ratePerSiteHour: 650,
        batteryWearCost: 180,
        rawHandlingFee: 450,
        basicEditFee: 1600,
        proEditFee: 3500,
        photoUnitFee: 120,
        panorama360Fee: 650,
        ratePerKm: 12,
        vehicleWearPerKm: 5.5,
        airspacePermitFee: 850,
        spotterFee: 1200,
        goldenHourFee: 650,
      };
    case 'USD':
    default:
      return {
        ...baseInfo,
        currency: 'USD',
        ratePerBattery: 65,
        ratePerSiteHour: 45,
        batteryWearCost: 12,
        rawHandlingFee: 30,
        basicEditFee: 110,
        proEditFee: 240,
        photoUnitFee: 8,
        panorama360Fee: 45,
        ratePerKm: 0.75,
        vehicleWearPerKm: 0.35,
        airspacePermitFee: 55,
        spotterFee: 80,
        goldenHourFee: 45,
      };
  }
}

export function formatMoney(amount: number, currency: CurrencyCode): string {
  const meta = CURRENCY_META[currency];
  const formatted = new Intl.NumberFormat(meta.locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return `${meta.symbol}${formatted} ${currency}`;
}

export function formatMoneyCompact(amount: number, currency: CurrencyCode): string {
  const meta = CURRENCY_META[currency];
  const formatted = new Intl.NumberFormat(meta.locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return `${meta.symbol}${formatted}`;
}

export interface ProjectPreset {
  id: ProjectCategory;
  title: string;
  subtitle: string;
  defaultProjectTitle: string;
  batteries: number;
  extraSiteHours: number;
  deliveryType: QuoteInput['deliveryType'];
  editedPhotos: number;
  include360Panorama: boolean;
  zoneRisk: QuoteInput['zoneRisk'];
}

export function getProjectPresets(lang: LanguageCode = 'es'): ProjectPreset[] {
  const t = getTranslations(lang);
  return [
    {
      id: 'inmobiliaria',
      title: t.presets.inmobiliaria.title,
      subtitle: t.presets.inmobiliaria.subtitle,
      defaultProjectTitle: t.presets.inmobiliaria.defaultTitle,
      batteries: 2,
      extraSiteHours: 0.5,
      deliveryType: 'basic_edit',
      editedPhotos: 10,
      include360Panorama: false,
      zoneRisk: 'low',
    },
    {
      id: 'negocio',
      title: t.presets.negocio.title,
      subtitle: t.presets.negocio.subtitle,
      defaultProjectTitle: t.presets.negocio.defaultTitle,
      batteries: 2,
      extraSiteHours: 1,
      deliveryType: 'pro_edit',
      editedPhotos: 8,
      include360Panorama: false,
      zoneRisk: 'medium',
    },
    {
      id: 'evento',
      title: t.presets.evento.title,
      subtitle: t.presets.evento.subtitle,
      defaultProjectTitle: t.presets.evento.defaultTitle,
      batteries: 4,
      extraSiteHours: 2,
      deliveryType: 'raw',
      editedPhotos: 15,
      include360Panorama: false,
      zoneRisk: 'medium',
    },
    {
      id: 'inspeccion',
      title: t.presets.inspeccion.title,
      subtitle: t.presets.inspeccion.subtitle,
      defaultProjectTitle: t.presets.inspeccion.defaultTitle,
      batteries: 3,
      extraSiteHours: 1,
      deliveryType: 'raw',
      editedPhotos: 20,
      include360Panorama: true,
      zoneRisk: 'high',
    },
  ];
}

export const PROJECT_PRESETS: ProjectPreset[] = getProjectPresets('es');

export function createInitialQuoteInput(
  folioNumber = 1,
  lang: LanguageCode = 'es'
): QuoteInput {
  const padded = String(folioNumber).padStart(3, '0');
  const year = new Date().getFullYear();
  const presets = getProjectPresets(lang);
  return {
    folio: `COT-${year}-${padded}`,
    projectCategory: 'inmobiliaria',
    projectTitle: presets[0].defaultProjectTitle,
    locationName: '',
    clientName: '',
    clientContact: '',
    batteries: 2,
    extraSiteHours: 0.5,
    deliveryType: 'basic_edit',
    editedPhotos: 10,
    include360Panorama: false,
    revisionsIncluded: 1,
    deliveryDays: 2,
    roundTripKm: 20,
    tollsAndParking: 0,
    zoneRisk: 'low',
    includeAirspacePermit: false,
    includeSpotter: false,
    includeGoldenHour: false,
    discountPercent: 0,
    taxPercent: 0,
    depositPercent: 50,
    validityDays: 7,
    includeWeatherClause: true,
    notes: '',
  };
}

export function calculateQuote(
  input: QuoteInput,
  tariffs: TariffConfig,
  lang: LanguageCode = 'es'
): QuoteBreakdown {
  const t = getTranslations(lang);
  const lineItems: QuoteLineItem[] = [];

  const estimatedFlightMinutes = input.batteries * 22;
  const estimatedSiteHours = Number((input.batteries * 0.6 + input.extraSiteHours).toFixed(1));

  const batUnit =
    input.batteries === 1 ? t.builder.batSingular : t.builder.batPlural;
  const batteryTotal = input.batteries * tariffs.ratePerBattery;
  lineItems.push({
    id: 'batteries',
    label: t.pricing.flightOp(input.batteries, batUnit),
    detail: t.pricing.flightOpDetail(estimatedFlightMinutes),
    amount: batteryTotal,
    category: 'vuelo',
  });

  const siteWaitTotal = input.extraSiteHours * tariffs.ratePerSiteHour;
  if (input.extraSiteHours > 0) {
    lineItems.push({
      id: 'site_hours',
      label: t.pricing.siteHours(input.extraSiteHours),
      detail: t.pricing.siteHoursDetail,
      amount: siteWaitTotal,
      category: 'vuelo',
    });
  }

  const flightBaseTotal = batteryTotal + siteWaitTotal;

  const revUnit =
    input.revisionsIncluded === 1
      ? t.builder.roundSingular
      : t.builder.roundPlural;

  let postAmount = 0;
  if (input.deliveryType === 'raw') {
    postAmount = tariffs.rawHandlingFee;
    lineItems.push({
      id: 'delivery_raw',
      label: t.pricing.rawLabel,
      detail: t.pricing.rawDetail,
      amount: postAmount,
      category: 'post',
    });
  } else if (input.deliveryType === 'basic_edit') {
    postAmount = tariffs.basicEditFee;
    lineItems.push({
      id: 'delivery_basic',
      label: t.pricing.basicLabel,
      detail: t.pricing.basicDetail(input.revisionsIncluded, revUnit),
      amount: postAmount,
      category: 'post',
    });
  } else {
    postAmount = tariffs.proEditFee;
    lineItems.push({
      id: 'delivery_pro',
      label: t.pricing.proLabel,
      detail: t.pricing.proDetail(input.revisionsIncluded, revUnit),
      amount: postAmount,
      category: 'post',
    });
  }

  let photosAmount = 0;
  if (input.editedPhotos > 0) {
    photosAmount = input.editedPhotos * tariffs.photoUnitFee;
    lineItems.push({
      id: 'photos',
      label: t.pricing.photosLabel(input.editedPhotos),
      detail: t.pricing.photosDetail,
      amount: photosAmount,
      category: 'post',
    });
  }

  let panoramaAmount = 0;
  if (input.include360Panorama) {
    panoramaAmount = tariffs.panorama360Fee;
    lineItems.push({
      id: 'panorama',
      label: t.pricing.panoLabel,
      detail: t.pricing.panoDetail,
      amount: panoramaAmount,
      category: 'post',
    });
  }

  const deliverablesTotal = postAmount + photosAmount + panoramaAmount;

  const kmCost = input.roundTripKm * tariffs.ratePerKm;
  if (input.roundTripKm > 0) {
    lineItems.push({
      id: 'travel_km',
      label: t.pricing.travelLabel(input.roundTripKm),
      detail: t.pricing.travelDetail,
      amount: kmCost,
      category: 'traslado',
    });
  }

  if (input.tollsAndParking > 0) {
    lineItems.push({
      id: 'tolls',
      label: t.pricing.tollsLabel,
      detail: t.pricing.tollsDetail,
      amount: input.tollsAndParking,
      category: 'traslado',
    });
  }

  const travelTotal = kmCost + input.tollsAndParking;

  let riskMultiplier = 0;
  let riskLabel = '';
  let riskDetail = '';
  if (input.zoneRisk === 'medium') {
    riskMultiplier = 0.15;
    riskLabel = t.pricing.riskMedLabel;
    riskDetail = t.pricing.riskMedDetail;
  } else if (input.zoneRisk === 'high') {
    riskMultiplier = 0.35;
    riskLabel = t.pricing.riskHighLabel;
    riskDetail = t.pricing.riskHighDetail;
  }

  const riskSurcharge = Math.round(flightBaseTotal * riskMultiplier);
  if (riskSurcharge > 0) {
    lineItems.push({
      id: 'zone_risk',
      label: riskLabel,
      detail: riskDetail,
      amount: riskSurcharge,
      category: 'riesgo',
    });
  }

  let permitCost = 0;
  if (input.includeAirspacePermit) {
    permitCost = tariffs.airspacePermitFee;
    lineItems.push({
      id: 'permit',
      label: t.pricing.permitLabel,
      detail: t.pricing.permitDetail,
      amount: permitCost,
      category: 'riesgo',
    });
  }

  let spotterCost = 0;
  if (input.includeSpotter) {
    spotterCost = tariffs.spotterFee;
    lineItems.push({
      id: 'spotter',
      label: t.pricing.spotterLabel,
      detail: t.pricing.spotterDetail,
      amount: spotterCost,
      category: 'riesgo',
    });
  }

  let goldenHourCost = 0;
  if (input.includeGoldenHour) {
    goldenHourCost = tariffs.goldenHourFee;
    lineItems.push({
      id: 'golden_hour',
      label: t.pricing.goldenLabel,
      detail: t.pricing.goldenDetail,
      amount: goldenHourCost,
      category: 'riesgo',
    });
  }

  const riskAndExtrasTotal = riskSurcharge + permitCost + spotterCost + goldenHourCost;

  const subtotalBeforeDiscount =
    flightBaseTotal + deliverablesTotal + travelTotal + riskAndExtrasTotal;

  const discountAmount =
    input.discountPercent > 0
      ? Math.round((subtotalBeforeDiscount * input.discountPercent) / 100)
      : 0;

  const subtotalAfterDiscount = Math.max(0, subtotalBeforeDiscount - discountAmount);

  const taxAmount =
    input.taxPercent > 0 ? Math.round((subtotalAfterDiscount * input.taxPercent) / 100) : 0;

  const total = subtotalAfterDiscount + taxAmount;
  const depositAmount = Math.round((total * input.depositPercent) / 100);
  const balanceAmount = Math.max(0, total - depositAmount);

  // Internal cost floor
  const batteryDepreciation = input.batteries * tariffs.batteryWearCost;
  const equipmentInsuranceAndWear = Math.round(flightBaseTotal * 0.12);
  const fuelAndVehicleWear =
    input.roundTripKm * tariffs.vehicleWearPerKm + input.tollsAndParking;
  const editingHours =
    input.deliveryType === 'raw' ? 0.5 : input.deliveryType === 'basic_edit' ? 2.5 : 5.5;
  const storageAndSoftware = Math.round(
    (input.deliveryType === 'raw' ? 0.25 : 0.6) * tariffs.rawHandlingFee
  );
  const totalInternalCost =
    batteryDepreciation +
    equipmentInsuranceAndWear +
    fuelAndVehicleWear +
    storageAndSoftware +
    (input.includeSpotter ? Math.round(tariffs.spotterFee * 0.75) : 0);

  const travelHours = input.roundTripKm > 0 ? Math.max(0.5, input.roundTripKm / 45) : 0;
  const estimatedTotalHours = Number(
    (estimatedSiteHours + editingHours + travelHours).toFixed(1)
  );
  const netProfit = subtotalAfterDiscount - totalInternalCost;
  const netHourlyRate =
    estimatedTotalHours > 0 ? Math.round(netProfit / estimatedTotalHours) : 0;
  const profitMarginPercent =
    subtotalAfterDiscount > 0
      ? Math.round((netProfit / subtotalAfterDiscount) * 100)
      : 0;

  return {
    lineItems,
    flightBaseTotal,
    deliverablesTotal,
    travelTotal,
    riskAndExtrasTotal,
    subtotalBeforeDiscount,
    discountAmount,
    subtotalAfterDiscount,
    taxAmount,
    total,
    depositAmount,
    balanceAmount,
    estimatedFlightMinutes,
    estimatedSiteHours,
    hiddenCosts: {
      batteryDepreciation,
      equipmentInsuranceAndWear,
      fuelAndVehicleWear,
      storageAndSoftware,
      totalInternalCost,
      estimatedTotalHours,
      netProfit,
      netHourlyRate,
      profitMarginPercent,
    },
  };
}

export function generateWhatsAppMessage(
  input: QuoteInput,
  breakdown: QuoteBreakdown,
  tariffs: TariffConfig,
  lang: LanguageCode = 'es'
): string {
  const t = getTranslations(lang);
  const clientGreeting = input.clientName.trim()
    ? t.pricing.waGreeting(input.clientName.trim())
    : t.pricing.waNoNameGreeting;

  const projectDesc = input.projectTitle.trim() || t.preview.defaultProjectTitle;
  const locationLine = input.locationName.trim()
    ? `${t.pricing.waLocation}: ${input.locationName.trim()}`
    : '';

  const batUnit =
    input.batteries === 1 ? t.builder.batSingular : t.builder.batPlural;
  const revUnit =
    input.revisionsIncluded === 1
      ? t.builder.roundSingular
      : t.builder.roundPlural;

  const deliveryLabel =
    input.deliveryType === 'raw'
      ? t.pricing.waRawDelivery
      : input.deliveryType === 'basic_edit'
      ? t.pricing.waBasicDelivery(input.revisionsIncluded, revUnit)
      : t.pricing.waProDelivery(input.revisionsIncluded, revUnit);

  const lines: string[] = [
    clientGreeting,
    '',
    `*${projectDesc}*`,
    `${t.pricing.waFolio}: ${input.folio}`,
    ...(locationLine ? [locationLine] : []),
    '',
    `*${t.pricing.waIncludes}:*`,
    `• ${t.pricing.waAerialOp(input.batteries, batUnit, breakdown.estimatedFlightMinutes)}`,
    `• ${deliveryLabel}`,
  ];

  if (input.editedPhotos > 0) {
    lines.push(`• ${t.pricing.waPhotos(input.editedPhotos)}`);
  }
  if (input.include360Panorama) {
    lines.push(`• ${t.pricing.waPano}`);
  }
  if (input.roundTripKm > 0 || input.tollsAndParking > 0) {
    lines.push(`• ${t.pricing.waTravel(input.roundTripKm)}`);
  }
  if (input.zoneRisk !== 'low' || input.includeAirspacePermit || input.includeSpotter) {
    lines.push(`• ${t.pricing.waSafety}`);
  }

  lines.push('');
  lines.push(`*${t.pricing.waBreakdown}:*`);
  breakdown.lineItems.forEach((item) => {
    lines.push(`- ${item.label}: ${formatMoneyCompact(item.amount, tariffs.currency)}`);
  });

  if (breakdown.discountAmount > 0) {
    lines.push(
      `- ${t.pricing.waDiscount(input.discountPercent)}: -${formatMoneyCompact(
        breakdown.discountAmount,
        tariffs.currency
      )}`
    );
  }
  if (breakdown.taxAmount > 0) {
    lines.push(
      `- ${t.pricing.waTax(input.taxPercent)}: ${formatMoneyCompact(
        breakdown.taxAmount,
        tariffs.currency
      )}`
    );
  }

  const dayUnit =
    input.deliveryDays === 1 ? t.pricing.daySingular : t.pricing.dayPlural;

  lines.push('');
  lines.push(`*${t.pricing.waTotal}: ${formatMoney(breakdown.total, tariffs.currency)}*`);
  lines.push(t.pricing.waDeliveryTime(input.deliveryDays, dayUnit));

  if (input.depositPercent > 0 && input.depositPercent < 100) {
    lines.push(
      t.pricing.waPaymentSplit(
        input.depositPercent,
        formatMoneyCompact(breakdown.depositAmount, tariffs.currency),
        100 - input.depositPercent,
        formatMoneyCompact(breakdown.balanceAmount, tariffs.currency)
      )
    );
  } else if (input.depositPercent === 100) {
    lines.push(t.pricing.waPaymentFull);
  }

  if (input.includeWeatherClause) {
    lines.push(t.pricing.waWeatherNote);
  }

  if (input.notes.trim()) {
    lines.push(`${t.pricing.waNotes}: ${input.notes.trim()}`);
  }

  lines.push('');
  lines.push(t.pricing.waValidity(input.validityDays));
  const sign = [tariffs.pilotName, tariffs.pilotBrand].filter(Boolean).join(' · ');
  if (sign) {
    lines.push(`${sign}${tariffs.pilotPhone ? ` · ${tariffs.pilotPhone}` : ''}`);
  }

  return lines.join('\n');
}

export function generateQuotePDF(
  input: QuoteInput,
  breakdown: QuoteBreakdown,
  tariffs: TariffConfig,
  lang: LanguageCode = 'es'
): void {
  const t = getTranslations(lang);
  const dateLocale = getDateLocale(lang);
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;
  let y = 20;

  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, pageWidth, 34, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.text(tariffs.pilotBrand || 'DroneDeal Studio', margin, 16);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(203, 213, 225);
  const subtitleParts = [
    tariffs.pilotName,
    tariffs.droneModel,
    tariffs.pilotPhone,
  ].filter(Boolean);
  doc.text(subtitleParts.join('  |  ') || 'DroneDeal', margin, 23);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(255, 255, 255);
  doc.text(t.pricing.pdfEstimate, pageWidth - margin, 15, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(203, 213, 225);
  doc.text(`${t.pricing.waFolio}: ${input.folio}`, pageWidth - margin, 21, {
    align: 'right',
  });
  const todayStr = new Date().toLocaleDateString(dateLocale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  doc.text(`${t.pricing.pdfDate}: ${todayStr}`, pageWidth - margin, 26, {
    align: 'right',
  });

  y = 46;

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text(input.projectTitle.trim() || t.preview.defaultProjectTitle, margin, y);
  y += 7;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  const clientLine = `${t.pricing.pdfClient}: ${
    input.clientName.trim() || t.pricing.pdfTbd
  }${input.clientContact.trim() ? `  ·  ${input.clientContact.trim()}` : ''}`;
  doc.text(clientLine, margin, y);
  y += 5;

  if (input.locationName.trim()) {
    doc.text(`${t.pricing.pdfLocation}: ${input.locationName.trim()}`, margin, y);
    y += 5;
  }

  const batUnit =
    input.batteries === 1 ? t.builder.batSingular : t.builder.batPlural;
  const dayUnit =
    input.deliveryDays === 1 ? t.pricing.daySingular : t.pricing.dayPlural;

  doc.text(
    t.pricing.pdfScope(
      input.batteries,
      batUnit,
      breakdown.estimatedFlightMinutes,
      input.deliveryDays,
      dayUnit,
      input.validityDays
    ),
    margin,
    y
  );
  y += 10;

  doc.setDrawColor(226, 232, 240);
  doc.setFillColor(248, 250, 252);
  doc.rect(margin, y, contentWidth, 8, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text(t.pricing.pdfColConcept, margin + 3, y + 5.5);
  doc.text(t.pricing.pdfColAmount, pageWidth - margin - 3, y + 5.5, {
    align: 'right',
  });
  y += 12;

  breakdown.lineItems.forEach((item) => {
    if (y > 245) {
      doc.addPage();
      y = 20;
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(item.label, margin + 2, y);

    doc.setFont('helvetica', 'bold');
    doc.text(
      formatMoneyCompact(item.amount, tariffs.currency),
      pageWidth - margin - 2,
      y,
      { align: 'right' }
    );

    y += 4.5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    const wrappedDetail = doc.splitTextToSize(item.detail, contentWidth - 36);
    doc.text(wrappedDetail, margin + 2, y);
    y += wrappedDetail.length * 4 + 3;

    doc.setDrawColor(241, 245, 249);
    doc.line(margin, y, pageWidth - margin, y);
    y += 5;
  });

  y += 3;
  const totalsX = pageWidth - margin - 76;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);

  doc.text(t.pricing.pdfSubtotal, totalsX, y);
  doc.text(
    formatMoneyCompact(breakdown.subtotalBeforeDiscount, tariffs.currency),
    pageWidth - margin - 2,
    y,
    { align: 'right' }
  );
  y += 6;

  if (breakdown.discountAmount > 0) {
    doc.setTextColor(22, 163, 74);
    doc.text(`${t.preview.discount} (${input.discountPercent}%)`, totalsX, y);
    doc.text(
      `-${formatMoneyCompact(breakdown.discountAmount, tariffs.currency)}`,
      pageWidth - margin - 2,
      y,
      { align: 'right' }
    );
    y += 6;
    doc.setTextColor(71, 85, 105);
  }

  if (breakdown.taxAmount > 0) {
    doc.text(`${t.preview.tax} (${input.taxPercent}%)`, totalsX, y);
    doc.text(
      formatMoneyCompact(breakdown.taxAmount, tariffs.currency),
      pageWidth - margin - 2,
      y,
      { align: 'right' }
    );
    y += 6;
  }

  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.5);
  doc.line(totalsX, y, pageWidth - margin, y);
  y += 7;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(15, 23, 42);
  doc.text(t.pricing.pdfTotal, totalsX, y);
  doc.text(formatMoney(breakdown.total, tariffs.currency), pageWidth - margin - 2, y, {
    align: 'right',
  });
  y += 12;

  if (y > 240) {
    doc.addPage();
    y = 20;
  }

  doc.setDrawColor(226, 232, 240);
  doc.setFillColor(248, 250, 252);
  const terms: string[] = [];

  if (input.depositPercent > 0 && input.depositPercent < 100) {
    terms.push(
      t.pricing.waPaymentSplit(
        input.depositPercent,
        formatMoneyCompact(breakdown.depositAmount, tariffs.currency),
        100 - input.depositPercent,
        formatMoneyCompact(breakdown.balanceAmount, tariffs.currency)
      )
    );
  } else if (input.depositPercent === 100) {
    terms.push(t.pricing.waPaymentFull);
  }

  if (input.includeWeatherClause) {
    terms.push(t.pricing.pdfWeatherClause);
  }

  if (input.notes.trim()) {
    terms.push(`${t.pricing.pdfNotesPrefix}: ${input.notes.trim()}`);
  }

  if (terms.length > 0) {
    const termLines: string[] = [];
    terms.forEach((term) => {
      const wrapped = doc.splitTextToSize(`• ${term}`, contentWidth - 8);
      termLines.push(...wrapped);
    });
    const boxHeight = termLines.length * 4.5 + 10;
    doc.rect(margin, y, contentWidth, boxHeight, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(t.pricing.pdfTermsTitle, margin + 4, y + 6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text(termLines, margin + 4, y + 11.5);
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  doc.text(
    t.pricing.pdfFooter(tariffs.pilotName || 'Aero Pilot', input.validityDays),
    pageWidth / 2,
    285,
    { align: 'center' }
  );

  const safeClient = (input.clientName.trim() || 'quote')
    .toLowerCase()
    .replace(/[^a-z0-9]+/gi, '_')
    .replace(/^_|_$/g, '');
  doc.save(`${input.folio}_${safeClient}.pdf`);
}
