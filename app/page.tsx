import { Footer, Philosophy, Toolkit } from "@/components/Closing";
import { Hero } from "@/components/Hero";
import { Story } from "@/components/Story";
import { Work } from "@/components/Work";
import { links, site } from "@/content/site";
import { siteUrl } from "@/content/url";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    description: site.description,
    url: siteUrl,
    address: { "@type": "PostalAddress", addressLocality: "Bareilly", addressCountry: "IN" },
    worksFor: { "@type": "Organization", name: "BuildMVPFast" },
    sameAs: [links.linkedin, links.twitter, links.dribbble, links.behance, links.github].filter(Boolean),
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <main>
        <Story />
        <Work />
        <Toolkit />
        <Philosophy />
      </main>
      <Footer id="contact" />
    </>
  );
}
