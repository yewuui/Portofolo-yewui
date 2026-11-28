import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { CopyEmailButton } from "@/components/interactive/CopyEmailButton";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#041C32] via-[#04293A] to-[#064663] py-16 md:py-22"
    >
      <div
        aria-hidden="true"
        className="twilight-grid-bg pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 md:px-10 lg:px-14">
        <div className="corner-frame grid grid-cols-1 gap-8 border border-ink/25 bg-deep/90 p-5 sm:p-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-[13px] tracking-[0.14em] text-accent">
            {profile.availability}
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-[clamp(2rem,4.8vw,3.75rem)] leading-[0.98] font-black tracking-[-0.03em] text-ink"
            >
              LET&apos;S SHIP SOMETHING REAL.
            </h2>

            <div className="mt-5">
              <a
                href={`mailto:${profile.email}`}
                className="link-draw font-mono text-[16px] font-medium tracking-[-0.01em] text-ink hover:text-accent sm:font-display sm:text-[clamp(1.25rem,2.4vw,1.95rem)] sm:font-bold"
              >
                {profile.email}
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="btn-sharp btn-sharp-primary"
              >
                <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Send Email</span>
              </a>
              <CopyEmailButton variant="secondary" />
              <a
                href={profile.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sharp btn-sharp-secondary"
              >
                <FileText className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span>CV (PDF)</span>
              </a>
            </div>
          </div>

          <div className="border-t border-hairline pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <p className="mb-3 font-mono text-[13px] tracking-[0.12em] text-muted">
              SOCIALS
            </p>
            <ul className="divide-y divide-hairline border-y border-hairline">
              {profile.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[48px] items-center justify-between py-2 text-[16px] font-medium text-ink transition-colors duration-150 hover:text-accent"
                  >
                    <span>{social.label}</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[13px] text-muted group-hover:text-accent">
                      <span>{social.handle}</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
