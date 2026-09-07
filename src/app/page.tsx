"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import InvoiceSheet from "./InvoiceSheet";
import { InvoiceData, LineItem } from "./invoice-types";

let idCounter = 0;
const newId = () => `row-${idCounter++}`;

const INITIAL: InvoiceData = {
  logo: null,
  logoText: "YOUR LOGO",
  slogan: "SLOGAN",
  invoiceLabel: "INVOICE",
  invoiceId: "1234112266666",
  currency: "$",
  billTo: {
    name: "Yong Wang",
    company: "Cloudberry AI",
    phone: "Phone : +1 (530) 219-8266",
    address: "",
  },
  billFrom: {
    name: "Abdul Hadi Arbi",
    company: "Arbi Enterprise",
    phone: "Phone : +923120202881",
    address: "",
  },
  items: [
    { id: newId(), description: "Marketing (AXLE)", price: 248, qty: 1 },
    { id: newId(), description: "Development (AXLE)", price: 354, qty: 1 },
  ],
  accountHolder: "Abdul hadi",
  accountNumber: "30000009776931",
  accountType: "Checking",
  routingNumber: "028000024",
  bankName: "JP Morgan Chase NA",
  bankAddress: "New York NY, US",
  taxAmount: 0,
  discountAmount: 0,
  thanksHeading: "Thanks for your business",
  note: "We truly appreciate your business and the opportunity to work with you. Payment is due within 15 days of the invoice date. If you have any questions about this invoice, please feel free to contact us.",
  signatureImage: "/signature.png",
  signatureName: "Abdul Hadi",
};

/* ---------- small form primitives ---------- */

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string | number;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-medium text-neutral-500">
        {label}
      </span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-neutral-300 bg-white px-2.5 py-1.5 text-sm text-neutral-900 outline-none focus:border-neutral-900"
      />
    </label>
  );
}

