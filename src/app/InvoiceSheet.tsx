import { InvoiceData, NAVY, ORANGE, TAN, BROWN } from "./invoice-types";

function money(currency: string, n: number) {
  const value = Number.isFinite(n) ? n : 0;
  return `${currency}${value.toFixed(2)}`;
}

function PartyBlock({
  label,
  name,
  company,
  phone,
  address,
  align = "left",
}: {
  label: string;
  name: string;
  company: string;
  phone: string;
  address: string;
  align?: "left" | "right";
}) {
  const right = align === "right";
  return (
    <div className={`w-[46%] ${right ? "text-right" : ""}`}>
      <span
        className="inline-block px-3 py-[3px] text-[12px] font-semibold tracking-wide text-white"
        style={{ background: NAVY }}
      >
        {label}
      </span>
      <p className="mt-2 text-[15px] font-bold" style={{ color: NAVY }}>
        {name}
      </p>
      <div className="mt-1 space-y-[2px] text-[11.5px] leading-[1.5] text-neutral-600">
        {company && <p>{company}</p>}
        {phone && <p>{phone}</p>}
        {address &&
          address.split("\n").map((line, i) => <p key={i}>{line}</p>)}
      </div>
    </div>
  );
}

export default function InvoiceSheet({ data }: { data: InvoiceData }) {
  const subtotal = data.items.reduce(
    (sum, it) => sum + (Number(it.price) || 0) * (Number(it.qty) || 0),
    0,
  );
  const tax = Number(data.taxAmount) || 0;
  const discount = Number(data.discountAmount) || 0;
  const total = subtotal + tax - discount;
  const c = data.currency || "$";

  return (
    <div
      id="invoice"
      className="invoice-sheet relative mx-auto flex w-[794px] flex-col overflow-hidden bg-white shadow-lg"
      style={{ minHeight: 1123, color: NAVY }}
    >
      {/* ===================== HEADER ===================== */}
      {/* Simple navy rectangle with diagonal accent stripes */}
      <div
        className="relative h-[160px] shrink-0 overflow-hidden"
        style={{ background: NAVY }}
      >
        {/* Three parallel accent stripes sit on the right, past the logo */}
        <div
          className="absolute top-0 left-[440px] h-full w-[14px]"
          style={{ background: BROWN, transform: "skewX(-20deg)" }}
        />
        <div
          className="absolute top-0 left-[460px] h-full w-[54px]"
          style={{ background: ORANGE, transform: "skewX(-20deg)" }}
        />
        <div
          className="absolute top-0 left-[522px] h-full w-[14px]"
          style={{ background: TAN, transform: "skewX(-20deg)" }}
        />

        {/* Logo / slogan */}
        <div className="absolute left-[48px] top-1/2 -translate-y-1/2">
          {data.logo ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={data.logo}
              alt="Logo"
              className="max-h-[68px] max-w-[260px] object-contain"
            />
          ) : (
            <>
              <p className="text-[30px] font-extrabold leading-none tracking-wide text-white">
                {data.logoText || "YOUR LOGO"}
              </p>
              <p className="mt-2 text-[17px] font-light tracking-[0.28em] text-neutral-300">
                {data.slogan}
              </p>
            </>
          )}
        </div>

        {/* Invoice title + id */}
        <div className="absolute right-[48px] top-1/2 -translate-y-1/2 text-right">
          <p
            className="text-[38px] font-extrabold leading-none tracking-wide"
            style={{ color: ORANGE }}
          >
            {data.invoiceLabel || "INVOICE"}
          </p>
          <p className="mt-2 text-[12px] font-medium tracking-wide text-white">
            ID NO : {data.invoiceId}
          </p>
        </div>
      </div>

      {/* Full-width orange diagonal band beneath the header */}
      <div className="relative h-[30px] shrink-0">
        <div
          className="absolute inset-0"
          style={{
            background: ORANGE,
            clipPath: "polygon(0 20%, 100% 0, 100% 74%, 0 94%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: TAN,
            clipPath: "polygon(0 94%, 100% 74%, 100% 88%, 0 100%)",
          }}
        />
      </div>

      {/* ===================== BODY ===================== */}
      <div className="flex flex-1 flex-col px-[48px] pb-[40px] pt-[26px]">
        {/* Invoice To / From */}
        <div className="flex justify-between">
          <PartyBlock
            label="Invoice To :"
            name={data.billTo.name}
            company={data.billTo.company}
            phone={data.billTo.phone}
            address={data.billTo.address}
          />
          <PartyBlock
            label="Invoice From :"
            name={data.billFrom.name}
            company={data.billFrom.company}
            phone={data.billFrom.phone}
            address={data.billFrom.address}
            align="right"
          />
        </div>

        {/* Items table */}
        <div className="mt-7">
          {/* Header row */}
          <div
            className="flex items-center text-[12.5px] font-bold tracking-wide text-white"
            style={{ background: ORANGE }}
          >
            <div className="flex-1 py-[9px] pl-4">DESCRIPTION</div>
            <div className="relative w-[110px] py-[9px] text-center">
              <span
                className="absolute left-0 top-1/2 h-[26px] w-[2px] -translate-y-1/2 bg-white/70"
                style={{ transform: "translateY(-50%) skewX(-18deg)" }}
              />
              PRICE
            </div>
            <div className="relative w-[90px] py-[9px] text-center">
              <span
                className="absolute left-0 top-1/2 h-[26px] w-[2px] -translate-y-1/2 bg-white/70"
                style={{ transform: "translateY(-50%) skewX(-18deg)" }}
              />
              QTY
            </div>
            <div className="relative w-[110px] py-[9px] pr-4 text-right">
              <span
                className="absolute left-0 top-1/2 h-[26px] w-[2px] -translate-y-1/2 bg-white/70"
                style={{ transform: "translateY(-50%) skewX(-18deg)" }}
              />
              TOTAL
            </div>
          </div>

          {/* Rows */}
          {data.items.map((it) => {
            const lineTotal = (Number(it.price) || 0) * (Number(it.qty) || 0);
            return (
              <div
                key={it.id}
                className="flex items-center border-b border-neutral-200 text-[12.5px]"
                style={{ color: NAVY }}
              >
                <div className="flex-1 py-[11px] pl-4">{it.description}</div>
                <div className="w-[110px] py-[11px] text-center">
                  {money(c, Number(it.price) || 0)}
                </div>
                <div className="w-[90px] py-[11px] text-center">
                  {Number(it.qty) || 0}
                </div>
                <div className="w-[110px] py-[11px] pr-4 text-right font-semibold">
                  {money(c, lineTotal)}
                </div>
              </div>
            );
          })}
        </div>

        {/* Payment method + totals */}
        <div className="mt-8 flex justify-between">
          <div className="w-[58%]">
            {/* Payment method */}
            <div>
              <span
                className="inline-block px-3 py-[3px] text-[12px] font-semibold tracking-wide text-white"
                style={{ background: NAVY }}
              >
                Payment Method :
              </span>
              <div className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 text-[11.5px]">
                <p>
                  <span className="font-bold">Holder Name :</span>{" "}
                  {data.accountHolder}
                </p>
                <p>
                  <span className="font-bold">Account No :</span>{" "}
                  {data.accountNumber}
                </p>
                <p>
                  <span className="font-bold">Account Type :</span>{" "}
                  {data.accountType}
                </p>
                <p>
                  <span className="font-bold">Routing No :</span>{" "}
                  {data.routingNumber}
                </p>
                <p>
                  <span className="font-bold">Bank Name :</span> {data.bankName}
                </p>
                <p>
                  <span className="font-bold">Bank Address :</span>{" "}
                  {data.bankAddress}
                </p>
              </div>
            </div>
          </div>

          {/* Totals */}
          <div className="w-[38%]">
            <div className="space-y-2 text-[12.5px]">
              <div className="flex justify-between">
                <span className="font-semibold">Subtotal :</span>
                <span>{money(c, subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Tax :</span>
                <span>{money(c, tax)}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Discount :</span>
                <span>{money(c, discount)}</span>
              </div>
            </div>
            <div
              className="relative mt-3 flex items-center justify-between px-4 py-[9px] text-[13px] font-bold text-white"
              style={{ background: ORANGE }}
            >
              <span
                className="absolute left-[86px] top-1/2 h-[24px] w-[2px] -translate-y-1/2 bg-white/70"
                style={{ transform: "translateY(-50%) skewX(-18deg)" }}
              />
              <span>TOTAL</span>
              <span>{money(c, total)}</span>
            </div>
          </div>
        </div>

        {/* Thanks + note + signature */}
        <div className="mt-10 flex items-end justify-between">
          <div className="w-[62%]">
            <p className="text-[17px] font-bold" style={{ color: NAVY }}>
              {data.thanksHeading}
            </p>
            <p className="mt-3 max-w-[340px] text-[11px] leading-[1.7] text-neutral-500">
              {data.note}
            </p>
          </div>
          <div className="text-center">
            {data.signatureImage && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={data.signatureImage}
                alt="Signature"
                className="mx-auto mb-1 max-h-[46px] object-contain"
              />
            )}
            <p
              className="border-t-2 px-6 pt-1 text-[15px] font-bold"
              style={{ color: NAVY, borderColor: NAVY }}
            >
              {data.signatureName}
            </p>
            <p className="text-[10px] tracking-[0.3em] text-neutral-500">
              SIGNATURE
            </p>
          </div>
        </div>
      </div>

      {/* ===================== FOOTER ===================== */}
      {/* Full-width orange band */}
      <div className="h-[30px] shrink-0" style={{ background: ORANGE }} />
    </div>
  );
}
