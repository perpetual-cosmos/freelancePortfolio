"use client";

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

/*
  /for-agencies
  Built for the growth engine, Phase 0 item 1. Source of truth for the copy is
  09-growth/engine/THEUNIPICK-GROWTH-PLAYBOOK.md in the office folder.

  Copy rules that apply to this page and must survive any edit:
    - no prices, rates or discounts anywhere
    - no client names, logos or testimonials
    - no statistic without a named source
    - no availability or capacity commitment
*/

type Section = { num: string; title: string };

const stack: { title: string; body: string }[] = [
  {
    title: 'Web applications',
    body: 'TypeScript, React, Next.js on the front. Node and Postgres behind it, usually on Supabase. Server-rendered marketing sites through to signed-in product work.',
  },
  {
    title: 'Internal operations software',
    body: 'Case and claims workflows, role-based access, approval chains, audit history, and the unglamorous admin screens that decide whether staff actually use the thing.',
  },
  {
    title: 'Document generation',
    body: 'Generating DOCX and PDF from structured data, including templated legal and policy documents, non-Latin scripts, and the font and encoding problems that come with them.',
  },
  {
    title: 'Desktop delivery',
    body: 'Electron applications packaged and installed on office machines, with build configuration, update paths and device-level access controls.',
  },
  {
    title: 'Integrations',
    body: 'Webhooks, third party APIs, background jobs, and making retried and duplicated deliveries safe to process more than once.',
  },
  {
    title: 'AI features that earn their place',
    body: "Retrieval over a client's own documents, drafting and extraction. Scoped so that a wrong answer is visible and recoverable rather than silently shipped to a customer.",
  },
];

const fears: { q: string; a: string }[] = [
  {
    q: '"He disappears halfway through."',
    a: 'Everything lives in your repository, your hosting account and your issue tracker from day one. Nothing of consequence exists only on my machine. If I vanish tomorrow, the next engineer picks up a repository with history, tests and a written handover note, not an archaeology project.',
  },
  {
    q: '"Every question costs a day."',
    a: 'India is UTC+5:30. My working evening sits on top of the UK afternoon and the US Eastern morning, so there is genuine same-day overlap in both markets. The exact overlap hours go in the written scope before anything starts, so you are not relying on my goodwill at 11pm. The arithmetic is in the table below.',
  },
  {
    q: '"Managing him costs more than doing it myself."',
    a: 'Before I start, I write the scope back to you in my own words, including what I think is out of scope and what I think is risky. If I cannot write it, it is not scoped yet and we fix that before anyone spends money. After that, a short written update at the end of each working day, so you are never asking where things are.',
  },
  {
    q: '"We will rewrite it after he leaves."',
    a: 'Typed code, tests on the parts where a bug costs money, and pull requests small enough that your lead can actually review them instead of rubber-stamping a 4,000 line diff. If your team has a house style, I follow yours and not mine. Read the teardown linked in section 07 and judge the standard for yourself.',
  },
];

const clocks: { ist: string; london: string; newYork: string; use: string }[] = [
  { ist: '14:30', london: '09:00', newYork: '04:00', use: 'UK stand-up' },
  { ist: '17:00', london: '11:30', newYork: '06:30', use: 'UK mid-morning review' },
  {
    ist: '21:30',
    london: '16:00',
    newYork: '11:00',
    use: 'Best overlap: UK late afternoon, US east coast late morning',
  },
  { ist: '23:30', london: '18:00', newYork: '13:00', use: 'US afternoon, end of the UK day' },
];

const steps: { lead: string; body: string }[] = [
  {
    lead: 'A call, no charge.',
    body: 'Thirty minutes on what the client needs, what your team already has, and whether this is work I should be doing at all. If it is not, I will say so, and that costs you nothing.',
  },
  {
    lead: 'A written scope.',
    body: 'I send back what I understood: deliverables, what is explicitly excluded, the risks I can see, the overlap hours, and who reviews the work on your side. Nothing starts until you have agreed that document.',
  },
  {
    lead: 'A first slice, paid and small.',
    body: 'The first piece of work is deliberately small enough that if it goes badly you have lost a few days and not a quarter. Judge the real thing rather than a portfolio.',
  },
  {
    lead: 'A weekly rhythm.',
    body: 'Pull requests sized for review, a written update at the end of each working day, and one call a week at an hour that is civilised for you.',
  },
  {
    lead: 'Handover, written as we go.',
    body: 'Setup, architecture decisions and known rough edges go into the repository while the work happens, not in a document assembled the week I leave.',
  },
];

