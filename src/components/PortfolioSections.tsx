import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react';
import {
  ACHIEVEMENTS,
  ALL_DEPLOYED_LINKS,
  EDUCATION,
  LEADERSHIP,
  PROFILE,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  SKILLS,
  T2A_EVOLUTION,
  T2A_STACK_TABLE,
} from '../data/portfolioData';

interface PortfolioSectionsProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Circular & IoT', 'AI & Vision', 'Full-Stack'];

export const PortfolioSections: React.FC<PortfolioSectionsProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <main className="w-full">
      {/* 01. Selected Projects Directory — continues #111 canvas seamlessly */}
      <section
        id="projects-index"
        className="w-full bg-[#111111] text-white border-t border-white/10"
      >
        <div className="mx-auto max-w-[1360px] px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between pb-12 border-b border-white/12">
            <div>
              <p className="font-mono-readout text-xs text-[#2f63ff] tracking-[0.06em]">
                01. Project Index
              </p>
              <h2 className="mt-3 font-display uppercase text-4xl sm:text-6xl leading-[0.96] text-white">
                SHIPPED SYSTEMS &amp; <span className="text-[#2f63ff]">REPOS.</span>
              </h2>
            </div>

            {/* Functional category filter buttons */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter projects by category"
            >
              {CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 text-xs font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2f63ff] ${
                      active
                        ? 'bg-[#2f63ff] text-white'
                        : 'border border-white/20 text-white/70 hover:text-white hover:border-white/50'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hairline-divided project rows */}
          <div className="divide-y divide-white/12 border-b border-white/12">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group grid grid-cols-1 gap-6 py-8 md:grid-cols-12 md:items-center md:gap-8"
              >
                <div className="md:col-span-1 font-mono-readout text-xs text-white/45">
                  {project.index}
                </div>

                <div className="md:col-span-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2f63ff]"
                  >
                    <h3 className="font-display uppercase text-2xl sm:text-3xl text-white group-hover:text-[#2f63ff] transition-colors">
                      {project.title}
                    </h3>
                  </button>
                  <p className="mt-1.5 text-xs text-white/55">
                    <span>{project.category}</span>
                    <span className="mx-2" aria-hidden="true">
                      ·
                    </span>
                    <span>{project.stack.slice(0, 3).join(', ')}</span>
                  </p>
                </div>

                <div className="md:col-span-4 text-sm leading-relaxed text-white/70">
                  {project.stripDescription}
                </div>

                <div className="md:col-span-3 flex flex-wrap items-center md:justify-end gap-4 text-xs font-medium uppercase tracking-[0.08em]">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="text-white hover:text-[#2f63ff] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Details →
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#2f63ff] hover:text-white transition-colors whitespace-nowrap"
                    >
                      Live <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-white/70 hover:text-white transition-colors whitespace-nowrap"
                    >
                      GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Complete verified links directory */}
          <div className="mt-16">
            <h3 className="font-mono-readout text-xs text-white/50 uppercase tracking-[0.1em] mb-6">
              All Verified Deployments &amp; Repositories
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-white/12">
              {ALL_DEPLOYED_LINKS.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-4 py-5 pr-6 border-b border-white/12 hover:border-[#2f63ff] transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white group-hover:text-[#2f63ff] transition-colors truncate">
                      {item.label}
                    </p>
                    <p className="mt-1 text-xs text-white/45 truncate">
                      {item.group} · {item.host}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/40 group-hover:text-[#2f63ff] shrink-0 mt-0.5 transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 02. Punarnava / T2A Deep Dive — crisp #fff canvas */}
      <section id="punarnava-t2a" className="w-full bg-white text-[#111111]">
        <div className="mx-auto max-w-[1360px] px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end pb-12 border-b border-[#111111]/12">
            <div className="lg:col-span-7">
              <p className="font-mono-readout text-xs text-[#2f63ff] tracking-[0.06em]">
                02. Flagship System
              </p>
              <h2 className="mt-3 font-display uppercase text-4xl sm:text-6xl leading-[0.96] text-[#111111]">
                PUNARNAVA &amp; <span className="text-[#2f63ff]">T2A ECOSYSTEM.</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-[15px] leading-relaxed text-[#111111]/70">
              Built by Team TRISHUL (Team ID 121417) on a unified{' '}
              <strong className="font-semibold text-[#111111]">
                Collect → Verify → Value
              </strong>{' '}
              core (<span className="text-[#111111]">Segregate → Energise → Monetise</span>)
              linking temple organics, household waste, cattle dung bio-energy, and dry
              recyclables into one reward wallet.
            </p>
          </div>

          {/* 3 live streams */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#111111]/12 border-b border-[#111111]/12">
            {PROJECTS[0].subModules?.map((sub, i) => (
              <div
                key={sub.name}
                className={`py-8 ${
                  i === 0 ? 'md:pr-8' : i === 1 ? 'md:px-8' : 'md:pl-8'
                } flex flex-col justify-between gap-6`}
              >
                <div>
                  <span className="font-mono-readout text-xs text-[#2f63ff]">
                    Stream 0{i + 1}
                  </span>
                  <h3 className="mt-3 font-display uppercase text-2xl sm:text-3xl text-[#111111]">
                    {sub.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#111111]/55">
                    {sub.subtitle}
                  </p>
                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#111111]/75">
                    {sub.details.map((detail, dIdx) => (
                      <li key={dIdx}>{detail}</li>
                    ))}
                  </ul>
                </div>
                <a
                  href={sub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#2f63ff] hover:text-[#111111] transition-colors w-fit"
                >
                  Open Live Stream <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>

          {/* Verified metrics strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-10 border-b border-[#111111]/12">
            <div>
              <p className="font-display text-4xl sm:text-5xl text-[#111111] tabular-nums">
                94%
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#111111]/60">
                Segregation accuracy via YOLO camera + physical IoT sensor cross-check
              </p>
            </div>
            <div>
              <p className="font-display text-4xl sm:text-5xl text-[#111111] tabular-nums">
                19.83%
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#111111]/60">
                India’s urban waste unprocessed (1,66,096 tonnes/day, MoHUA data)
              </p>
            </div>
            <div>
              <p className="font-display text-4xl sm:text-5xl text-[#111111] tabular-nums">
                ₹1.5–3
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#111111]/60">
                Farmer payout benchmark per kg of dung (UP CNG &amp; HP schemes)
              </p>
            </div>
            <div>
              <p className="font-display text-4xl sm:text-5xl text-[#111111] tabular-nums">
                ₹900–1,800
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#111111]/60">
                Monthly LPG offset modeled for 2-cattle household (~0.7 m³ biogas/day)
              </p>
            </div>
          </div>

          {/* 2025 vs 2026 Evolution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 py-14 border-b border-[#111111]/12">
            {T2A_EVOLUTION.map((ed) => (
              <div key={ed.year}>
                <p className="font-mono-readout text-xs text-[#2f63ff]">{ed.year}</p>
                <h3 className="mt-2 text-base font-semibold text-[#111111]">
                  {ed.team}
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#111111]/72">
                  {ed.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Technical Architecture Table */}
          <div className="pt-14">
            <h3 className="font-mono-readout text-xs uppercase tracking-[0.1em] text-[#111111]/55 mb-6">
              T2A Technical Architecture &amp; Stack
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#111111]/20 text-xs uppercase tracking-[0.08em] text-[#111111]/55">
                    <th className="py-3 pr-6 font-medium">Layer</th>
                    <th className="py-3 pr-6 font-medium">Technologies &amp; Components</th>
                    <th className="py-3 font-medium">Role in T2A</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#111111]/10 text-sm">
                  {T2A_STACK_TABLE.map((row) => (
                    <tr key={row.layer}>
                      <td className="py-4 pr-6 font-semibold text-[#111111] whitespace-nowrap">
                        {row.layer}
                      </td>
                      <td className="py-4 pr-6 text-[#111111]/80">{row.tech}</td>
                      <td className="py-4 text-[#111111]/65">{row.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Skills, Achievements, Education & Leadership */}
      <section
        id="credentials"
        className="w-full bg-white text-[#111111] border-t border-[#111111]/12"
      >
        <div className="mx-auto max-w-[1360px] px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
          <div className="pb-12 border-b border-[#111111]/12">
            <p className="font-mono-readout text-xs text-[#2f63ff] tracking-[0.06em]">
              03. Resume Snapshot
            </p>
            <h2 className="mt-3 font-display uppercase text-4xl sm:text-6xl leading-[0.96] text-[#111111]">
              SKILLS, AWARDS &amp; <span className="text-[#2f63ff]">EDUCATION.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 pt-12">
            {/* Technical Skills */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#111111]/55 pb-4 border-b border-[#111111]/12">
                Technical Skills
              </h3>
              <dl className="divide-y divide-[#111111]/10">
                {SKILLS.map((skill) => (
                  <div key={skill.category} className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                    <dt className="text-sm font-semibold text-[#111111]">
                      {skill.category}
                    </dt>
                    <dd className="mt-1 sm:mt-0 sm:col-span-2 text-sm leading-relaxed text-[#111111]/75">
                      {skill.items}
                    </dd>
                  </div>
                ))}
              </dl>

              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#111111]/55 pb-4 pt-12 border-b border-[#111111]/12">
                Education
              </h3>
              <ul className="divide-y divide-[#111111]/10">
                {EDUCATION.map((edu) => (
                  <li key={edu.school} className="py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <div>
                      <p className="text-sm font-semibold text-[#111111]">{edu.school}</p>
                      <p className="text-sm text-[#111111]/70 mt-0.5">{edu.detail}</p>
                    </div>
                    <span className="font-mono-readout text-xs text-[#111111]/55 whitespace-nowrap">
                      {edu.period}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Achievements & Leadership */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#111111]/55 pb-4 border-b border-[#111111]/12">
                Achievements
              </h3>
              <ul className="divide-y divide-[#111111]/10">
                {ACHIEVEMENTS.map((item, idx) => (
                  <li key={item} className="py-4 grid grid-cols-[28px_1fr] gap-2 text-sm leading-relaxed text-[#111111]/80">
                    <span className="font-mono-readout text-xs text-[#2f63ff] pt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#111111]/55 pb-4 pt-12 border-b border-[#111111]/12">
                Leadership &amp; Certifications
              </h3>
              <ul className="divide-y divide-[#111111]/10">
                {LEADERSHIP.map((item, idx) => (
                  <li key={item} className="py-4 grid grid-cols-[28px_1fr] gap-2 text-sm leading-relaxed text-[#111111]/75">
                    <span className="font-mono-readout text-xs text-[#111111]/45 pt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-8">
                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-xs font-medium uppercase tracking-[0.08em] text-white hover:bg-[#2f63ff] transition-colors"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Download Resume PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04. Contact Footer — stark #111 */}
      <footer id="contact" className="w-full bg-[#111111] text-white">
        <div className="mx-auto max-w-[1360px] px-6 py-20 sm:px-10 lg:px-12 lg:py-24">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between pb-14 border-b border-white/12">
            <div>
              <p className="font-mono-readout text-xs text-[#2f63ff] tracking-[0.06em]">
                04. Contact
              </p>
              <h2 className="mt-3 font-display uppercase text-4xl sm:text-6xl lg:text-7xl leading-[0.95] text-white">
                LET&apos;S BUILD SOMETHING <span className="text-[#2f63ff]">USEFUL.</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#2f63ff] px-6 py-3 text-xs font-medium uppercase tracking-[0.08em] text-white hover:bg-[#2452d6] transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-xs font-medium uppercase tracking-[0.08em] text-white hover:bg-white hover:text-[#111111] transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy Email
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="pt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between text-xs font-sans-archivo text-white/60">
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-semibold text-white">{PROFILE.name}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.location}</span>
              <span aria-hidden="true">·</span>
              <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="hover:text-white transition-colors tabular-nums">
                {PROFILE.phone}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-6 uppercase tracking-[0.08em]">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors inline-flex items-center gap-1"
              >
                GitHub <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors inline-flex items-center gap-1"
              >
                LinkedIn <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors inline-flex items-center gap-1"
              >
                Resume <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
};
