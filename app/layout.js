import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { GlobalProvider } from "@/context/GlobalContext";
import AuthProvider from "./components/AuthProvider";
import localFont from "next/font/local";

// Self-hosted (OFL). Next 14.1's Google loader can't parse current Google Fonts URLs.
const display = localFont({
  src: "./fonts/BigShouldersDisplay-latin.woff2",
  weight: "100 900",
  variable: "--font-display",
});

const body = localFont({
  src: "./fonts/InstrumentSans-latin.woff2",
  weight: "400 600",
  variable: "--font-body",
});

export const metadata = {
  title: "Movie like",
  description: "Browse trending movies, filter by genre and keep the ones you like.",
};

export default function RootLayout({ children }) {
  return (
    <AuthProvider>
      <html lang="en" className={`${display.variable} ${body.variable}`}>
        <GlobalProvider>
          <body className="font-sans">
            <Navbar />
            <main>{children}</main>
            <Footer />
          </body>
        </GlobalProvider>
      </html>
    </AuthProvider>
  );
}
