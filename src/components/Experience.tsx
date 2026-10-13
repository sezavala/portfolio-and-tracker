import { Container } from "./Container";

import Image from "next/image";
import { jobDict, jobs } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="py-16">
      <Container>
        <h2 className="text-2xl font-semibold text-zinc-900">Experience</h2>

        {/* Timeline: a thin line down the left (border-l). Each job sits on it. */}
        <ol className="ml-6 mt-8 border-l border-zinc-200">
          {jobs.map((job: jobDict) => (
            <li
              key={`${job.company}-${job.title}`}
              className="relative mb-10 ml-8 last:mb-0"
            >
              {/* Logo tile, pulled left with a negative margin so it sits
                  on top of the timeline line. object-contain fits wide
                  logos (like CTI's) inside the square without cropping. */}
              <div className="absolute -left-14 top-0 flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-white p-1.5 shadow-sm">
                {job.logo ? (
                  <Image
                    src={job.logo}
                    alt={`${job.company} logo`}
                    width={48}
                    height={48}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  // No logo yet: show the company's first letter instead.
                  <span className="text-lg font-semibold text-zinc-500">
                    {job.company.charAt(0)}
                  </span>
                )}
              </div>

              {/* Title on the left, dates on the right from md up;
                  stacked on phones. */}
              <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
                <h3 className="text-lg font-semibold text-zinc-900">
                  {job.title}
                </h3>
                <span className="text-sm text-zinc-500">
                  {job.startDate} – {job.endDate}
                </span>
              </div>
              <p className="text-sm font-medium text-zinc-600">
                {job.company} · {job.location}
              </p>

              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-zinc-600">
                {job.bulletPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              {/* Only render the links row when this job has links. */}
              {job.links && (
                <div className="mt-3 flex flex-wrap gap-4 text-sm">
                  {job.links.map((link) => (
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
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
