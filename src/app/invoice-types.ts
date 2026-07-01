export type LineItem = {
  id: string;
  description: string;
  price: number;
  qty: number;
};

export type Party = {
  name: string;
  company: string;
  phone: string;
  address: string;
};

export type InvoiceData = {
  // Branding
  logo: string | null; // data URL
  logoText: string; // shown when no logo image
  slogan: string;

  // Meta
  invoiceLabel: string;
  invoiceId: string;
  currency: string;

  // Parties
  billTo: Party;
  billFrom: Party;

  // Items
  items: LineItem[];

  // Payment method
  accountHolder: string;
  accountNumber: string;
  accountType: string;
  routingNumber: string;
  bankName: string;
  bankAddress: string;

  // Totals
  taxAmount: number;
  discountAmount: number;

  // Footer
  thanksHeading: string;
  note: string;
  signatureImage: string | null; // data URL
  signatureName: string;
};

export const NAVY = "#1f2740";
export const ORANGE = "#f5a623";
export const TAN = "#f6d9ab";
export const BROWN = "#a9762f";
