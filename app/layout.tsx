import type { Metadata } from "next";
import { Geist, Geist_Mono,Heebo  } from "next/font/google";
import { isProduction, siteUrl } from "./lib/site";
import "./globals.css";


const heebo = Heebo({ subsets: ["hebrew"], weight: ["300", "400", "600", "700"] });



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "רפי דלתות פנים | מכירה, התקנה ושיפוץ";
const description =
  "רפי דלתות פנים מציע מכירה, התקנה ושיפוץ של דלתות פנים במרכז הארץ, כולל דלתות חדשות ודלתות עודפים. צרו קשר לקבלת הצעת מחיר.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  robots: isProduction ? undefined : { index: false, follow: false },
  openGraph: {
    type: "website",
    url: "/",
    locale: "he_IL",
    siteName: "רפי דלתות פנים",
    title,
    description,
    images: [{ url: "/images/20240613131717.685.png", alt: "דלת פנים לבנה" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" className="scroll-smooth"> 
      <body className={heebo.className}>{children}</body>
    </html>
  );
}

