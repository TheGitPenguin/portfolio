import Footer from "@/components/footer/Footer";
import Header from "@/components/header/Header";
import Projects from "@/pages/index/parts/projects/Projects";
import Summary from "@/pages/index/parts/summary/Summary";

export default function Index() {
  return (
    <>
      <Header />
      <section id="summary">
        <Summary />
      </section>
      <section id="projects">
        <Projects />
      </section>
      <Footer />
    </>
  );
}
