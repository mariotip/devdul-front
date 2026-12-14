import { CTA } from "@/components/CTA";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { Projects } from "@/components/Projects";
import { Quote } from "@/components/Quote";
import { Services } from "@/components/Services";
import { TechStack } from "@/components/TechStack";
import { Testimonials } from "@/components/Testimonials";
import { TrustedBy } from "@/components/TrustedBy";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <div className="relative overflow-x-clip bg-night text-slate-200">
      <Header />
      <main>
        <Hero />
        <TrustedBy />
        <Services />
        <Quote />
        <TechStack />
        <Projects />
        <Process />
        <Testimonials />
        <Faq />
        <CTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
