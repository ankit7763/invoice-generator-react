import { formatCurrency, formatDate } from '../constants/invoice'
import { MailIcon, PhoneIcon, PinIcon } from './Icons'

function InvoiceDetails({ customer, invoiceInfo }) {
  return (
    <div className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] gap-3 max-[420px]:grid-cols-1">
      <div className="flex min-w-0 flex-col items-start gap-1 text-[9px]">
        <strong className="mb-0.5 text-[10px]">Bill To:</strong>
        <b className="text-[10px]">{customer.name || 'Customer Name'}</b>

        {customer.email && (
          <span className="flex max-w-full items-start gap-1.5 break-all text-slate-600">
            <MailIcon className="mt-px h-3 w-3 shrink-0 text-[#214e83]" />
            {customer.email}
          </span>
        )}

        {customer.phone && (
          <span className="flex max-w-full items-start gap-1.5 break-all text-slate-600">
            <PhoneIcon className="mt-px h-3 w-3 shrink-0 text-[#214e83]" />
            {customer.phone}
          </span>
        )}

        {customer.address && (
          <span className="flex max-w-full items-start gap-1.5 whitespace-pre-line text-slate-600">
            <PinIcon className="mt-px h-3 w-3 shrink-0 text-[#214e83]" />
            {customer.address}
          </span>
        )}
      </div>

      <dl className="grid content-start gap-y-1.5 text-[9px] max-[420px]:grid-cols-3 max-[420px]:justify-between max-[420px]:gap-x-2">
        <div className="grid grid-cols-[67px_max-content] items-center gap-1.5 max-[420px]:grid-cols-1 max-[420px]:gap-0.5">
          <dt className="text-slate-600">Invoice Date</dt>
          <dd className="m-0 font-semibold">{formatDate(invoiceInfo.date)}</dd>
        </div>
        <div className="grid grid-cols-[67px_max-content] items-center gap-1.5 max-[420px]:grid-cols-1 max-[420px]:gap-0.5">
          <dt className="text-slate-600">Due Date</dt>
          <dd className="m-0 font-semibold">
            {formatDate(invoiceInfo.dueDate)}
          </dd>
        </div>
        <div className="grid grid-cols-[67px_max-content] items-center gap-1.5 max-[420px]:grid-cols-1 max-[420px]:gap-0.5">
          <dt className="text-slate-600">Status</dt>
          <dd className="m-0">
            <span className="inline-block rounded-full bg-blue-50 px-2 py-0.5 text-[8px] font-semibold text-blue-700">
              Pending
            </span>
          </dd>
        </div>
      </dl>
    </div>
  )
}

function InvoiceItemsTable({ items }) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-0 table-fixed border-separate border-spacing-0 text-left text-[8px]">
        <thead>
          <tr className="bg-[#153f79] text-white">
            <th className="w-[7%] rounded-tl-md px-1 py-2 text-center">#</th>
            <th className="w-[36%] px-1 py-2">Product / Service</th>
            <th className="w-[15%] px-1 py-2 text-right">Quantity</th>
            <th className="w-[20%] px-1 py-2 text-right">Price (₹)</th>
            <th className="w-[22%] rounded-tr-md px-1 py-2 text-right">
              Total (₹)
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr className="text-slate-700" key={item.id}>
              <td className="border-b border-l border-slate-200 px-1 py-2 text-center">
                {index + 1}
              </td>
              <td className="break-words border-b border-slate-200 px-1 py-2">
                {item.name || '—'}
              </td>
              <td className="border-b border-slate-200 px-1 py-2 text-right">
                {item.quantity || 0}
              </td>
              <td className="border-b border-slate-200 px-1 py-2 text-right">
                {formatCurrency(item.price)}
              </td>
              <td className="border-b border-r border-slate-200 px-1 py-2 text-right">
                {formatCurrency(
                  (Number(item.quantity) || 0) * (Number(item.price) || 0),
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function InvoiceSummary({ subtotal, tax, taxRate, total }) {
  return (
    <div className="mt-3 grid w-full max-w-[220px] gap-1.5 self-end text-[10px]">
      <div className="flex justify-between gap-3">
        <span>Subtotal</span>
        <b className="font-semibold">{formatCurrency(subtotal)}</b>
      </div>
      <div className="flex justify-between gap-3">
        <span>GST ({taxRate}%)</span>
        <b className="font-semibold">{formatCurrency(tax)}</b>
      </div>
      <div className="mt-0.5 flex items-center justify-between gap-3 rounded-md bg-blue-50 px-2 py-1.5 font-bold text-[#142f51]">
        <span>Grand Total</span>
        <b className="text-[11px]">{formatCurrency(total)}</b>
      </div>
    </div>
  )
}

export default function InvoicePreview({
  customer,
  invoiceInfo,
  items,
  subtotal,
  tax,
  taxRate,
  total,
}) {
  return (
    <section
      aria-label="Invoice preview"
      className="min-w-0 rounded-xl border border-slate-200 bg-white p-2.5 shadow-lg shadow-slate-900/5"
      id="invoice-preview"
    >
      <div className="relative flex min-h-full flex-col overflow-hidden rounded-md border border-slate-100 bg-[radial-gradient(ellipse_at_90%_0%,rgba(225,238,255,0.32),transparent_30%),white] px-3 py-5 pb-16 text-slate-800 sm:px-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="-skew-x-6 text-[38px] font-black italic leading-none tracking-[-7px] text-blue-700">
              N
            </div>
            <div className="min-w-0">
              <h2 className="m-0 text-xs font-bold tracking-tight text-[#173c70] sm:text-sm">
                AK Solutions
              </h2>
              <p className="mt-1 text-[8px] text-slate-600 sm:text-[9px]">
                Innovate · Automate · Grow
              </p>
            </div>
          </div>

          <div className="shrink-0 text-right">
            <h2 className="m-0 text-xl font-extrabold leading-tight tracking-tight text-[#164983] sm:text-2xl">
              INVOICE
            </h2>
            <span className="mt-1 block text-[9px] font-bold text-slate-700">
              #{invoiceInfo.number}
            </span>
          </div>
        </div>

        <div className="my-3 h-px bg-gradient-to-r from-blue-400 to-slate-100" />

        <InvoiceDetails customer={customer} invoiceInfo={invoiceInfo} />
        <InvoiceItemsTable items={items} />
        <InvoiceSummary
          subtotal={subtotal}
          tax={tax}
          taxRate={taxRate}
          total={total}
        />

        <div className="mt-auto flex items-end justify-between gap-4 pt-7">
          <div>
            <p className="mb-1 text-[10px] italic text-slate-700">
              Thank you for your business!
            </p>
            <span className="text-[9px] italic text-slate-700">
              For AK Solutions
            </span>
          </div>
          <div className="flex h-11 w-[105px] items-end justify-center border-b border-blue-400 pb-1">
            <span className="text-[7px] text-slate-400">
              Authorized Signature
            </span>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute -bottom-5 left-[-3%] h-10 w-[106%] rounded-[50%_50%_0_0] bg-gradient-to-r from-[#075ab6] via-[#137ce7] to-[#065bb5]"
        />
      </div>
    </section>
  )
}
