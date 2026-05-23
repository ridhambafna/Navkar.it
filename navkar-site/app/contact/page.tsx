import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact Navkar.it — Start Your Project",
  description: "Get in touch with Navkar.it. We respond within 24 hours with a free consultation and custom project proposal.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[72px]">
        <div className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.06),transparent_60%)]" />
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10 text-center mb-4">
            <div className="badge badge-blue mx-auto w-fit mb-4">Contact Us</div>
            <h1 className="heading-display text-white">Get In Touch</h1>
          </div>
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
