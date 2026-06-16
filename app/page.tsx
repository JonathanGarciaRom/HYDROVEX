import Nav       from "@/components/Nav";
import Hero      from "@/components/Hero";
import StatsStrip from "@/components/StatsStrip";
import Services  from "@/components/Services";
import Process   from "@/components/Process";
import Projects  from "@/components/Projects";
import Contact   from "@/components/Contact";
import Footer    from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <StatsStrip />
        <Services />
        <Process />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
