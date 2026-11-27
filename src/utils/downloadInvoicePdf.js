import { formatDate } from '../constants/invoice'

export default async function downloadInvoicePdf({
  customer,
  invoiceInfo,
  items,
  subtotal,
  tax,
  taxRate,
  total,
}) {
  const { jsPDF } = await import('jspdf')
  const pdf = new jsPDF()
  const pageWidth = pdf.internal.pageSize.getWidth()
  const left = 18
  const right = pageWidth - 18
  let y = 24

  pdf.setFillColor(16, 57, 113)
  pdf.rect(0, 0, pageWidth, 47, 'F')
  pdf.setTextColor(255, 255, 255)
  pdf.setFontSize(22)
  pdf.setFont('helvetica', 'bold')
  pdf.text('Nexolabz Solutions', left, 22)
  pdf.setFontSize(10)
  pdf.setFont('helvetica', 'normal')
  pdf.text('Innovate  -  Automate  -  Grow', left, 30)
  pdf.setFontSize(23)
  pdf.setFont('helvetica', 'bold')
  pdf.text('INVOICE', right, 22, { align: 'right' })
  pdf.setFontSize(10)
  pdf.text(`#${invoiceInfo.number}`, right, 30, { align: 'right' })
  pdf.setTextColor(34, 48, 69)

  y = 62
  pdf.setFontSize(11)
  pdf.setFont('helvetica', 'bold')
  pdf.text('BILL TO', left, y)
  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(10)
  pdf.text(customer.name || 'Customer', left, y + 8)
  pdf.text(customer.email, left, y + 15)
  pdf.text(customer.phone, left, y + 22)
  pdf.text(customer.address.split('\n'), left, y + 29)

  pdf.setFont('helvetica', 'bold')
  pdf.text('Invoice date', right - 54, y, { align: 'right' })
  pdf.text('Due date', right - 54, y + 9, { align: 'right' })
  pdf.setFont('helvetica', 'normal')
  pdf.text(formatDate(invoiceInfo.date), right, y, { align: 'right' })
  pdf.text(formatDate(invoiceInfo.dueDate), right, y + 9, { align: 'right' })

  y += 52
  drawTableHeader()
  pdf.setTextColor(34, 48, 69)
  pdf.setFont('helvetica', 'normal')

  items.forEach((item, index) => {
    if (y > 255) {
      pdf.addPage()
      y = 22
      drawTableHeader()
    }

    const rowTotal =
      (Number(item.quantity) || 0) * (Number(item.price) || 0)
    pdf.setDrawColor(225, 232, 241)
    pdf.line(left, y + 9, right, y + 9)
    pdf.text(`${index + 1}. ${item.name || 'Item'}`, left + 4, y + 6)
    pdf.text(String(item.quantity || 0), 130, y + 6, { align: 'right' })
    pdf.text(`Rs. ${(Number(item.price) || 0).toLocaleString('en-IN')}`, 158, y + 6, {
      align: 'right',
    })
    pdf.text(`Rs. ${rowTotal.toLocaleString('en-IN')}`, right - 4, y + 6, {
      align: 'right',
    })
    y += 10
  })

  if (y > 235) {
    pdf.addPage()
    y = 22
  }
  y += 10
  pdf.setFontSize(10)
  pdf.text('Subtotal', right - 45, y, { align: 'right' })
  pdf.text(`Rs. ${subtotal.toLocaleString('en-IN')}`, right, y, {
    align: 'right',
  })
  y += 8
  pdf.text(`GST (${taxRate}%)`, right - 45, y, { align: 'right' })
  pdf.text(`Rs. ${tax.toLocaleString('en-IN')}`, right, y, {
    align: 'right',
  })
  y += 5
  pdf.setFillColor(225, 237, 255)
  pdf.roundedRect(right - 73, y, 73, 13, 2, 2, 'F')
  pdf.setFont('helvetica', 'bold')
  pdf.text('Grand Total', right - 42, y + 8.5, { align: 'right' })
  pdf.text(`Rs. ${total.toLocaleString('en-IN')}`, right - 4, y + 8.5, {
    align: 'right',
  })

  if (y > 255) {
    pdf.addPage()
    y = 22
  }
  y += 18
  pdf.setFont('helvetica', 'italic')
  pdf.setFontSize(10)
  pdf.setTextColor(93, 106, 125)
  pdf.text('Thank you for your business!', left, y)
  pdf.setDrawColor(22, 111, 226)
  pdf.setLineWidth(1)
  pdf.line(left, y + 8, right, y + 8)
  pdf.save(`${invoiceInfo.number}.pdf`)

  function drawTableHeader() {
    pdf.setFillColor(16, 57, 113)
    pdf.rect(left, y, right - left, 10, 'F')
    pdf.setTextColor(255, 255, 255)
    pdf.setFont('helvetica', 'bold')
    pdf.text('Product / Service', left + 4, y + 6.5)
    pdf.text('Qty', 130, y + 6.5, { align: 'right' })
    pdf.text('Price', 158, y + 6.5, { align: 'right' })
    pdf.text('Total', right - 4, y + 6.5, { align: 'right' })
    y += 10
  }
}