const exitTerms: string[] = [
  'Notice period is whatever we wrote in the scope, in both directions, and it is in the scope precisely so neither of us has to negotiate it while annoyed.',
  'There is nothing to hand back, because everything was already yours: your repository, your hosting, your database, your domain registrar.',
  'I remove my own access, confirm in writing what I removed, and tell you anything still pointing at a credential of mine.',
  'No retainer that renews unless somebody cancels it. If you stop sending work, the engagement stops.',
  'You own the code outright, assigned in writing. There is no licence, no trailing fee and no part of the system I keep hold of.',
];

const notOnThisPage: { lead: string; body: string }[] = [
  {
    lead: 'No client logos.',
    body: 'Most of my work is under a confidentiality agreement. An agency that puts its clients\u2019 logos up without asking will do the same with yours.',
  },
  {
    lead: 'No testimonials from people you cannot contact.',
    body: 'A quote attributed to "Director, leading agency" is worth nothing, so there are none here. Ask me on the call and I will arrange a real reference.',
  },
  {
    lead: 'No statistics I cannot show you the source of.',
    body: 'No percentage uplifts, no client counts, no revenue figures.',
  },
  {
    lead: 'No prices on this page.',
    body: 'Not a sales tactic. The number depends on scope, and I would rather quote you something honest than anchor you to something invented.',
  },
];

function SectionHead({ num, title }: Section) {
  return (
    <>
      <span className="inline-block border-t-2 border-primary pt-2.5 mb-3.5 font-display text-[0.78rem] font-bold tracking-[0.12em] text-primary">
        {num}
      </span>
      <h2 className="mb-3.5 font-display text-[clamp(1.4rem,3.4vw,1.75rem)] font-bold tracking-tight text-on-surface text-balance">
        {title}
      </h2>
    </>
  );
}

