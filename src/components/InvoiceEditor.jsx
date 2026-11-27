import { BoxIcon, PersonIcon, SparklesIcon } from './Icons'
import CustomerDetailsForm from './CustomerDetailsForm'
import InvoiceItemsEditor from './InvoiceItemsEditor'
import InvoiceTotals from './InvoiceTotals'
import SectionHeading from './SectionHeading'

export default function InvoiceEditor({
  customer,
  items,
  taxRate,
  subtotal,
  tax,
  total,
  onCustomerChange,
  onItemAdd,
  onItemChange,
  onItemRemove,
  onTaxRateChange,
}) {
  function showPreview() {
    document
      .getElementById('invoice-preview')
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <section
      aria-label="Invoice details"
      className="min-w-0 rounded-xl border border-slate-200 bg-white/95 p-4 shadow-lg shadow-slate-900/5 sm:p-[18px]"
    >
      <SectionHeading icon={PersonIcon}>Customer Details</SectionHeading>
      <CustomerDetailsForm customer={customer} onChange={onCustomerChange} />

      <div className="my-4 h-px bg-slate-100" />

      <SectionHeading icon={BoxIcon}>Invoice Items</SectionHeading>
      <InvoiceItemsEditor
        items={items}
        onAdd={onItemAdd}
        onChange={onItemChange}
        onRemove={onItemRemove}
      />

      <InvoiceTotals
        onTaxRateChange={onTaxRateChange}
        subtotal={subtotal}
        tax={tax}
        taxRate={taxRate}
        total={total}
      />

      <button
        className="mx-auto mt-3 flex min-h-10 w-full max-w-[220px] items-center justify-center gap-2 rounded-md bg-blue-500 px-4 text-xs font-bold text-white shadow-md shadow-blue-500/20 transition hover:-translate-y-px hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        onClick={showPreview}
        type="button"
      >
        <SparklesIcon className="h-4 w-4" />
        Generate Invoice
      </button>
    </section>
  )
}
