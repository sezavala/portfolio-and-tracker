import Image from "next/image";
import { Container } from "./Container";

export function Hero() {
  return (
    // Centered column, max 64rem wide. Phones: photo stacked above text
    // (flex-col-reverse). md (768px+) and up: side by side (md:flex-row).
    <section className="py-24">
      <Container className="flex flex-col-reverse items-center gap-10 md:flex-row md:justify-between">
        {/* Text column: left-aligned, capped width so lines stay readable */}
        <div className="flex flex-col items-start text-left md:max-w-xl">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 md:text-5xl lg:text-6xl">
            Sergio Zavala
          </h1>
          <p className="mt-4 text-lg text-zinc-600 lg:text-xl">
            Software engineer working toward autonomous systems and perception.
          </p>
          {/* Focus line: small, uppercase, spaced out, muted */}
          <p className="mt-3 text-sm uppercase tracking-wide text-zinc-500">
            Agricultural robotics · Perception · Robot learning data
          </p>
          <a
            className="mt-8 inline-block rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
            href="/home/sergio_zavala_resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
          </a>
        </div>

        {/* next/image resizes and converts the photo for each screen.
            object-cover crops to fill the circle without stretching. */}
        <Image
          src="/home/sergio.jpg"
          alt="Sergio Zavala"
          width={288}
          height={288}
          priority
          className="h-56 w-56 shrink-0 rounded-full object-cover shadow-md md:h-72 md:w-72"
        />
      </Container>
    </section>
  );
}
