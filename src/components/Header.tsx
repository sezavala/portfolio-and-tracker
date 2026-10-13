import { Container } from "./Container";

export function Header() {
  return (
    <header className="py-4">
      {/* Container lines the nav up with the content below it. */}
      <Container className="flex items-center justify-between gap-4">
        <a href="#" className="shrink-0 text-lg font-bold sm:text-xl">
          Sergio Zavala
        </a>
        <nav>
          {/* Smaller text and gaps on phones so all links fit at 375px. */}
          <ul className="flex gap-3 text-sm sm:gap-5 sm:text-base">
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
