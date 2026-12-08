import type { Metadata, Viewport } from "next";
import "leaflet/dist/leaflet.css";
import "./globals.css";
import { site } from "@/data/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/sections";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.benaventeodontologia.cl";

const fullTitle = `${site.name} — ${site.professional}, ${site.role.toLowerCase()} en ${site.address.city}`;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: fullTitle,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: baseUrl,
    siteName: site.name,
    title: fullTitle,
    description: site.description,
    images: [
      {
        url: "/images/bo-atencion.jpg",
        width: 1800,
        height: 1200,
        alt: "Atención odontológica en BO Odontología",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#fafaf8",
};

// Static, server-generated structured data (no user input is interpolated).
const structuredData = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: site.name,
  description: site.description,
  url: baseUrl,
  image: `${baseUrl}/images/bo-atencion.jpg`,
  logo: `${baseUrl}/images/logo-bo.png`,
  email: site.email,
  telephone: site.phoneHref.replace("tel:", ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  founder: {
    "@type": "Person",
    name: site.professional,
    jobTitle: site.role,
  },
  sameAs: [site.instagram],
  availableService: site.treatments.map((treatment) => ({
    "@type": "MedicalProcedure",
    name: treatment.title,
    description: treatment.description,
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CL">
      <body>
        <a className="skip-link" href="#contenido">
          Saltar al contenido
        </a>
        <SiteHeader />
        <main id="contenido">{children}</main>
        <SiteFooter />
        <WhatsAppFloat />
        <script
          type="application/ld+json"
          // JSON.stringify output with "<" escaped so it cannot close the script tag.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
