export type ProjectCategory =
  | 'inmobiliaria'
  | 'negocio'
  | 'evento'
  | 'inspeccion'
  | 'personalizado';

export type DeliveryType = 'raw' | 'basic_edit' | 'pro_edit';

export type ZoneRiskLevel = 'low' | 'medium' | 'high';

export type CurrencyCode = 'USD' | 'EUR' | 'MXN' | 'COP' | 'ARS' | 'CLP';

export interface TariffConfig {
  currency: CurrencyCode;
  pilotName: string;
  pilotBrand: string;
  pilotPhone: string;
  droneModel: string;
  ratePerBattery: number;
  ratePerSiteHour: number;
  batteryWearCost: number;
  rawHandlingFee: number;
  basicEditFee: number;
  proEditFee: number;
  photoUnitFee: number;
  panorama360Fee: number;
  ratePerKm: number;
  vehicleWearPerKm: number;
  airspacePermitFee: number;
  spotterFee: number;
  goldenHourFee: number;
}

export interface QuoteInput {
  folio: string;
  projectCategory: ProjectCategory;
  projectTitle: string;
  locationName: string;
  clientName: string;
  clientContact: string;
  batteries: number;
  extraSiteHours: number;
  deliveryType: DeliveryType;
  editedPhotos: number;
  include360Panorama: boolean;
  revisionsIncluded: number;
  deliveryDays: number;
  roundTripKm: number;
  tollsAndParking: number;
  zoneRisk: ZoneRiskLevel;
  includeAirspacePermit: boolean;
  includeSpotter: boolean;
  includeGoldenHour: boolean;
  discountPercent: number;
  taxPercent: number;
  depositPercent: number;
  validityDays: number;
  includeWeatherClause: boolean;
  notes: string;
}

export interface QuoteLineItem {
  id: string;
  label: string;
  detail: string;
  amount: number;
  category: 'vuelo' | 'post' | 'traslado' | 'riesgo';
}

export interface HiddenCostBreakdown {
  batteryDepreciation: number;
  equipmentInsuranceAndWear: number;
  fuelAndVehicleWear: number;
  storageAndSoftware: number;
  totalInternalCost: number;
  estimatedTotalHours: number;
  netProfit: number;
  netHourlyRate: number;
  profitMarginPercent: number;
}

export interface QuoteBreakdown {
  lineItems: QuoteLineItem[];
  flightBaseTotal: number;
  deliverablesTotal: number;
  travelTotal: number;
  riskAndExtrasTotal: number;
  subtotalBeforeDiscount: number;
  discountAmount: number;
  subtotalAfterDiscount: number;
  taxAmount: number;
  total: number;
  depositAmount: number;
  balanceAmount: number;
  estimatedFlightMinutes: number;
  estimatedSiteHours: number;
  hiddenCosts: HiddenCostBreakdown;
}

export interface SavedQuote {
  id: string;
  createdAt: string;
  input: QuoteInput;
  total: number;
  currency: CurrencyCode;
}
