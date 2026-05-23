"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import Process from "@/components/sections/Process";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";

const LoadingScreen = dynamic(() => import("@/components/ui/LoadingScreen"), { ssr: false });
const ScrollProgress = dynamic(() => import("@/components/ui/ScrollProgress"), { ssr: false });
const AnimatedCursor = dynamic(() => import("@/components/ui/AnimatedCursor"), { ssr: false });
const WhatsAppButton = dynamic(() => import("@/components/ui/WhatsAppButton"), { ssr: false });
const BackToTop = dynamic(() => import("@/components/ui/BackToTop"), { ssr: false });

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <AnimatedCursor />
      <WhatsAppButton />
      <BackToTop />
      <Navbar />
      <main>
        <Hero />
        <Services />
<About />
        <Process />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
