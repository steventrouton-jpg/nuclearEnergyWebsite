export default function Home() {
  const plantImages = [
    {
      src: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1400&q=80",
      alt: "Cooling towers at a nuclear power station",
    },
    {
      src: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1400&q=80",
      alt: "Nuclear plant infrastructure at dusk",
    },
    {
      src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1400&q=80",
      alt: "Power generation site with industrial energy systems",
    },
    {
      src: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?auto=format&fit=crop&w=1400&q=80",
      alt: "High-voltage transmission lines carrying grid power",
    },
    {
      src: "https://images.unsplash.com/photo-1470246973918-29a93221c455?auto=format&fit=crop&w=1400&q=80",
      alt: "Industrial control room supporting plant operations",
    },
    {
      src: "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?auto=format&fit=crop&w=1400&q=80",
      alt: "Large-scale power infrastructure at sunset",
    },
  ];

  const keyMetrics = [
    {
      label: "Global Reactors Operating",
      value: "440+",
      detail: "Commercial reactors supplying reliable electricity in 30+ countries.",
    },
    {
      label: "Share of Global Electricity",
      value: "~9%",
      detail: "Nuclear consistently provides a significant low-carbon power block.",
    },
    {
      label: "Global CO2 Avoided Since 1970",
      value: "~70 Gt",
      detail:
        "Estimated cumulative emissions avoided by replacing fossil generation.",
    },
    {
      label: "Lifecycle Carbon Intensity",
      value: "~12 gCO2e/kWh",
      detail: "Comparable to wind and much lower than coal and natural gas.",
    },
  ];

  const benchmarkRows = [
    {
      metric: "Lifecycle emissions",
      nuclear: "~12 gCO2e/kWh",
      fossil: "Coal ~820, Gas ~490 gCO2e/kWh",
    },
    {
      metric: "Capacity factor",
      nuclear: "Typically 80-90%+",
      fossil: "Dispatchable but carbon-intensive",
    },
    {
      metric: "Role in decarbonization",
      nuclear: "Firm low-carbon generation",
      fossil: "Requires CCS or displacement",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="w-full px-4 py-6 md:px-8 lg:px-10">
        <section className="rounded-md border border-slate-800 bg-slate-900/85 p-4 shadow-lg shadow-cyan-950/20 md:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
              Nuclear Portfolio Brief | 2026
            </p>
            <p className="text-[11px] uppercase tracking-wide text-slate-400">
              Professional Summary
            </p>
          </div>
          <h1 className="mt-3 max-w-5xl text-xl font-semibold tracking-tight text-slate-100 md:text-3xl">
            Nuclear power remains a core firm low-carbon asset for power-system
            reliability and decarbonization.
          </h1>
          <p className="mt-2 max-w-5xl text-sm leading-6 text-slate-300">
            This page presents concise indicators and context used in executive
            climate and generation discussions. Values are rounded reference
            figures and should be tied to dated source tables for formal reporting.
          </p>
        </section>

        <section className="mt-3 grid gap-2 md:grid-cols-4">
          {keyMetrics.map((metric) => (
            <article
              key={metric.label}
              className="rounded-md border border-slate-800 bg-slate-900/80 p-3 shadow-md"
            >
              <p className="text-[10px] uppercase tracking-[0.12em] text-cyan-300">
                {metric.label}
              </p>
              <p className="mt-1 text-xl font-semibold text-slate-100">
                {metric.value}
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-300">{metric.detail}</p>
            </article>
          ))}
        </section>

        <section className="mt-3 rounded-md border border-slate-800 bg-slate-900/85 p-4 shadow-md">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-cyan-300">
            Why Nuclear Is Needed Now
          </h2>
          <div className="mt-2 grid gap-2 md:grid-cols-2">
            <article className="rounded-md border border-slate-700 bg-slate-800/80 p-3">
              <h3 className="text-sm font-semibold text-slate-100">
                1) Reliable clean power at scale
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-300 md:text-sm">
                Wind and solar are essential, but grids still need firm generation
                during nights, winter peaks, and low-wind periods. Nuclear delivers
                24/7 low-carbon power that keeps systems stable.
              </p>
            </article>
            <article className="rounded-md border border-slate-700 bg-slate-800/80 p-3">
              <h3 className="text-sm font-semibold text-slate-100">
                2) Faster fossil displacement
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-300 md:text-sm">
                Climate targets require rapid coal and gas replacement. Nuclear
                avoids very high fossil emissions intensity and provides deep
                decarbonization where variable renewables alone are not sufficient.
              </p>
            </article>
            <article className="rounded-md border border-slate-700 bg-slate-800/80 p-3">
              <h3 className="text-sm font-semibold text-slate-100">
                3) Energy security and fuel resilience
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-300 md:text-sm">
                Nuclear plants store long fuel cycles on site and reduce exposure
                to short-term fuel price spikes, improving national energy security
                during geopolitical or commodity disruptions.
              </p>
            </article>
            <article className="rounded-md border border-slate-700 bg-slate-800/80 p-3">
              <h3 className="text-sm font-semibold text-slate-100">
                4) Supports next-wave electricity demand
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-300 md:text-sm">
                Electrification, AI data centers, and heavy industry are increasing
                demand for dependable power. Nuclear is one of few proven options
                that can add large low-carbon blocks to meet this growth.
              </p>
            </article>
          </div>
        </section>

        <section className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {plantImages.map((image) => (
            <figure
              key={image.alt}
              className="overflow-hidden rounded-md border border-slate-700 bg-slate-900 shadow-md"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="h-28 w-full object-cover"
              />
            </figure>
          ))}
        </section>

        <section className="mt-3 grid gap-2 lg:grid-cols-3">
          <article className="rounded-md border border-slate-800 bg-slate-900/85 p-4 shadow-md lg:col-span-2">
            <h2 className="text-lg font-semibold text-slate-100">
              Climate Impact: Carbon Not Emitted
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              A widely cited estimate from international energy agencies places
              total avoided emissions from nuclear generation at roughly{" "}
              <span className="font-semibold text-cyan-200">70 gigatonnes of CO2</span>{" "}
              since 1970. This estimate compares observed nuclear generation
              against likely fossil-fuel alternatives in each period.
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              In practical terms, that avoided carbon is on the order of multiple
              years of present-day global energy-related emissions. Nuclear's
              climate value is strongest when it displaces coal and gas on a
              system scale.
            </p>
          </article>

          <aside className="rounded-md border border-slate-800 bg-slate-900/85 p-4 shadow-md">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-cyan-300">
              Why It Matters
            </h3>
            <ul className="mt-2 space-y-2 text-xs text-slate-300 md:text-sm">
              <li>High reliability: operates day and night in all seasons.</li>
              <li>Very low lifecycle emissions per unit of electricity.</li>
              <li>Complements renewables by stabilizing grid supply.</li>
              <li>Supports industrial electrification and clean hydrogen.</li>
            </ul>
          </aside>
        </section>

        <section className="mt-3 overflow-hidden rounded-md border border-slate-800 bg-slate-900/85 shadow-md">
          <div className="border-b border-slate-800 bg-slate-900 px-4 py-2">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-cyan-300">
              Comparative Benchmarks
            </h2>
          </div>
          <div className="grid grid-cols-3 border-b border-slate-800 px-4 py-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            <p>Metric</p>
            <p>Nuclear</p>
            <p>Fossil Baseline</p>
          </div>
          {benchmarkRows.map((row) => (
            <div
              key={row.metric}
              className="grid grid-cols-3 border-b border-slate-800 px-4 py-2 text-xs text-slate-300 last:border-b-0"
            >
              <p className="font-medium text-slate-200">{row.metric}</p>
              <p>{row.nuclear}</p>
              <p>{row.fossil}</p>
            </div>
          ))}
        </section>

        <section className="mt-3 rounded-md border border-slate-800 bg-slate-900/85 p-4 shadow-md">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-cyan-300">
            Sources and Notes
          </h2>
          <p className="mt-2 text-xs leading-5 text-slate-300 md:text-sm">
            Figures are rounded for readability and intended as high-level
            briefing values. Typical references include IEA, IAEA, NEA, and IPCC
            lifecycle assessments. For policy or investment use, replace these
            with a cited dataset and date-specific methodology.
          </p>
        </section>
      </main>
    </div>
  );
}
