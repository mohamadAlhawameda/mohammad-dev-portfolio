import Hero from "@/components/Hero";
import Expertise from "@/components/Expertise";
import Projects from "@/components/Projects";
import Stack from "@/components/Stack";
import OnAI from "@/components/OnAI";
import Credentials from "@/components/Credentials";
import About from "@/components/About";
import LoadTest from "@/components/LoadTest";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Expertise />
      <Projects />
      <Stack />
      <OnAI />
      <Credentials />
      <About />
      <LoadTest />
      <Contact />
    </>
  );
}
