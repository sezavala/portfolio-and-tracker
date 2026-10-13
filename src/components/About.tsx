import { Container } from "./Container";

export function About() {
  return (
    <section id="about" className="py-16">
      <Container>
        <h2 className="text-2xl font-semibold text-zinc-900">About Me</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-zinc-600">
          Welcome! I am a Software Engineer currently working on the field side
          of robot learning at Agrobotics, where I lead the team that collects
          demonstration data for imitation learning on teleoperated robots.
          Before that I did research on large-scale genomics software at UC
          Santa Cruz and built ML systems for summarization and vision. I’m
          still exploring my research direction; right now I’m drawn to
          perception and robot learning for robots that work in the physical
          world, from farm fields to planetary and ocean exploration. This fall
          I’m preparing for Georgia Tech’s OMSCS in perception and robotics.
        </p>
      </Container>
    </section>
  );
}
