import localFont from "next/font/local";
import "./globals.css";
import { TreePine } from "lucide-react";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});



export const metadata = {
  title: "Paharpur Rochita Hotel | Best Hotel in Paharpur",
  description:
    "Paharpur Rochita Hotel এ রয়েছে আরামদায়ক রুম, পিকনিক স্পট ও সুস্বাদু খাবার।",

  keywords: [
    "Paharpur hotel",
    "Best hotel in Paharpur",
    "Rochita Hotel",
    "Naogaon hotel",
  ],

  icons: {
    icon: "/logopaharpur.jpeg",         // browser favicon
    shortcut: "/logopaharpur.jpeg",  // old browser support
    apple: "/logopaharpur.jpeg",  // iPhone/iPad
  },

  openGraph: {
    title: "Paharpur Rochita Hotel",
    description: "Comfortable rooms & picnic facilities in Paharpur",
    url: "https://paharpurrochitahotel.com",
    siteName: "Paharpur Rochita Hotel",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "bn_BD",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
