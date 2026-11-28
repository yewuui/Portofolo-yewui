import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { ProjectMediaViewport } from "@/components/interactive/ProjectPreviewStage";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Not Found" };
  }
  return {
    title: project.name,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIdx + 1) % projects.length];

  return (
    <article className="twilight-stage min-h-screen">
      <div className="border-b border-hairline">
        <div className="mx-auto max-w-[1320px] px-5 pt-8 pb-10 md:px-10 md:pt-12 md:pb-12">
          <Link
            href="/#work"
            className="link-draw font-mono text-[13px] text-muted hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span>BACK TO WORK</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-[13px] tracking-[0.12em] text-accent tabular">
                {project.index} · {project.category} · {project.year}
              </p>
              <h1 className="mt-2 font-display text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.02] font-extrabold tracking-[-0.03em] text-ink">
                {project.name}
              </h1>
              <p className="mt-3 max-w-[54ch] text-[18px] leading-[1.5] text-muted">
                {project.tagline}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sharp btn-sharp-primary"
                  >
                    <span>Visit Live</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                )}
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sharp btn-sharp-secondary"
                  >
                    <span>Repository</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div className="border-t border-hairline pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <dl className="space-y-4 font-mono text-[13px]">
                <div>
                  <dt className="text-muted">ROLE</dt>
                  <dd className="mt-1 font-sans text-[16px] font-medium text-ink">
                    {project.role}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">STACK</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="bg-violet px-2.5 py-0.5 text-[13px] text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Media Stage */}
      <div className="border-b border-hairline bg-deep/75">
        <div className="mx-auto max-w-[1320px] px-5 py-8 md:px-10 md:py-10">
          <div className="corner-frame border border-hairline bg-deep">
            <ProjectMediaViewport project={project} priority />
            <div className="border-t border-hairline bg-navy/40 px-4 py-2.5 font-mono text-[13px] text-muted">
              {project.media.caption}
            </div>
          </div>
        </div>
      </div>

      {/* Concise 3-block Breakdown */}
      <div className="border-b border-hairline">
        <div className="mx-auto max-w-[1320px] px-5 py-12 md:px-10 md:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <section className="border border-hairline bg-deep/75 p-5">
                  <h2 className="font-mono text-[13px] tracking-[0.12em] text-accent">
                    PROBLEM
                  </h2>
                  <p className="mt-2.5 text-[16px] leading-[1.6] text-ink">
                    {project.problem}
                  </p>
                </section>

                <section className="border border-hairline bg-deep/75 p-5">
                  <h2 className="font-mono text-[13px] tracking-[0.12em] text-accent">
                    BUILD
                  </h2>
                  <p className="mt-2.5 text-[16px] leading-[1.6] text-ink">
                    {project.solution}
                  </p>
                </section>
              </div>

              <section className="border border-hairline bg-deep/75 p-5">
                <h2 className="font-mono text-[13px] tracking-[0.12em] text-accent">
                  KEY DETAILS
                </h2>
                <ul className="mt-3 divide-y divide-hairline">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 py-3 text-[16px] leading-[1.55] text-ink"
                    >
                      <span
                        className="mt-2.5 inline-block h-1.5 w-1.5 shrink-0 bg-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="border-l-2 border-accent bg-navy/45 px-5 py-4">
                <h2 className="font-mono text-[13px] tracking-[0.12em] text-accent">
                  OUTCOME
                </h2>
                <p className="mt-1.5 text-[18px] font-medium text-ink">
                  {project.outcome}
                </p>
              </section>
            </div>

            <aside className="lg:col-span-4">
              <div className="corner-frame sticky top-24 border border-plum bg-deep/90 p-6">
                <p className="font-mono text-[13px] text-accent">
                  WORK WITH {profile.brand}
                </p>
                <p className="mt-2 text-[16px] text-muted">
                  Available for full-time roles and focused freelance builds.
                </p>
                <a
                  href={`mailto:${profile.email}?subject=Inquiry%20—%20${encodeURIComponent(project.name)}`}
                  className="btn-sharp btn-sharp-primary mt-5 w-full"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Email {profile.brand}</span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Next Project Strip */}
      <div className="bg-navy/40">
        <div className="mx-auto max-w-[1320px] px-5 py-10 md:px-10">
          <Link
            href={`/work/${nextProject.slug}`}
            className="corner-frame group flex flex-col justify-between gap-4 border border-hairline bg-deep/90 p-6 transition-colors duration-150 hover:border-accent sm:flex-row sm:items-center"
          >
            <div>
              <p className="font-mono text-[13px] text-accent tabular">
                NEXT BUILD · {nextProject.index}
              </p>
              <p className="mt-1 font-display text-[1.375rem] font-bold text-ink group-hover:text-accent">
                {nextProject.name}
              </p>
              <p className="mt-1 text-[16px] text-muted">{nextProject.tagline}</p>
            </div>
            <ArrowRight
              className="h-6 w-6 shrink-0 text-ink transition-transform duration-150 group-hover:translate-x-1 group-hover:text-accent"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
