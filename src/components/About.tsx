import { Container } from "./Container";

export function About() {
  return (
    <section id="about" className="py-16">
      <Container>
        <h2 className="text-2xl font-semibold text-zinc-900">About Me</h2>
        {/* space-y-4 adds the gap between paragraphs. */}
        <div className="mt-4 max-w-3xl space-y-4 text-lg leading-relaxed text-zinc-600">
          <p>
            Hey! I’m Sergio, a first-generation Latino engineer and a Computer
            Science graduate of CSU Monterey Bay. These days I work in
            agricultural robotics at Agrobotics, where I lead a field operations
            team and get to see robots doing real work outdoors every day.
          </p>
          <p>
            Before that, I was an NIH NHGRI scholar at UC Santa Cruz building
            large-scale genomics software, and I built ML systems for
            summarization and education. I’m still finding my research
            direction, but I keep coming back to perception and robot learning
            for robots that work in the real world, from farm fields to planets
            and oceans. In January I start Georgia Tech’s OMSCS in perception
            and robotics.
          </p>
          <p>
            Outside of tech, you’ll find me hiking, running, powerlifting,
            playing guitar, or behind a camera.
          </p>
        </div>
      </Container>
    </section>
  );
}
