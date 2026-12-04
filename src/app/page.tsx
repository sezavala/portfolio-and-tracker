import { About } from "@/components/About";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Experience } from "@/components/Experience";
import { Research } from "@/components/Research";
import { Footer } from "@/components/Footer";
import { Projects } from "@/components/Projects";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Research />
      <Footer />
    </>
  );
}
