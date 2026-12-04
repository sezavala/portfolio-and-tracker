import { Container } from "./Container";

export function Header() {
  return (
    <header className="py-4">
      {/* Container lines the nav up with the content below it. */}
      {/* Phones: name stacked above the links. sm (640px+): one row. */}
      <Container className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <a href="#" className="shrink-0 text-lg font-bold sm:text-xl">
          Sergio Zavala
        </a>
        <nav>
          {/* flex-wrap: on very narrow phones, links wrap instead of
              spilling off the screen. */}
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm sm:gap-6 sm:text-base">
            <li>
              <a href="#about" className="hover:underline">
                About
              </a>
            </li>
            <li>
              <a href="#experience" className="hover:underline">
                Experience
              </a>
            </li>
            <li>
              <a href="#projects" className="hover:underline">
                Projects
              </a>
            </li>
            <li>
              <a href="#research" className="hover:underline">
                Research
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:underline">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  );
}
