"use client";

import dynamic from "next/dynamic";

const AnimatedCursor  = dynamic(() => import("@/components/ui/AnimatedCursor"),  { ssr: false });
const ScrollProgress  = dynamic(() => import("@/components/ui/ScrollProgress"),  { ssr: false });
const BackToTop       = dynamic(() => import("@/components/ui/BackToTop"),       { ssr: false });
const WhatsAppButton  = dynamic(() => import("@/components/ui/WhatsAppButton"),  { ssr: false });

export default function ServicePageExtras() {
  return (
    <>
      <AnimatedCursor />
      <ScrollProgress />
      <BackToTop />
      <WhatsAppButton />
    </>
  );
}