export default function ForAgenciesClient() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="mx-auto max-w-[760px] px-5 sm:px-8 pt-28 sm:pt-32 pb-20 text-[17px] leading-[1.62] text-on-surface">
        {/* Masthead */}
        <header>
          <p className="mb-5 text-[0.74rem] font-bold uppercase tracking-[0.16em] text-on-surface-muted">
            TheUniPick Studio
          </p>
          <h1 className="mb-5 font-display text-[clamp(2.1rem,6vw,3.1rem)] font-extrabold leading-[1.08] tracking-tight text-on-surface text-balance">
            Overflow engineering for agencies
          </h1>
          <p className="mb-7 max-w-[60ch] text-[1.14rem] text-on-surface-variant">
            You have the client. You are short a pair of hands that can be trusted with the hard
            part. This page says exactly who I am, how I work, and how you get rid of me cleanly if
            it is not working.
          </p>
          <p className="border-t border-[rgba(15,23,42,0.10)] pt-4 text-[0.93rem] text-on-surface-muted">
            Tarun Singh, software engineer, Kanpur, India. Trading as TheUniPick Studio, a sole
            proprietorship, not a limited company.
          </p>
        </header>

        {/* 01 */}
        <section className="pt-11">
          <SectionHead num="01" title="Who you would actually be working with" />
          <p className="mb-4 max-w-[65ch]">
            One engineer. Me. There is no bench behind this page, no account manager, and no pool of
            juniors your work quietly gets handed to. When you brief me, the person who writes the
            code heard the brief.
          </p>
          <p className="mb-4 max-w-[65ch]">
            That cuts both ways, and you should know which way before you start. A single engineer
            gives you continuity and no telephone game. A single engineer is also a single point of
            failure, and the way to manage that is to keep the work in your repository and your
            infrastructure from the first commit, which is how I set every engagement up anyway. See
            section 06.
          </p>
        </section>

        {/* 02 */}
        <section className="pt-11">
          <SectionHead num="02" title="What I build" />
          <div className="mb-2 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-x-8">
            {stack.map((item) => (
              <div key={item.title}>
                <h3 className="mb-1.5 font-display text-[1.04rem] font-bold text-on-surface">
                  {item.title}
                </h3>
                <p className="text-[0.95rem] text-on-surface-variant">{item.body}</p>
              </div>
            ))}
          </div>

          <h3 className="mb-1.5 mt-7 font-display text-[1.04rem] font-bold text-on-surface">
            Where my experience will not help you
          </h3>
          <p className="max-w-[65ch]">
            My payments work is on Indian rails: Razorpay, e-NACH and UPI AutoPay. If your client is
            on Stripe or UK Direct Debit, treat that experience as transferable reasoning about
            mandates, retries and reconciliation, not as experience with your gateway. I will say so
            on the call rather than let you discover it in week three.
          </p>
        </section>

        {/* 03 */}
        <section className="pt-11">
          <SectionHead num="03" title="The four things that go wrong with a contractor abroad" />
          <p className="mb-5 max-w-[65ch]">
            These are the reasons an agency does not hire someone like me. Each one has a real
            answer or it does not, so here are mine.
          </p>
          <div className="space-y-5">
            {fears.map((f, i) => (
              <div
                key={f.q}
                className={i === 0 ? '' : 'border-t border-[rgba(15,23,42,0.06)] pt-5'}
              >
                <p className="mb-1.5 font-display text-[1.04rem] font-bold text-on-surface">
                  {f.q}
                </p>
                <p className="max-w-[65ch] text-on-surface-variant">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 04 */}
        <section className="pt-11">
          <SectionHead num="04" title="Time zone, in numbers" />
          <p className="mb-4 max-w-[65ch]">
            India does not change clocks, so this arithmetic holds all year. Your side of it moves
            with daylight saving.
          </p>
          <div className="mb-4 overflow-x-auto">
            <table className="w-full min-w-[460px] border-collapse text-[0.95rem]">
              <thead>
                <tr>
                  {['My time (IST)', 'London (GMT)', 'New York (EST)', 'What it is good for'].map(
                    (h) => (
                      <th
                        key={h}
                        className="border-b border-[rgba(15,23,42,0.10)] py-2.5 pr-3.5 text-left font-display text-[0.74rem] font-bold uppercase tracking-[0.1em] text-on-surface-muted"
                      >
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {clocks.map((row) => (
                  <tr key={row.ist}>
                    <td className="border-b border-[rgba(15,23,42,0.06)] py-2.5 pr-3.5 align-top tabular-nums whitespace-nowrap">
                      {row.ist}
                    </td>
                    <td className="border-b border-[rgba(15,23,42,0.06)] py-2.5 pr-3.5 align-top tabular-nums whitespace-nowrap">
                      {row.london}
                    </td>
                    <td className="border-b border-[rgba(15,23,42,0.06)] py-2.5 pr-3.5 align-top tabular-nums whitespace-nowrap">
                      {row.newYork}
                    </td>
                    <td className="border-b border-[rgba(15,23,42,0.06)] py-2.5 pr-3.5 align-top text-on-surface-variant">
                      {row.use}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mb-4 max-w-[65ch]">
            Both the UK and the US east coast move their clocks and India does not, so when London
            is on BST and New York on EDT, subtract one hour from the IST column to reach the same
            local time on your side. The UK and the US also switch on different dates, which leaves
            a few weeks each spring and autumn when the two right-hand columns are an hour apart
            from each other.
          </p>
          <p className="max-w-[65ch]">
            Calls are booked in your time zone and I do the conversion, because the person who gets
            it wrong should be the one being paid to get it right.
          </p>
        </section>

        {/* 05 */}
        <section className="pt-11">
          <SectionHead num="05" title="How an engagement runs" />
          <ol className="max-w-[65ch] list-none space-y-4 p-0">
            {steps.map((s, i) => (
              <li key={s.lead} className="relative pl-11">
                <span className="absolute left-0 top-0.5 grid h-7 w-7 place-items-center rounded-full border border-[rgba(15,23,42,0.10)] font-display text-[0.85rem] font-bold tabular-nums text-primary">
                  {i + 1}
                </span>
                <b className="font-display">{s.lead}</b> {s.body}
              </li>
            ))}
          </ol>
        </section>

        {/* 06 */}
        <section className="pt-11">
          <SectionHead num="06" title="How you stop" />
          <p className="mb-4 max-w-[65ch]">
            Any agency that has been burned reads this section first, so it is not buried at the
            bottom.
          </p>
          <ul className="max-w-[65ch] list-disc space-y-2 pl-5">
            {exitTerms.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        {/* 07 */}
        <section className="pt-11">
          <SectionHead num="07" title="What I will not put on this page" />
          <div className="mb-4 rounded border border-[rgba(15,23,42,0.10)] border-l-[3px] border-l-primary bg-surface px-6 py-5">
            <ul className="list-disc space-y-2 pl-5">
              {notOnThisPage.map((n) => (
                <li key={n.lead}>
                  <strong className="font-bold">{n.lead}</strong> {n.body}
                </li>
              ))}
            </ul>
          </div>
          <p className="mb-3 max-w-[65ch]">What I will show you is code and reasoning instead.</p>
          <ul className="mb-4 max-w-[65ch] list-disc space-y-2 pl-5">
            <li>
              <Link
                className="text-primary underline underline-offset-[3px]"
                href="/blog/row-filter-is-not-the-field-filter"
              >
                The row filter is not the field filter
              </Link>
              . Three access-control bugs in Postgres that pass code review, each shown failing and
              then fixed, with a script you can run against your own database.
            </li>
          </ul>
          <p className="max-w-[65ch]">
            More teardowns and the open source tools I maintain get linked here as each one is
            published.
          </p>
        </section>

        {/* 08 */}
        <section className="pt-11">
          <SectionHead num="08" title="Getting started" />
          <p className="mb-4 max-w-[65ch]">
            Send a paragraph about the work and the deadline you are up against. You will get a
            straight answer about whether it is a fit, including when it is not.
          </p>
          <div className="mb-4 flex flex-wrap gap-x-7 gap-y-2.5 text-[1.02rem]">
            <div className="min-w-0">
              <span className="block text-[0.72rem] font-bold uppercase tracking-[0.12em] text-on-surface-muted">
                Email
              </span>
              <a className="break-words text-primary underline underline-offset-[3px]" href="mailto:tarun@theunipick.com">
                tarun@theunipick.com
              </a>
            </div>
            <div className="min-w-0">
              <span className="block text-[0.72rem] font-bold uppercase tracking-[0.12em] text-on-surface-muted">
                LinkedIn
              </span>
              <a
                className="break-words text-primary underline underline-offset-[3px]"
                href="https://www.linkedin.com/in/tarunsingh241/"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/tarunsingh241
              </a>
            </div>
            <div className="min-w-0">
              <span className="block text-[0.72rem] font-bold uppercase tracking-[0.12em] text-on-surface-muted">
                Contact form
              </span>
              <Link className="break-words text-primary underline underline-offset-[3px]" href="/contact">
                theunipick.com/contact
              </Link>
            </div>
          </div>
        </section>

        <div className="mt-14 border-t border-[rgba(15,23,42,0.10)] pt-5 text-[0.88rem] text-on-surface-muted">
          <p className="mb-2">
            TheUniPick Studio is the trading name of a sole proprietorship run by Tarun Singh in
            Kanpur, Uttar Pradesh, India. It is not a registered company.
          </p>
          <p>
            The working practices described on this page are the default terms I propose. What binds
            either of us is the written scope we both agree before work starts.
          </p>
        </div>
      </div>

      <Footer />
    </main>
  );
}
