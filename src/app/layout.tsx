import { Inter } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { PipiuAppProvider } from "@pipiu/next/navigation";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/site";
import SoundToggle from "../../public/components/sound/SoundToggle";
import NavBar from "../../public/components/NavBar";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Asher Basco — Web Developer & IT Student",
    template: "%s | Asher Basco",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Asher Basco",
    "web developer",
    "frontend developer",
    "React",
    "Next.js",
    "TypeScript",
    "PHP",
    "Java",
    "portfolio",
  ],
  authors: [{ name: "Asher Basco", url: SITE_URL }],
  creator: "Asher Basco",
  publisher: "Asher Basco",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: "Asher Basco — Web Developer & IT Student",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Asher Basco — Web Developer & IT Student",
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/Black.ico",
  },
};

const inter = Inter({ subsets: ["latin"] });

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Asher Basco",
      url: SITE_URL,
      jobTitle: "Web Developer & IT Student",
      description: SITE_DESCRIPTION,
      knowsAbout: [
        "Web Development",
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "PHP",
        "Java",
        "MySQL",
        "Tailwind CSS",
      ],
      sameAs: [
        "https://www.linkedin.com/in/asher-basco-370bb828a/",
        "https://github.com/AsherDoesTechs",
        "https://www.upwork.com/freelancers/~010189161a74fdfe22",
      ],
      image: `${SITE_URL}/img/Asher_Basco.jpg`,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Asher Basco — Personal Portfolio",
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} bg-gradient-to-b from-gray-50 via-white to-gray-50 text-gray-900`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-black focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <PipiuAppProvider
          defaults={{
            volume: 1.0,
            muted: true,
            spatial: false,
          }}
          storageKey="asher-portfolio-sound-preferences"
        >
          <NavBar />
          {children}
          <SoundToggle />
        </PipiuAppProvider>

        <Analytics />
      </body>
    </html>
  );
}
