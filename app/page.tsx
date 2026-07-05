import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Profile from "@/components/Profile";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090B11] text-white">
      <Header />
      <Hero />
      <Profile />
      <Skills />
      <Projects />
      <Education />
      <Contact />
    </main>
  );
}
