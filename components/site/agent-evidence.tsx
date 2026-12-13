/* eslint-disable @next/next/no-img-element -- static export: next/image has no optimizer on GitHub Pages */
import { agentEvidence, type EvidenceSheet } from "@/data/ai-engineering"
import { basePath } from "@/data/site"

function Sheet({ sheet }: { sheet: EvidenceSheet }) {
  return (
    <article className="flex flex-col rounded-xl border border-line bg-surface">
      <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line px-6 py-4">
        <h4 className="font-display text-2xl">{sheet.heading}</h4>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{sheet.when}</p>
      </header>
      <dl className="divide-y divide-line px-6">
        {sheet.items.map((item) => (
          <div key={item.label} className="grid gap-1 py-4 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
            <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted sm:pt-0.5">{item.label}</dt>
            <dd className="text-sm leading-relaxed">{item.body}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}

export function AgentEvidence() {
  const { eyebrow, title, intro, definition, recap, terminal, dashboard } = agentEvidence

  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
      <h3 className="mt-3 max-w-3xl font-display text-3xl leading-tight sm:text-4xl">{title}</h3>
      <p className="mt-4 max-w-3xl leading-relaxed text-muted">{intro}</p>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <Sheet sheet={definition} />
        <Sheet sheet={recap} />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <figure className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-line bg-[#0c0d0a] text-[#d8d5c8]">
            <p className="border-b border-white/10 px-4 py-2.5 font-mono text-[11px] text-[#8f8c7c]">
              {terminal.title}
            </p>
            <pre className="whitespace-pre-wrap break-words px-4 py-4 font-mono text-xs leading-relaxed">
              <code>
                <span className="text-[#8f8c7c]">$ </span>
                {terminal.command}
                {"\n"}
                {terminal.lines.map((line, i) => (
                  <span key={i} className={line.startsWith("[") ? "text-[#8f8c7c]" : undefined}>
                    {line.startsWith("✓") ? (
                      <>
                        {"  "}
                        <span className="text-[#7fc98a]">✓</span>
                        {line.slice(1)}
                      </>
                    ) : (
                      line
                    )}
                    {"\n"}
                  </span>
                ))}
                {"\n"}
                <span className="text-[#f0a63c]">{terminal.summary}</span>
              </code>
            </pre>
          </div>
          <figcaption className="mt-3 text-sm leading-relaxed text-muted">{terminal.caption}</figcaption>
        </figure>

        <figure className="lg:col-span-7">
          <img
            src={`${basePath}${dashboard.src}`}
            alt={dashboard.alt}
            width={dashboard.width}
            height={dashboard.height}
            loading="lazy"
            className="h-auto w-full rounded-xl border border-line"
          />
          <figcaption className="mt-3 text-sm leading-relaxed text-muted">{dashboard.caption}</figcaption>
        </figure>
      </div>
    </div>
  )
}
