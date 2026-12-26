import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: `${site.name} | Cybersecurity Consultant & Security Engineer`,
    template: `%s | ${site.name}`
  },
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.domain,
    siteName: site.name,
    title: `${site.name} | Cybersecurity Consultant & Security Engineer`,
    description: site.description
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Cyber Security Consultant`,
    description: site.description
  },
  icons: {
    icon: "/favicon.svg"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: "Cybersecurity Consultant & Security Engineer",
    description: site.description,
    url: site.domain,
    email: site.email,
    sameAs: [site.linkedin, site.github],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Riyadh",
      addressCountry: ["IN", "SA"]
    },
    knowsAbout: [
      "Penetration Testing",
      "SIEM Engineering",
      "Wazuh",
      "GRC",
      "Privileged Access Management",
      "Technical Presales",
      "Independent Cybersecurity Consulting",
      "Suricata",
      "CST CRF Compliance",
      "Cybersecurity Consulting",
      "Solution Design",
      "Microsoft 365 Security",
      "Vulnerability Management",
      "Security Architecture",
      "OWASP Top 10",
      "MITRE ATT&CK",
      "ISO 27001",
      "NCA ECC",
      "SAMA CSF"
    ]
  };

  return (
    <html lang="en">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-primary font-sans antialiased">
        <Navbar />
        <main className="relative">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
