import { Container } from "@/components/Container";

const contactLinks = [
  { label: "Email", href: "mailto:szaval314@gmail.com" },
  { label: "LinkedIn", href: "https://linkedin.com/in/sergiozavala1" },
  { label: "GitHub", href: "https://github.com/sezavala" },
];

export function Footer() {
  return (
    <footer id="contact" className="mt-16 border-t border-zinc-200 py-12">
      <Container>
        {/* Stacked on phones, two columns from md: up. */}
        <div className="grid gap-10 md:grid-cols-2">
          {/* Left side: education */}
          <div>
            <h2 className="text-lg font-semibold">Education</h2>
            <ul className="mt-4 space-y-4">
              <li>
                <p className="font-medium">Georgia Tech</p>
                <p className="text-sm text-zinc-600">
                  M.S. Computer Science (Computational Perception & Robotics)
                </p>
                <p className="text-sm text-zinc-500">Starting Jan 2027</p>
              </li>
              <li>
                <p className="font-medium">CSU Monterey Bay</p>
                <p className="text-sm text-zinc-600">
                  B.S. Computer Science, Magna Cum Laude
                </p>
                <p className="text-sm text-zinc-500">May 2026</p>
              </li>
            </ul>
          </div>

          {/* Right side: contact */}
          <div>
            <h2 className="text-lg font-semibold">Contact</h2>
            <p className="mt-4 text-zinc-600">
              Open to conversations about robotics, perception, and software
              roles. The fastest way to reach me is email.
            </p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={
                      link.href.startsWith("http") || link.href.endsWith(".pdf")
                        ? "_blank"
                        : undefined
                    }
                    rel="noopener noreferrer"
                    className="inline-block rounded-full border border-zinc-300 px-4 py-1.5 text-sm hover:border-zinc-900 hover:bg-zinc-900 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom: copyright */}
        <p className="mt-12 text-center text-sm text-zinc-500">
          &copy; 2026 Sergio Zavala
        </p>
      </Container>
    </footer>
  );
}
