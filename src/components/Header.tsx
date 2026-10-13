export function Header() {
  return (
    <header className="flex items-center justify-between p-4">
      <a href="#" className="text-xl font-bold">
        Sergio Zavala
      </a>
      <nav>
        <ul className="flex space-x-4">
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
        </ul>
      </nav>
    </header>
  );
}
