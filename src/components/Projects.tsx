import Image from "next/image";
import { Container } from "./Container";
import { projectDict, projects } from "@/data/projects";

export function Projects() {
  return (
    <section id="projects" className="py-16">
      <Container>
        <h2 className="text-2xl font-semibold text-zinc-900">Projects</h2>
        <p className="mt-2 text-zinc-600">
          A few things I&apos;ve built, with the results to show for them.
        </p>

        {/* 1 column on phones, 2 on tablets, 3 on laptops. */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project: projectDict) => (
            <article
              key={project.title}
              // group lets children react when the whole card is hovered.
              className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Cover: the project's image, or a dark panel with the
                  headline number when there is no image yet. */}
              <div className="relative aspect-[16/9] border-b border-zinc-200 bg-zinc-50">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`${project.title} results`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-contain p-3"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 to-zinc-700 p-6 text-center text-white">
                    <span className="text-5xl font-bold tracking-tight">
                      {project.highlight.value}
                    </span>
                    <span className="mt-2 text-sm text-zinc-300">
                      {project.highlight.label}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold text-zinc-900">
                  {project.title}
                </h3>
                <p className="text-sm text-zinc-500">{project.role}</p>

                {/* Result callout: the number, in bold, before any detail. */}
                <p className="mt-3 text-sm text-zinc-700">
                  <span className="font-bold text-emerald-600">
                    {project.highlight.value}
                  </span>{" "}
                  {project.highlight.label}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                  {project.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                {/* mt-auto pushes the links to the bottom so they line up
                    across cards of different lengths. */}
                <div className="mt-auto flex flex-wrap gap-4 pt-5 text-sm">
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
              </div>
            </article>
          ))}
        </div>

        <a
          href="https://github.com/sezavala"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block text-sm font-medium text-zinc-900 underline underline-offset-4 hover:text-zinc-600"
        >
          More on GitHub ↗
        </a>
      </Container>
    </section>
  );
}
