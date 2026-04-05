import { Orbitron, Syne, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-orbitron",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

/* ─── SEO METADATA ─────────────────────────────── */
export const metadata = {
  metadataBase: new URL("https://fahryaditya.dev"),
  title: {
    default: "Fahry Aditya — Web & Mobile Developer | Balikpapan",
    template: "%s | Fahry Aditya",
  },
  description:
    "Fahry Aditya adalah Web & Mobile Developer dari Balikpapan, Kalimantan Timur. Spesialis React, Next.js, React Native. Passionate tentang astronomi dan bercita-cita berkontribusi di NASA.",
  keywords: [
    "Fahry Aditya",
    "Web Developer Balikpapan",
    "Mobile Developer Kalimantan",
    "React Developer Indonesia",
    "Next.js Developer",
    "React Native Developer",
    "Portfolio Developer",
    "Astronomi Indonesia",
    "Frontend Developer",
    "Full Stack Developer",
  ],
  authors: [{ name: "Fahry Aditya", url: "https://fahryaditya.dev" }],
  creator: "Fahry Aditya",
  publisher: "Fahry Aditya",
  category: "Technology",

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  /* 🔥 GOOGLE VERIFICATION SUDAH DIPASANG */
  verification: {
    google: "FHlujSH82IGMmK1J23nWpZUbzs3iDtX_FguroTnvPHI",
  },

  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://fahryaditya.dev",
    siteName: "Fahry Aditya Portfolio",
    title: "Fahry Aditya — Web & Mobile Developer",
    description:
      "Web & Mobile Developer dari Balikpapan yang passionate tentang astronomi. Membangun antarmuka modern dengan React, Next.js, dan React Native.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Fahry Aditya — Web & Mobile Developer Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Fahry Aditya — Web & Mobile Developer",
    description:
      "Web & Mobile Developer dari Balikpapan yang passionate tentang astronomi dan bercita-cita ke NASA.",
    images: ["/og-image.png"],
    creator: "@fahryaditya",
  },

  alternates: {
    canonical: "https://fahryaditya.dev",
    languages: { "id-ID": "https://fahryaditya.dev" },
  },
};

/* ─── JSON-LD STRUCTURED DATA ──────────────────── */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Fahry Aditya",
  url: "https://fahryaditya.dev",
  image: "https://fahryaditya.dev/og-image.png",
  jobTitle: "Web & Mobile Developer",
  description:
    "Web & Mobile Developer dari Balikpapan, Kalimantan Timur. Passionate tentang astronomi.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Balikpapan",
    addressRegion: "Kalimantan Timur",
    addressCountry: "ID",
  },
  sameAs: [
    "https://github.com/fahryaditya",
    "https://linkedin.com/in/fahryaditya",
    "https://instagram.com/fahry.dev",
  ],
  knowsAbout: [
    "React",
    "Next.js",
    "React Native",
    "TypeScript",
    "Node.js",
    "Astronomi",
    "Web Development",
    "Mobile Development",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${orbitron.variable} ${syne.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#05050f" />
        <meta name="color-scheme" content="dark" />

        {/* JSON-LD SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}