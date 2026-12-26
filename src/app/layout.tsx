import type { Metadata } from "next";
import "./globals.css";
import "./portfolio-enhancements.css";

export const metadata: Metadata = {
  title: "Syed Atiq — Software Engineer",
  description: "Syed Atiq is a software engineering student building practical products across web, mobile, Python and IoT.",
  metadataBase: new URL("https://atiq-portfolio-tau.vercel.app"),
  openGraph: { title: "Syed Atiq — Software Engineer", description: "Building useful software at the intersection of web, mobile and connected systems.", type: "website" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
