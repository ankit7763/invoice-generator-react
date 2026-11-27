const inputClass =
  'h-[34px] w-full min-w-0 rounded-md border border-slate-300 bg-white px-2 text-[11px] text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100'

function CustomerField({ label, required, children }) {
  return (
    <label className="flex min-w-0 flex-col gap-1 text-[11px] font-semibold text-slate-700">
      <span>
        {label} {required && <b className="text-red-500">*</b>}
      </span>
      {children}
    </label>
  )
}

export default function CustomerDetailsForm({ customer, onChange }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 max-[420px]:gap-x-2">
      <CustomerField label="Customer Name" required>
        <input
          className={inputClass}
          onChange={(event) => onChange('name', event.target.value)}
          placeholder="Customer name"
          value={customer.name}
        />
      </CustomerField>

      <CustomerField label="Email" required>
        <input
          className={inputClass}
          onChange={(event) => onChange('email', event.target.value)}
          placeholder="name@example.com"
          type="email"
          value={customer.email}
        />
      </CustomerField>

      <CustomerField label="Phone" required>
        <input
          className={inputClass}
          onChange={(event) => onChange('phone', event.target.value)}
          placeholder="+91 98765 43210"
          type="tel"
          value={customer.phone}
        />
      </CustomerField>

      <CustomerField label="Address">
        <textarea
          className="min-h-[52px] w-full min-w-0 resize-y rounded-md border border-slate-300 bg-white px-2 py-1.5 text-[11px] leading-5 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          onChange={(event) => onChange('address', event.target.value)}
          placeholder="Street, city, country"
          rows="2"
          value={customer.address}
        />
      </CustomerField>
    </div>
  )
}
