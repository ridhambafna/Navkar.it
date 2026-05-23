import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AboutPage from "@/components/pages/AboutPage";

export const metadata: Metadata = {
  title: "About Navkar.it — Our Story, Mission & Team",
  description: "Learn about Navkar.it — the premium IT agency built by passionate engineers and designers who believe technology should be a superpower for every business.",
};

export default function About() {
  return (
    <>
      <Navbar />
      <main className="pt-[72px]">
        <AboutPage />
      </main>
      <Footer />
    </>
  );
}
