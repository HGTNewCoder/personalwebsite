import type { Metadata } from "next";
import { Instrument_Serif, Mona_Sans } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { resume } from "@/data/resume";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const monaSans = Mona_Sans({
  variable: "--font-mona",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${resume.name} — ${resume.title}`,
  description: resume.tagline,
  openGraph: {
    title: `${resume.name} — ${resume.title}`,
    description: resume.tagline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${monaSans.variable} h-full`}
    >
      <body className="min-h-full bg-background text-foreground antialiased">
        <MotionProvider>
          <Navbar />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