function Area({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-medium text-neutral-500">
        {label}
      </span>
      <textarea
        value={value}
        rows={2}
        onChange={(e) => onChange(e.target.value)}
        className="w-full resize-y rounded-md border border-neutral-300 bg-white px-2.5 py-1.5 text-sm text-neutral-900 outline-none focus:border-neutral-900"
      />
    </label>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-b border-neutral-200 px-5 py-5">
      <h2 className="mb-3 text-xs font-bold uppercase tracking-wide text-neutral-800">
        {title}
      </h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

/* ---------- page ---------- */

const SHEET_WIDTH = 794; // A4 width at 96dpi

export default function Home() {
  const [data, setData] = useState<InvoiceData>(INITIAL);

  // Scale the fixed-width A4 preview down to fit narrow screens.
  const previewRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [dbg, setDbg] = useState("");

  useEffect(() => {
    const el = previewRef.current;
    if (!el) return;
    const update = () => {
      const available = el.clientWidth;
      setScale(Math.min(1, available / SHEET_WIDTH));
      const aside = document.querySelector("aside");
      const main = document.querySelector("main");
      setDbg(
        `iw=${window.innerWidth} prev=${available} aside=${Math.round(aside?.getBoundingClientRect().width || 0)} main=${Math.round(main?.getBoundingClientRect().width || 0)} body=${document.body.scrollWidth}`,
      );
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const set = <K extends keyof InvoiceData>(key: K, value: InvoiceData[K]) =>
    setData((d) => ({ ...d, [key]: value }));

  const setParty = (
    party: "billTo" | "billFrom",
    key: keyof InvoiceData["billTo"],
    value: string,
  ) => setData((d) => ({ ...d, [party]: { ...d[party], [key]: value } }));

  const setItem = (id: string, key: keyof LineItem, value: string) =>
    setData((d) => ({
      ...d,
      items: d.items.map((it) =>
        it.id === id
          ? {
              ...it,
              [key]:
                key === "price" || key === "qty" ? Number(value) || 0 : value,
            }
          : it,
      ),
    }));

  const addItem = () =>
    setData((d) => ({
      ...d,
      items: [...d.items, { id: newId(), description: "", price: 0, qty: 1 }],
    }));

  const removeItem = (id: string) =>
    setData((d) => ({ ...d, items: d.items.filter((it) => it.id !== id) }));

  const readImage = (
    e: ChangeEvent<HTMLInputElement>,
    key: "logo" | "signatureImage",
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => set(key, reader.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-neutral-100 lg:flex lg:flex-1">
      <div className="no-print fixed left-0 top-0 z-50 bg-red-600 px-1 text-[10px] text-white">
        {dbg}
      </div>
      {/* ---------- Control panel ---------- */}
      <aside className="no-print w-full border-b border-neutral-200 bg-white lg:fixed lg:left-0 lg:top-0 lg:z-10 lg:h-screen lg:w-[420px] lg:overflow-y-auto lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between gap-2 border-b border-neutral-200 px-5 py-4">
          <div className="min-w-0">
            <h1 className="text-base font-bold text-neutral-900">
              Invoice Generator
            </h1>
            <p className="truncate text-[11px] text-neutral-500">
              Fill in the details — the preview updates live.
            </p>
          </div>
          <button
            onClick={() => window.print()}
            className="shrink-0 whitespace-nowrap rounded-md bg-neutral-900 px-3 py-2 text-sm font-semibold text-white hover:bg-neutral-700"
          >
            Print / PDF
          </button>
        </div>

        <Section title="Branding">
          <label className="block">
            <span className="mb-1 block text-[11px] font-medium text-neutral-500">
              Logo image (optional — replaces the text logo)
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => readImage(e, "logo")}
              className="w-full text-xs text-neutral-600 file:mr-2 file:rounded file:border-0 file:bg-neutral-900 file:px-2 file:py-1 file:text-white"
            />
          </label>
          {data.logo && (
            <button
              onClick={() => set("logo", null)}
              className="text-xs font-medium text-red-600 hover:underline"
            >
              Remove logo image
            </button>
          )}
          <Field
            label="Logo text"
            value={data.logoText}
            onChange={(v) => set("logoText", v)}
          />
          <Field
            label="Slogan"
            value={data.slogan}
            onChange={(v) => set("slogan", v)}
          />
        </Section>

        <Section title="Invoice Details">
          <Field
            label="Title"
            value={data.invoiceLabel}
            onChange={(v) => set("invoiceLabel", v)}
          />
          <Field
            label="Invoice ID"
            value={data.invoiceId}
            onChange={(v) => set("invoiceId", v)}
          />
          <Field
            label="Currency symbol"
            value={data.currency}
            onChange={(v) => set("currency", v)}
          />
        </Section>

        <Section title="Invoice To">
          <Field
            label="Name"
            value={data.billTo.name}
            onChange={(v) => setParty("billTo", "name", v)}
          />
          <Field
            label="Company"
            value={data.billTo.company}
            onChange={(v) => setParty("billTo", "company", v)}
          />
          <Field
            label="Phone"
            value={data.billTo.phone}
            onChange={(v) => setParty("billTo", "phone", v)}
          />
          <Area
            label="Address"
            value={data.billTo.address}
            onChange={(v) => setParty("billTo", "address", v)}
          />
        </Section>

        <Section title="Invoice From">
          <Field
            label="Name"
            value={data.billFrom.name}
            onChange={(v) => setParty("billFrom", "name", v)}
          />
          <Field
            label="Company"
            value={data.billFrom.company}
            onChange={(v) => setParty("billFrom", "company", v)}
          />
          <Field
            label="Phone"
            value={data.billFrom.phone}
            onChange={(v) => setParty("billFrom", "phone", v)}
          />
          <Area
            label="Address"
            value={data.billFrom.address}
            onChange={(v) => setParty("billFrom", "address", v)}
          />
        </Section>

        <Section title="Line Items">
          {data.items.map((it) => (
            <div
              key={it.id}
              className="rounded-md border border-neutral-200 p-2.5"
            >
              <input
                value={it.description}
                placeholder="Description"
                onChange={(e) => setItem(it.id, "description", e.target.value)}
                className="mb-2 w-full rounded border border-neutral-300 px-2 py-1 text-sm outline-none focus:border-neutral-900"
              />
              <div className="flex items-end gap-2">
                <label className="flex-1">
                  <span className="mb-1 block text-[10px] text-neutral-500">
                    Price
                  </span>
                  <input
                    type="number"
                    value={it.price}
                    onChange={(e) => setItem(it.id, "price", e.target.value)}
                    className="w-full rounded border border-neutral-300 px-2 py-1 text-sm outline-none focus:border-neutral-900"
                  />
                </label>
                <label className="flex-1">
                  <span className="mb-1 block text-[10px] text-neutral-500">
                    Qty
                  </span>
                  <input
                    type="number"
                    value={it.qty}
                    onChange={(e) => setItem(it.id, "qty", e.target.value)}
                    className="w-full rounded border border-neutral-300 px-2 py-1 text-sm outline-none focus:border-neutral-900"
                  />
                </label>
                <div className="flex-1">
                  <span className="mb-1 block text-[10px] text-neutral-500">
                    Total
                  </span>
                  <div className="rounded bg-neutral-100 px-2 py-1 text-sm text-neutral-700">
                    {data.currency}
                    {((it.price || 0) * (it.qty || 0)).toFixed(2)}
                  </div>
                </div>
                <button
                  onClick={() => removeItem(it.id)}
                  className="rounded bg-red-50 px-2 py-1 text-sm text-red-600 hover:bg-red-100"
                  title="Remove item"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
          <button
            onClick={addItem}
            className="w-full rounded-md border border-dashed border-neutral-400 py-2 text-sm font-medium text-neutral-600 hover:border-neutral-900 hover:text-neutral-900"
          >
            + Add item
          </button>
        </Section>

        <Section title="Payment Method">
          <Field
            label="Account Holder Name"
            value={data.accountHolder}
            onChange={(v) => set("accountHolder", v)}
          />
          <Field
            label="Account Number"
            value={data.accountNumber}
            onChange={(v) => set("accountNumber", v)}
          />
          <Field
            label="Account Type"
            value={data.accountType}
            onChange={(v) => set("accountType", v)}
          />
          <Field
            label="Routing Number"
            value={data.routingNumber}
            onChange={(v) => set("routingNumber", v)}
          />
          <Field
            label="Bank Name"
            value={data.bankName}
            onChange={(v) => set("bankName", v)}
          />
          <Field
            label="Bank Address"
            value={data.bankAddress}
            onChange={(v) => set("bankAddress", v)}
          />
        </Section>

        <Section title="Totals">
          <Field
            label="Tax amount"
            type="number"
            value={data.taxAmount}
            onChange={(v) => set("taxAmount", Number(v) || 0)}
          />
          <Field
            label="Discount amount"
            type="number"
            value={data.discountAmount}
            onChange={(v) => set("discountAmount", Number(v) || 0)}
          />
        </Section>

        <Section title="Footer & Signature">
          <Field
            label="Thanks heading"
            value={data.thanksHeading}
            onChange={(v) => set("thanksHeading", v)}
          />
          <Area
            label="Note"
            value={data.note}
            onChange={(v) => set("note", v)}
          />
          <label className="block">
            <span className="mb-1 block text-[11px] font-medium text-neutral-500">
              Signature image (optional)
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => readImage(e, "signatureImage")}
              className="w-full text-xs text-neutral-600 file:mr-2 file:rounded file:border-0 file:bg-neutral-900 file:px-2 file:py-1 file:text-white"
            />
          </label>
          {data.signatureImage && (
            <button
              onClick={() => set("signatureImage", null)}
              className="text-xs font-medium text-red-600 hover:underline"
            >
              Remove signature image
            </button>
          )}
          <Field
            label="Signature name"
            value={data.signatureName}
            onChange={(v) => set("signatureName", v)}
          />
        </Section>
      </aside>

      {/* ---------- Preview ---------- */}
      <main className="print-area min-w-0 flex-1 overflow-auto p-4 sm:p-6 lg:ml-[420px] lg:p-8">
        <div ref={previewRef} className="w-full">
          {/* zoom scales the fixed A4 sheet to fit; reset to 1 for printing */}
          <div className="invoice-view mx-auto" style={{ zoom: scale }}>
            <InvoiceSheet data={data} />
          </div>
        </div>
      </main>
    </div>
  );
}
