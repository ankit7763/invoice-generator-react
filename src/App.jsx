import { useState } from 'react'
import {
  calculateSubtotal,
  initialCustomer,
  initialItems,
  invoiceInfo,
} from './constants/invoice'
import InvoiceEditor from './components/InvoiceEditor'
import InvoiceHeader from './components/InvoiceHeader'
import InvoicePreview from './components/InvoicePreview'
import downloadInvoicePdf from './utils/downloadInvoicePdf'

function App() {
  const [customer, setCustomer] = useState(initialCustomer)
  const [items, setItems] = useState(initialItems)
  const [taxRate, setTaxRate] = useState(18)

  const subtotal = calculateSubtotal(items)
  const tax = subtotal * (taxRate / 100)
  const total = subtotal + tax

  function updateCustomer(field, value) {
    setCustomer((current) => ({ ...current, [field]: value }))
  }

  function updateItem(id, field, value) {
    setItems((current) =>
      current.map((item) => {
        if (item.id !== id) return item

        if (field === 'name') {
          return { ...item, name: value }
        }

        if (value === '') {
          return { ...item, [field]: '' }
        }

        const minimum = field === 'quantity' ? 1 : 0
        return { ...item, [field]: Math.max(minimum, Number(value)) }
      }),
    )
  }

  function addItem() {
    setItems((current) => {
      const nextId = current.reduce(
        (largestId, item) => Math.max(largestId, item.id),
        0,
      )

      return [
        ...current,
        { id: nextId + 1, name: '', quantity: 1, price: 0 },
      ]
    })
  }

  function removeItem(id) {
    setItems((current) => current.filter((item) => item.id !== id))
  }

  const currentInvoice = {
    customer,
    invoiceInfo,
    items,
    subtotal,
    tax,
    taxRate,
    total,
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#eff6ff_0%,#f8fafc_45%,#f1f5f9_100%)] px-2.5 py-4 font-sans antialiased sm:px-6 sm:py-7">
      <InvoiceHeader onDownload={() => downloadInvoicePdf(currentInvoice)} />

      <main className="mx-auto grid w-full max-w-7xl grid-cols-1 items-stretch gap-4 min-[650px]:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)]">
        <InvoiceEditor
          customer={customer}
          items={items}
          onCustomerChange={updateCustomer}
          onItemAdd={addItem}
          onItemChange={updateItem}
          onItemRemove={removeItem}
          onTaxRateChange={setTaxRate}
          subtotal={subtotal}
          tax={tax}
          taxRate={taxRate}
          total={total}
        />
        <InvoicePreview {...currentInvoice} />
      </main>

      <footer className="mx-auto mt-3.5 flex w-full max-w-7xl justify-between gap-3 text-[9px] text-slate-500 sm:text-[10px]">
        <span>Simple, professional invoicing.</span>
        <span>All totals update automatically</span>
      </footer>
    </div>
  )
}

export default App
