import type { Metadata } from "next";
import { Montserrat, Poppins, Luckiest_Guy } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const luckiestGuy = Luckiest_Guy({
  variable: "--font-luckiest-guy",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "DWT Websites & Software | Web Design & Software Development in Namibia",
  description: "Professional website design, custom software development, and business systems for Namibian businesses. If you can dream it, we can build it. Based in Ongwediva, serving all of Namibia.",
  keywords: ["web design Namibia", "software development Namibia", "website design Ongwediva", "custom software Namibia", "DWT Platforms", "Digital Wave Technologies", "business systems Namibia"],
  authors: [{ name: "Digital Wave Technologies" }],
  creator: "Digital Wave Technologies",
  openGraph: {
    title: "DWT Websites & Software | Web Design & Software Development in Namibia",
    description: "Professional website design, custom software development, and business systems for Namibian businesses. If you can dream it, we can build it.",
    url: "https://www.dwtplatforms.com",
    siteName: "DWT Platforms",
    locale: "en_NA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DWT Websites & Software",
    description: "Professional website design, custom software development, and business systems for Namibian businesses.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#0d4f4f" />
        <meta name="facebook-domain-verification" content="l6ups55jstm4u1d6sv7yh9yyskfh95" />
      </head>
      <body
        className={`${montserrat.variable} ${poppins.variable} ${luckiestGuy.variable} antialiased`}
        style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
