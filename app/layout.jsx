import "./globals.css";
import { Bricolage_Grotesque } from "next/font/google";
import SmoothScroll from "./components/layout/SmoothScroll";
import Navbar from "./components/layout/Navbar";
import Preloader from "./components/ui/Preloader";
import Cursor from "./components/ui/Cursor";
import ScrollProgress from "./components/ui/ScrollProgress";

const font = Bricolage_Grotesque({ subsets: ["latin"], display: "swap", variable: "--font" });

export const metadata = {
  title: "Zeeshan Junaid | Mobile, Web & Game Developer",
  description: "Portfolio of Zeeshan Junaid: mobile apps, websites and games.",
};

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={font.variable}>
      <body>
        <SmoothScroll>
          <Preloader />
          <Cursor />
          <ScrollProgress />
          <Navbar />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
