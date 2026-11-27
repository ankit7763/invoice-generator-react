import { DocumentIcon, DownloadIcon } from './Icons'

export default function InvoiceHeader({ onDownload }) {
  return (
    <header className="relative mx-auto mb-4 flex min-h-[78px] w-full max-w-7xl items-center justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-r from-[#123b77] via-[#0f3974] to-[#174e97] px-4 py-3.5 text-white shadow-xl shadow-blue-950/10 sm:px-6">
      <div
        aria-hidden="true"
        className="absolute -right-2 -top-32 h-52 w-52 rounded-full border border-white/10 shadow-[0_0_0_20px_rgba(255,255,255,0.03)]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-14 -top-36 h-60 w-60 rounded-full border border-white/10"
      />

      <div className="relative z-10 flex min-w-0 items-center gap-3.5">
        <div className="grid h-11 w-10 shrink-0 place-items-center rounded-lg bg-white/15">
          <DocumentIcon className="h-7 w-7" />
        </div>
        <div>
          <h1 className="m-0 text-base font-bold tracking-tight sm:text-[19px]">
            Invoice Generator
          </h1>
          <p className="mt-1 text-[10px] text-white/80 sm:text-xs">
            Create professional invoices in seconds
          </p>
        </div>
      </div>

      <button
        className="relative z-10 inline-flex min-h-9 shrink-0 items-center gap-2 rounded-md bg-blue-500 px-2.5 text-[10px] font-semibold text-white shadow-md transition hover:-translate-y-px hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-4 sm:text-xs"
        onClick={onDownload}
        type="button"
      >
        <DownloadIcon className="h-4 w-4" />
        Download PDF
      </button>
    </header>
  )
}
