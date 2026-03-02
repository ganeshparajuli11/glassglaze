import { useParams } from 'react-router-dom'

export function WorkDetailPage() {
  const { slug } = useParams()

  return (
    <section className="space-y-4">
      <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Work Detail</p>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Project: {slug}</h1>
      <p className="text-muted-foreground">
        Placeholder for project hero, dynamic sections, credits, and next-project CTA.
      </p>
    </section>
  )
}
