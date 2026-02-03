import "../styles/scroll-3d.css"

const items = [
  "React","Tailwind","UI/UX","Motion",
  "Design","Systems","Stripe","SEO",
  "Performance","APIs","Ivo Moreira","Analytics",
  "Automation","Branding","Nextup","Web"
]

export default function HeroScroll3D() {
  return (
    <section className="relative h-[400vh]">
      <div className="stuck-grid">
        {items.map((text, i) => (
          <div key={i} className={`grid-item ${i === 10 ? "special font-brand" : ""}`}>
            {i === 10 ? <b>{text}</b> : text}
          </div>
        ))}
      </div>
    </section>
  )
}
