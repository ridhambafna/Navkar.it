import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { FlagsProvider } from "@/context/FlagsContext";
import { ThemeProvider } from "@/context/ThemeContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Navkar.it — Premium IT Agency | Websites, Apps & AI Solutions",
  description:
    "Navkar.it is a premium IT agency building futuristic websites, mobile apps, AI systems, SaaS platforms, and custom software for modern businesses. Based in India, serving globally.",
  keywords: [
    "IT agency India", "web development", "mobile app development", "AI solutions",
    "SaaS development", "custom software", "UI UX design", "ecommerce development",
    "startup MVP", "business automation", "digital transformation", "Navkar.it",
  ],
  authors: [{ name: "Navkar.it", url: "https://navkar.it" }],
  creator: "Navkar.it",
  publisher: "Navkar.it",
  openGraph: {
    title: "Navkar.it — Premium IT Agency | Websites, Apps & AI",
    description: "Build futuristic digital products with Navkar.it. Websites, apps, AI, SaaS — crafted to perfection.",
    type: "website",
    siteName: "Navkar.it",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Navkar.it — Premium IT Agency",
    description: "Futuristic websites, apps, AI solutions. Premium quality. Built for scale.",
    creator: "@navkarit",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://navkar.it" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080808" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} dark`} suppressHydrationWarning>
      <head>
        {/* Prevent flash of wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var t = localStorage.getItem('navkar_theme');
                var preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                var theme = t || preferred;
                document.documentElement.classList.remove('dark','light');
                document.documentElement.classList.add(theme);
              } catch(e) {}
            `,
          }}
        />
      </head>
      <body className="antialiased transition-colors duration-300">
        <ThemeProvider>
          <FlagsProvider>{children}</FlagsProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
