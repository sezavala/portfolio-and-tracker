import Image from "next/image";
import { Container } from "./Container";
import { ResearchProject, researchProjects } from "@/data/research";

export function Research() {
  return (
    <section id="research" className="py-16">
      <Container>
        <h2 className="text-2xl font-semibold text-zinc-900">Research</h2>

        {/* Cards in a grid: one column on phones, two from md (768px) up. */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {researchProjects.map((project: ResearchProject) => (
            <article
              key={project.title}
              className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              {/* Card header: logo next to title. Normal flex layout here,
                  no absolute positioning needed. */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-white p-1.5">
                  <Image
                    src={project.logo}
                    alt={`${project.institution} logo`}
                    width={48}
                    height={48}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-semibold leading-snug text-zinc-900">
                    {project.title}
                  </h3>
                  <p className="text-sm text-zinc-600">{project.institution}</p>
                  <p className="text-sm text-zinc-500">
                    {project.startDate} – {project.endDate}
                  </p>
                </div>
              </div>

              {/* Research areas as small "pill" tags. */}
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.researchAreas.map((area) => (
                  <li
                    key={area}
                    className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700"
                  >
                    {area}
                  </li>
                ))}
              </ul>

              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-zinc-600">
                {project.bulletPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              {project.links && (
                <div className="mt-auto flex flex-wrap gap-4 pt-4 text-sm">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-zinc-900 underline underline-offset-4 hover:text-zinc-600"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
