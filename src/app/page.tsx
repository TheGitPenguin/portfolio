import Header from "@/components/header/Header";
import Projects from "@/pages/main/parts/projects/Projects";
import Summary from "@/pages/main/parts/summary/Summary";

export default function Home() {
  return (
    <>
      <Header />
      <section id="summary">
        <Summary />
      </section>
      <section id="projects">
        <Projects />
      </section>
    </>
  );
}
