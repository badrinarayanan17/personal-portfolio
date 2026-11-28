import Image from "next/image";
import { profile } from "@/content/profile";
import { Icon } from "@/components/Icon";
import { Terminal } from "@/components/Terminal";
import { asset } from "@/lib/asset";

const socialLabels: Record<string, string> = {
  linkedin: "LinkedIn",
  youtube: "YouTube",
  instagram: "Instagram",
  github: "GitHub",
  x: "X",
};

const socials = Object.entries(profile.socials).filter(([, url]) => url) as [string, string][];
const email = profile.contact.email;
const contactHref = email ? `mailto:${email}?subject=${encodeURIComponent("Workshop enquiry")}` : "#contact";

function SectionLabel({ n, children, dark = false, onSun = false }: { n: string; children: React.ReactNode; dark?: boolean; onSun?: boolean }) {
  return (
    <p className={`mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] ${dark ? "text-white/60" : "text-sub"}`}>
      <span className={onSun ? "text-ink" : "text-sun"}>{n}</span>
      <span className={`h-px w-10 ${dark ? "bg-white/25" : "bg-ink/20"}`} />
      {children}
    </p>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-paper/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="Home">
          <Image src={asset("/images/monogram.png")} alt="" width={40} height={40} className="h-10 w-10" priority />
          <span className="hidden font-display text-lg sm:inline">{profile.name}</span>
        </a>
        <div className="flex items-center gap-1 text-sm sm:gap-2">
          {[
            ["About", "#about"],
            ["Workshops", "#workshops"],
            ["Education", "#education"],
          ].map(([label, href]) => (
            <a key={href} href={href} className="hidden rounded-full px-3 py-2 text-sub transition hover:bg-ink/5 hover:text-ink md:inline">
              {label}
            </a>
          ))}
          <a href="#contact" className="rounded-full bg-ink px-4 py-2 font-medium text-white transition hover:bg-sun hover:text-ink">
            Book a workshop
          </a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="grain relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-14 pb-0 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:pt-20">
        <div className="rise pb-6 lg:pb-24">
          <p className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-semibold uppercase tracking-[0.18em] text-ink sm:text-sm">
            {profile.eyebrow.map((e, i) => (
              <span key={e} className="flex items-center gap-3">
                {i > 0 && <span className="text-sun">|</span>}
                {e}
              </span>
            ))}
          </p>
          <h1 className="font-display text-[clamp(2.6rem,11vw,5.4rem)] leading-[0.95] tracking-[-0.02em] uppercase lg:text-[clamp(3rem,5.6vw,5.4rem)]">
            {profile.headline.map((l) => (
              <span key={l} className="block whitespace-nowrap">
                {l}
              </span>
            ))}
          </h1>
          <div className="mt-8 min-h-[3.5rem] sm:min-h-[2rem]">
            <Terminal lines={profile.terminalLines} />
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href={contactHref} className="group inline-flex items-center gap-2 rounded-full bg-sun px-6 py-3.5 font-semibold text-ink shadow-[0_6px_0_0_#111] transition hover:translate-y-[2px] hover:shadow-[0_4px_0_0_#111]">
              Invite me for a workshop
              <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a href="#about" className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-6 py-3.5 font-semibold transition hover:border-ink">
              Who I am
            </a>
          </div>
          <p className="mt-8 flex items-center gap-2 text-sm text-sub">
            <Icon name="pin" className="h-4 w-4 text-sun" /> {profile.location}
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[420px] self-end lg:max-w-none">
          <div className="absolute inset-x-[8%] bottom-0 top-[18%] rounded-t-full bg-sun" aria-hidden />
          <div className="absolute inset-x-[8%] bottom-0 top-[18%] rounded-t-full border-2 border-ink translate-x-3 -translate-y-3" aria-hidden />
          <Image
            src={asset(profile.headshot)}
            alt={`Portrait of ${profile.name}`}
            width={900}
            height={1574}
            priority
            className="relative z-10 mx-auto w-[82%] drop-shadow-[0_20px_30px_rgba(0,0,0,0.18)]"
          />
          <div className="absolute right-[86%] bottom-[16%] z-20 hidden -rotate-6 items-end gap-1 whitespace-nowrap lg:flex">
            <span className="font-hand text-3xl text-ink">{profile.handNote}</span>
            <svg viewBox="0 0 90 50" className="h-10 w-20 text-sun" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" aria-hidden>
              <path d="M2 40 C 25 52, 55 40, 82 12" />
              <path d="M70 12 L83 10 L80 24" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const { whoIAm, whatImDoing } = profile;
  return (
    <section id="about" className="relative bg-ink text-white">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.15fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionLabel n="01" dark>
              {whoIAm.title}
            </SectionLabel>
            <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl">
              I make AI <span className="relative whitespace-nowrap text-sun">simple<svg viewBox="0 0 200 12" className="absolute -bottom-2 left-0 h-3 w-full text-sun" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden><path d="M2 9 C 60 2, 140 2, 198 7" /></svg></span>, practical
              <br /> and exciting.
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-white/75">
              {whoIAm.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              {socials.map(([k, url]) => (
                <a key={k} href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm transition hover:border-sun hover:text-sun">
                  <Icon name={k} className="h-4 w-4" /> {socialLabels[k] ?? k}
                </a>
              ))}
            </div>
          </div>

          <div>
            <SectionLabel n="02" dark>
              {whatImDoing.title}
            </SectionLabel>
            <ol className="space-y-4">
              {whatImDoing.items.map((item, i) => (
                <li key={item.title} className="group relative flex gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-sun/60 hover:bg-white/[0.06]">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sun text-ink">
                    <Icon name={item.icon} className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-white/40">{String(i + 1).padStart(2, "0")}</span>
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      {"badge" in item && item.badge && (
                        <span className="rounded-full bg-sun/15 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-sun">{item.badge}</span>
                      )}
                    </div>
                    <p className="mt-1.5 leading-relaxed text-white/65">{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function Workshops() {
  const { workshops, testimonials } = profile;
  return (
    <section id="workshops" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
      <SectionLabel n="03">Workshops</SectionLabel>
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl">AI workshops for universities</h2>
          <p className="mt-6 text-lg leading-relaxed text-sub">{workshops.intro}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {workshops.topics.map((t) => (
              <li key={t} className="rounded-full border border-ink/15 bg-white px-4 py-2 text-sm">
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-4">
          {workshops.past.map((w) => (
            <article key={w.name} className="relative overflow-hidden rounded-3xl border-2 border-ink bg-white p-7 shadow-[8px_8px_0_0_#f5b700]">
              {w.image && <Image src={asset(w.image)} alt={w.name} width={800} height={450} className="mb-5 rounded-xl object-cover" />}
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-sub">Latest workshop · {w.date}</p>
              <h3 className="mt-2 font-display text-3xl">{w.name}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-sub">
                <Icon name="pin" className="h-4 w-4" /> {w.place}
              </p>
              <p className="mt-4 leading-relaxed">{w.summary}</p>
            </article>
          ))}
          <a href={contactHref} className="flex items-center justify-between rounded-3xl bg-sun-soft p-7 transition hover:bg-sun">
            <span>
              <span className="block font-display text-2xl">Your campus next?</span>
              <span className="text-sub">Let&apos;s plan a session for your students.</span>
            </span>
            <Icon name="arrow" className="h-6 w-6" />
          </a>
        </div>
      </div>

      {testimonials.length > 0 && (
        <div className="mt-20 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.quote} className="rounded-3xl border border-ink/10 bg-white p-7">
              <Icon name="quote" className="h-7 w-7 text-sun" />
              <blockquote className="mt-4 text-lg leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="mt-5 text-sm">
                <span className="font-semibold">{t.name}</span>
                <span className="block text-sub">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="border-y border-ink/10 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:items-start">
        <div>
          <SectionLabel n="04">Education</SectionLabel>
          <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl">Where I studied</h2>
        </div>
        <div className="space-y-4">
          {profile.education.map((e) => (
            <div key={e.degree + e.school} className="flex gap-5 rounded-3xl border border-ink/10 p-7 transition hover:border-ink/30">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink text-sun">
                <Icon name="cap" className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <p className="inline-block rounded-full bg-sun-soft px-3 py-1 font-mono text-xs tracking-wide">{e.years}</p>
                <h3 className="mt-3 font-display text-2xl leading-tight sm:text-3xl">{e.degree}</h3>
                <p className="mt-1 text-sub">{e.school}</p>
                {e.note && <p className="mt-2 text-sm text-sub">{e.note}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { contact } = profile;
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-sun px-7 py-16 sm:px-14 sm:py-20">
        <div className="grain absolute inset-0 opacity-60" aria-hidden />
        <div className="relative max-w-2xl">
          <SectionLabel n="05" onSun>
            Contact
          </SectionLabel>
          <h2 className="font-display text-4xl leading-[1.02] sm:text-6xl">{contact.ctaTitle}</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/80">{contact.ctaText}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            {email ? (
              <a href={contactHref} className="inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 font-semibold text-white transition hover:-translate-y-0.5">
                <Icon name="mail" className="h-5 w-5 text-sun" /> {email}
              </a>
            ) : (
              <span className="inline-flex items-center gap-3 rounded-full border-2 border-dashed border-ink/50 px-7 py-4 font-mono text-sm">
                <Icon name="mail" className="h-5 w-5" /> add your email in content/profile.ts
              </span>
            )}
            {profile.socials.linkedin && (
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-7 py-4 font-semibold transition hover:bg-ink hover:text-white">
                <Icon name="linkedin" className="h-5 w-5" /> Message on LinkedIn
              </a>
            )}
          </div>
        </div>
        <span className="pointer-events-none absolute -right-6 -bottom-16 hidden font-display text-[16rem] leading-none text-ink/10 lg:block" aria-hidden>
          {profile.monogram}
        </span>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 pb-12 text-sm text-sub sm:flex-row sm:px-8">
      <p>
        © {profile.name} · {profile.location}
      </p>
      <div className="flex gap-2">
        {socials.map(([k, url]) => (
          <a key={k} href={url} target="_blank" rel="noreferrer" aria-label={socialLabels[k] ?? k} className="rounded-full p-2 transition hover:bg-ink hover:text-sun">
            <Icon name={k} className="h-5 w-5" />
          </a>
        ))}
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Workshops />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
