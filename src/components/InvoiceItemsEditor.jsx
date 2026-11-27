import { formatCurrency } from '../constants/invoice'
import { PlusIcon, TrashIcon } from './Icons'

const inputClass =
  'h-[29px] w-full min-w-0 rounded border border-slate-300 bg-white px-1.5 text-[10px] text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100'

export default function InvoiceItemsEditor({
  items,
  onAdd,
  onChange,
  onRemove,
}) {
  return (
    <>
      <div className="overflow-x-auto rounded-md">
        <table className="w-full table-fixed border-separate border-spacing-0 text-left text-[10px]">
          <thead>
            <tr className="bg-[#edf3fd] text-[9px] font-bold text-[#263b5c]">
              <th className="w-[6%] rounded-tl-md px-1 py-2 text-center">#</th>
              <th className="w-[34%] px-1 py-2">Product / Service</th>
              <th className="w-[13%] px-1 py-2">Qty</th>
              <th className="w-[18%] px-1 py-2">Price (₹)</th>
              <th className="w-[18%] px-1 py-2">Total (₹)</th>
              <th
                aria-label="Actions"
                className="w-[34px] rounded-tr-md"
                scope="col"
              />
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr className="text-slate-700" key={item.id}>
                <td className="border-b border-slate-100 px-1 text-center">
                  {index + 1}
                </td>
                <td className="border-b border-slate-100 px-0.5">
                  <input
                    aria-label={`Item ${index + 1} name`}
                    className={inputClass}
                    onChange={(event) =>
                      onChange(item.id, 'name', event.target.value)
                    }
                    placeholder="Product or service"
                    value={item.name}
                  />
                </td>
                <td className="border-b border-slate-100 px-0.5">
                  <input
                    aria-label={`Item ${index + 1} quantity`}
                    className={`${inputClass} px-1`}
                    min="1"
                    onChange={(event) =>
                      onChange(item.id, 'quantity', event.target.value)
                    }
                    type="number"
                    value={item.quantity}
                  />
                </td>
                <td className="border-b border-slate-100 px-0.5">
                  <input
                    aria-label={`Item ${index + 1} price`}
                    className={`${inputClass} px-1`}
                    min="0"
                    onChange={(event) =>
                      onChange(item.id, 'price', event.target.value)
                    }
                    type="number"
                    value={item.price}
                  />
                </td>
                <td className="overflow-hidden border-b border-slate-100 px-0.5 text-[9px] font-semibold text-ellipsis">
                  {formatCurrency(
                    (Number(item.quantity) || 0) * (Number(item.price) || 0),
                  )}
                </td>
                <td className="border-b border-slate-100 py-1 text-right">
                  <button
                    aria-label={`Remove item ${index + 1}`}
                    className="inline-grid h-[27px] w-[26px] place-items-center rounded bg-red-500 text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-40"
                    disabled={items.length === 1}
                    onClick={() => onRemove(item.id)}
                    type="button"
                  >
                    <TrashIcon className="h-3.5 w-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        className="mt-2 inline-flex min-h-[30px] items-center gap-1 rounded-md border border-blue-400 bg-white px-2 text-[10px] font-semibold text-blue-700 transition hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
        onClick={onAdd}
        type="button"
      >
        <PlusIcon className="h-3.5 w-3.5" />
        Add Item
      </button>
    </>
  )
}
