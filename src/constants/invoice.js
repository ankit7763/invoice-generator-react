const today = new Date()
const dueDate = new Date(today)
dueDate.setDate(dueDate.getDate() + 30)

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

export const initialCustomer = {
  name: 'Ankit Kumar',
  email: 'ankit@example.com',
  phone: '+91 98765 43210',
  address: '123 Business Street,\nNew Delhi, India',
}

export const initialItems = [
  { id: 1, name: 'Web Development', quantity: 1, price: 15000 },
  { id: 2, name: 'UI/UX Design', quantity: 1, price: 8000 },
]

export const taxRates = [0, 5, 12, 18, 28]

export const invoiceInfo = {
  number: `INV-${today.getFullYear()}-001`,
  date: today,
  dueDate,
}

export function formatCurrency(amount) {
  return currencyFormatter.format(Number(amount) || 0)
}

export function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

export function calculateSubtotal(items) {
  return items.reduce(
    (total, item) =>
      total + (Number(item.quantity) || 0) * (Number(item.price) || 0),
    0,
  )
}
