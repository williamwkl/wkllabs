import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, FileSpreadsheet, Workflow } from "lucide-react"
import type { ServiceProof } from "@/lib/services"

const linkClass = "inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-muted-foreground"

// Drawn illustrations for client work whose real files cannot be shown.
function ImportArt({ accent }: { accent: string }) {
  return (
    <div className="flex h-full items-center justify-center gap-3 px-5">
      <div className="space-y-1.5">
        {["Occupancy", "Vacancy", "Leasing"].map((name) => (
          <div key={name} className="flex items-center gap-1.5 rounded border border-border bg-card px-2 py-1.5 font-mono text-[9px] text-subtle">
            <FileSpreadsheet className="h-3 w-3" /> {name}
          </div>
        ))}
      </div>
      <Workflow className="h-4 w-4 flex-none" style={{ color: accent }} />
      <div className="w-16 rounded border border-border bg-card p-2">
        <div className="flex h-10 items-end gap-1">
          {[45, 60, 55, 90].map((h, i) => (
            <div key={h} className="flex-1 rounded-sm" style={{ height: `${h}%`, backgroundColor: i === 3 ? accent : "rgba(255,255,255,0.14)" }} />
          ))}
        </div>
        <div className="mt-2 h-1 w-2/3 rounded-full bg-white/15" />
      </div>
    </div>
  )
}

function WorkbookArt({ accent }: { accent: string }) {
  const rows = [
    { state: "CA", width: 70 },
    { state: "NV", width: 45 },
    { state: "WA", width: 85, overdue: true },
    { state: "TX", width: 60 },
  ]
  return (
    <div className="flex h-full flex-col justify-center gap-1.5 px-6">
      {rows.map((r) => (
        <div key={r.state} className="flex items-center gap-3 rounded border border-border bg-card px-3 py-1">
          <span className="font-mono text-[9px] text-subtle">{r.state}</span>
          <span className="flex-1">
            <span className="block h-1 rounded-full bg-white/15" style={{ width: `${r.width}%` }} />
          </span>
          <span className="h-2 w-2 flex-none rounded-full" style={{ backgroundColor: r.overdue ? accent : "rgba(255,255,255,0.15)" }} />
        </div>
      ))}
    </div>
  )
}

export default function ServiceWork({ proofs, accent }: { proofs: ServiceProof[]; accent: string }) {
  return (
    <ul className="mt-8 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
      {proofs.map((proof) => (
        <li key={proof.title} className="grid sm:grid-cols-[240px_1fr] md:grid-cols-[290px_1fr]">
          <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-[#101014] sm:aspect-auto sm:min-h-[150px] md:min-h-[180px] sm:border-r sm:border-b-0">
            {proof.image && (
              <Image
                src={proof.image.src}
                alt={proof.image.alt}
                fill
                sizes="(min-width: 640px) 290px, calc(100vw - 42px)"
                className="object-cover object-left-top"
              />
            )}
            {proof.art && (
              <div aria-hidden="true" className="h-full">
                {proof.art === "import" ? <ImportArt accent={accent} /> : <WorkbookArt accent={accent} />}
              </div>
            )}
          </div>
          <div className="p-5">
            <h3 className="text-base font-semibold">{proof.title}</h3>
            <p className="mt-0.5 text-xs text-subtle">
              {proof.kicker}
              {proof.image?.note && ` · ${proof.image.note}`}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{proof.result}</p>
            {(proof.href || proof.caseStudyHref) && (
              <div className="mt-1 flex flex-wrap gap-x-5 font-mono text-[13px]">
                {proof.href && (
                  <a href={proof.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {proof.hrefLabel} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {proof.caseStudyHref && (
                  <Link href={proof.caseStudyHref} className={linkClass}>
                    Read the case study <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
