import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "../components/BrandIcons";
import ProjectDiagram from "../components/ProjectDiagram";
import FadeContent from "../components/reactbits/FadeContent";
import GlareHover from "../components/reactbits/GlareHover";
import { projects } from "../data/projects";

function ProjectLinks({ project }) {
  if (!project.repoUrl && !project.liveUrl) return null;

  return (
    <div className="mt-5 flex flex-wrap items-center gap-4">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#EAF0FA] transition-colors hover:text-[#7DA8FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7DA8FF]"
        >
          Live demo
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      )}
      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#EAF0FA] transition-colors hover:text-[#7DA8FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7DA8FF]"
        >
          <GitHubIcon className="h-3.5 w-3.5" />
          GitHub repository
        </a>
      )}
    </div>
  );
}

function ProjectMeta({ project }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#1B3760] pt-4 font-mono text-[15px] text-[#EAF0FA] sm:text-sm">
      <span>{project.technologies.join(" · ")}</span>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-b border-[#1B3760] bg-[#06101F] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid items-end gap-6 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <h2 className="font-editorial text-4xl font-semibold tracking-tight text-[#EAF0FA] sm:text-5xl">
              Selected work
            </h2>
          </div>

          <p className="font-editorial text-lg leading-relaxed text-[#9BAEC9] sm:text-xl md:col-span-7 md:max-w-md md:justify-self-end">
            Three projects, each built to address a distinct problem in agriculture, crew health
            records, or digital safety.
          </p>
        </div>

        <div className="mt-10 space-y-20">
          {projects.map((project) => (
            <article
              key={project.id}
              className="border-t border-[#1B3760] pt-10"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-7">
                  <h3 className="font-editorial text-3xl font-semibold text-[#EAF0FA] sm:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-lg font-semibold text-[#9BAEC9] sm:text-base">
                    {project.tagline}
                  </p>

                  <dl className="mt-6 space-y-5 text-[17px] leading-relaxed text-[#EAF0FA] sm:text-base">
                    <div>
                      <dt className="font-sans text-base font-bold tracking-wide text-[#5A9CFF] sm:text-[15px]">
                        Problem
                      </dt>
                      <dd className="mt-1">{project.problem}</dd>
                    </div>
                    <div>
                      <dt className="font-sans text-base font-bold tracking-wide text-[#5A9CFF] sm:text-[15px]">
                        My contribution
                      </dt>
                      <dd className="mt-1">{project.contribution}</dd>
                    </div>
                    <div>
                      <dt className="font-sans text-base font-bold tracking-wide text-[#5A9CFF] sm:text-[15px]">
                        Implementation
                      </dt>
                      <dd className="mt-1">{project.implementation}</dd>
                    </div>
                    <div>
                      <dt className="font-sans text-base font-bold tracking-wide text-[#5A9CFF] sm:text-[15px]">
                        Lessons learned
                      </dt>
                      <dd className="mt-1">{project.lessonsLearned}</dd>
                    </div>
                  </dl>

                  <ProjectMeta project={project} />
                  <ProjectLinks project={project} />
                </div>

                <div className="lg:col-span-5 lg:self-center">
                  {project.image ? (
                    <FadeContent duration={550}>
                      <div className="relative lg:w-[120%] xl:w-[132%]">
                        <div className="transition-transform duration-500 ease-out [transform:perspective(1000px)_rotateY(-4deg)_rotateX(2deg)_rotate(-0.8deg)] hover:[transform:perspective(1200px)_rotateY(0deg)_rotateX(0deg)_rotate(0deg)] active:[transform:perspective(1200px)_rotateY(0deg)_rotateX(0deg)_rotate(0deg)] lg:[transform:perspective(1200px)_rotateY(-7deg)_rotateX(3deg)_rotate(-1deg)] motion-reduce:![transform:none]">
                          <GlareHover
                            glareColor="#7DA8FF"
                            glareOpacity={0.12}
                            glareAngle={-35}
                            glareSize={220}
                            transitionDuration={650}
                            className="rounded-xl border border-[#1B3760] bg-[#0A1930] p-1.5 shadow-2xl shadow-[#020712]/90"
                          >
                            <img
                              src={project.image}
                              alt={project.imageAlt || project.title}
                              className="w-full rounded-lg border border-[#1B3760]/60 object-cover"
                              loading="lazy"
                            />
                          </GlareHover>
                        </div>
                      </div>
                    </FadeContent>
                  ) : (
                    <div className="lg:w-[112%] xl:w-[120%]">
                      <ProjectDiagram nodes={project.nodes} />
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
