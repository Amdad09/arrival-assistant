export default function Eyebrow({ children, light = false }) {
  return (
    <p
      className={`font-mono text-[12px] uppercase tracking-[0.12em] ${
        light ? 'text-amber-light' : 'text-teal'
      }`}
    >
      {children}
    </p>
  )
}
