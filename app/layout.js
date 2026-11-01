import "./globals.css";
import { Bricolage_Grotesque, Atkinson_Hyperlegible, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-bricolage", display: "swap" });
const atkinson = Atkinson_Hyperlegible({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-atkinson", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-jetbrains", display: "swap" });

const description = "Vinay Surisetty: Full Stack Developer (MERN, PostgreSQL) with 3+ years of experience. Built VTMS and Digital Classroom Monitoring for 590 rural classrooms. Open to roles in Hyderabad, Bengaluru, Chennai or remote.";

export const metadata = {
  metadataBase: new URL("https://vermillion-taiyaki-85739b.netlify.app"),
  title: "Vinay Surisetty | Full Stack Developer (MERN)",
  description,
  keywords: ["Vinay Surisetty", "Full Stack Developer", "MERN Stack Developer", "React", "Node.js", "MongoDB", "PostgreSQL", "Hyderabad"],
  openGraph: {
    title: "Vinay Surisetty | Full Stack Developer (MERN)",
    description,
    type: "website",
    images: [{ url: "/assets/About/profile.jpg" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${atkinson.variable} ${jetbrains.variable}`}>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
