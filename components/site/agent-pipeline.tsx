import { Check, RotateCcw } from "lucide-react"
import { agentPipeline, type PipelineStage } from "@/data/ai-engineering"

const HANDOFF_SECONDS = 0.9

function StageBody({ stage }: { stage: PipelineStage }) {
  if (stage.lanes) {
    return (
      <div className="rounded-lg border border-dashed border-line p-2.5">
        <ul className="space-y-2">
          {stage.lanes.map((lane) => (
            <li key={lane} className="flex items-center gap-2.5 rounded-md border border-line bg-bg px-3 py-2 text-sm">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {lane}
            </li>
          ))}
        </ul>
        <p className="mt-2.5 px-1 font-mono text-[11px] leading-relaxed text-muted">{stage.note}</p>
      </div>
    )
  }

  const frame = stage.final
    ? "border-accent bg-[color-mix(in_srgb,var(--accent)_12%,transparent)]"
    : "border-line bg-bg"

  return (
    <div className={`rounded-lg border px-4 py-3.5 ${frame}`}>
      <p className="flex items-start gap-2 leading-snug">
        {stage.final && <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-accent" />}
        {stage.title}
      </p>
      <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-muted">{stage.note}</p>
    </div>
  )
}

export function AgentPipeline() {
  const { caption, stages, always, feedback, proof } = agentPipeline

  return (
    <div>
      <figure className="rounded-xl border border-line bg-surface p-5 sm:p-8">
        <figcaption className="font-mono text-xs uppercase tracking-[0.18em] text-muted">{caption}</figcaption>

        <ol className="mt-6 flex flex-col lg:flex-row lg:items-start">
          {stages.flatMap((stage, i) => {
            const items = [
              <li key={stage.id} className={`min-w-0 ${stage.lanes ? "lg:flex-[1.25]" : "lg:flex-1"}`}>
                <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  <span className="text-accent">{String(i + 1).padStart(2, "0")}</span> · {stage.label}
                </p>
                <StageBody stage={stage} />
              </li>,
            ]
            if (i < stages.length - 1) {
              items.push(
                <li
                  key={`${stage.id}-link`}
                  aria-hidden
                  className="pipe-link relative mx-auto h-6 w-px shrink-0 bg-line lg:mx-0 lg:h-px lg:w-auto lg:min-w-5 lg:mt-14 lg:flex-[0.3]"
                  style={{ animationDelay: `${i * HANDOFF_SECONDS}s` }}
                />,
              )
            }
            return items
          })}
        </ol>

        <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border border-dashed border-line px-4 py-3">
          <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{always.label}</span>
          {always.items.map((item) => (
            <span key={item} className="rounded-md border border-line bg-bg px-2.5 py-1 font-mono text-xs">
              {item}
            </span>
          ))}
        </div>

        <p className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-muted">
          <RotateCcw aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
          {feedback}
        </p>
      </figure>

      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {proof.map((item) => (
          <article key={item.id} className="rounded-xl border border-line bg-surface p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{item.label}</p>
            <p className="mt-3 font-display text-5xl leading-none text-accent">{item.figure}</p>
            <p className="mt-4 text-sm leading-relaxed">{item.body}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
