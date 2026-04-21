export default function SectionLabel({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <p className={`text-xs font-body font-semibold tracking-widest uppercase mb-3 ${light ? 'text-white/50' : 'text-primary'}`}>
      {children}
    </p>
  )
}
