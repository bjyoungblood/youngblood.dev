import type { ReactNode } from 'react';

import { education, experience, focus, links, type Job } from './resume';

const SectionTitle = ({ children }: { children: ReactNode }) => (
  <h2 className="mb-6 border-b border-line pb-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">
    {children}
  </h2>
);

const Entry = ({ job }: { job: Job }) => (
  <article className="avoid-break">
    <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
      <h3 className="text-lg font-semibold">
        <span className="text-accent">{job.organization}</span>
        <span className="text-muted"> / </span>
        {job.position}
      </h3>
      <p className="font-mono text-xs text-muted">
        {job.start} – {job.end}
      </p>
    </header>
    <ul className="mt-3 space-y-2 text-[0.95rem] leading-relaxed">
      {job.highlights.map((h, i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden className="select-none font-mono text-muted">
            -
          </span>
          <span className="[&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4">
            {h}
          </span>
        </li>
      ))}
    </ul>
  </article>
);

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 sm:py-24 print:py-0">
      <header className="mb-16 print:mb-8">
        <p className="mb-4 font-mono text-sm text-muted">
          <span className="text-accent">$</span> whoami
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl print:text-4xl">
          Ben Youngblood
        </h1>
        <p className="mt-2 font-mono text-lg text-accent">
          Hardware &amp; Embedded Software Leader
          <span className="no-print ml-1 inline-block h-5 w-2.5 translate-y-1 animate-pulse bg-accent" />
        </p>
        <ul className="mt-6 flex flex-wrap gap-2 font-mono text-xs">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="inline-block rounded border border-line bg-chip px-3 py-1.5 transition-colors hover:border-accent hover:text-accent"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </header>

      <section className="mb-14">
        <SectionTitle>About</SectionTitle>
        <p className="text-xl leading-snug text-accent">
          Hardware and embedded software leader with a passion for quality,
          reliability, and usability.
        </p>
        <p className="mt-4 leading-relaxed">
          Extensive experience designing, building, certifying, and shipping
          connected devices, from firmware and wireless protocols (Matter,
          Thread, Z-Wave) to the cloud services that manage them. Previously
          built and led teams delivering web and mobile products. Strengths also
          include team development and clear written and verbal communication.
        </p>
      </section>

      <section className="mb-14 avoid-break">
        <SectionTitle>Focus</SectionTitle>
        <dl className="space-y-3 font-mono text-sm">
          {focus.map((f) => (
            <div
              key={f.label}
              className="grid grid-cols-[6rem_1fr] gap-x-4 gap-y-1"
            >
              <dt className="text-muted">{f.label}</dt>
              <dd className="flex flex-wrap gap-2">
                {f.items.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-line bg-chip px-2 py-0.5"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mb-14">
        <SectionTitle>Experience</SectionTitle>
        <div className="space-y-10 border-l border-line pl-6 sm:pl-8">
          {experience.map((job) => (
            <Entry key={job.organization} job={job} />
          ))}
        </div>
      </section>

      <section>
        <SectionTitle>Education</SectionTitle>
        <div className="border-l border-line pl-6 sm:pl-8">
          <Entry job={education} />
        </div>
      </section>
    </main>
  );
}
