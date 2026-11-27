import { formatCurrency, taxRates } from '../constants/invoice'

export default function InvoiceTotals({
  taxRate,
  onTaxRateChange,
  subtotal,
  tax,
  total,
}) {
  return (
    <div className="mt-3.5 grid grid-cols-[minmax(95px,0.8fr)_minmax(150px,1fr)] items-center gap-3.5 rounded-lg bg-[#edf4ff] p-3 max-[420px]:grid-cols-[minmax(85px,0.7fr)_minmax(140px,1fr)] max-[420px]:gap-2">
      <label className="flex min-w-0 flex-col gap-1 text-[11px] font-semibold text-slate-700">
        GST / Tax (%)
        <select
          className="h-[34px] w-full rounded-md border border-slate-300 bg-white px-2 text-[11px] text-slate-800 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          onChange={(event) => onTaxRateChange(Number(event.target.value))}
          value={taxRate}
        >
          {taxRates.map((rate) => (
            <option key={rate} value={rate}>
              {rate}%
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-1.5 text-[10px] text-slate-700">
        <div className="flex justify-between gap-2">
          <span>Subtotal</span>
          <strong className="whitespace-nowrap font-semibold text-slate-800">
            {formatCurrency(subtotal)}
          </strong>
        </div>
        <div className="flex justify-between gap-2">
          <span>GST ({taxRate}%)</span>
          <strong className="whitespace-nowrap font-semibold text-slate-800">
            {formatCurrency(tax)}
          </strong>
        </div>
        <div className="mt-0.5 flex items-center justify-between gap-2 font-bold text-[#132d50]">
          <span>Grand Total</span>
          <strong className="whitespace-nowrap rounded-md bg-[#123d77] px-2 py-1 text-[11px] text-white">
            {formatCurrency(total)}
          </strong>
        </div>
      </div>
    </div>
  )
}
