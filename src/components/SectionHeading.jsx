export default function SectionHeading({ icon: Icon, children }) {
  return (
    <div className="mb-3.5 flex items-center gap-2 text-[#14457f]">
      <Icon className="h-[18px] w-[18px] shrink-0 stroke-2" />
      <h2 className="m-0 text-[15px] font-bold tracking-tight text-[#14365e]">
        {children}
      </h2>
    </div>
  )
}
