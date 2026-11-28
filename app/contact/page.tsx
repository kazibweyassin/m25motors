import { Clock3, Mail, MapPin, MessageCircleMore, PhoneCall } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { WorkshopMap } from "@/components/workshop-map";
import { createPageMetadata } from "@/lib/page-metadata";
import { getWhatsAppHref, siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: `Contact a ${siteConfig.location} Mechanic`,
  description: `Contact ${siteConfig.businessName} in ${siteConfig.location} about car servicing, diagnostics or repairs. Workshop: Timberlog Lane, ${siteConfig.postalCode}. Call or WhatsApp to arrange a visit.`,
  path: "/contact",
});

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${siteConfig.siteUrl}/contact#webpage`,
    name: `Contact ${siteConfig.businessName}`,
    description: `Contact ${siteConfig.businessName} in ${siteConfig.location} about car servicing, diagnostics or repairs.`,
    url: `${siteConfig.siteUrl}/contact`,
    inLanguage: "en-GB",
    isPartOf: { "@id": `${siteConfig.siteUrl}/#website` },
    about: { "@id": `${siteConfig.siteUrl}/#business` },
    mainEntity: {
      "@type": "AutoRepair",
      "@id": `${siteConfig.siteUrl}/#business`,
      name: siteConfig.businessName,
      url: siteConfig.siteUrl,
      telephone: siteConfig.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.streetAddress,
        addressLocality: siteConfig.location,
        addressRegion: siteConfig.region,
        postalCode: siteConfig.postalCode,
        addressCountry: "GB",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: siteConfig.phone,
        contactType: "customer service",
        areaServed: "GB",
        availableLanguage: "en-GB",
      },
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.siteUrl },
        { "@type": "ListItem", position: 2, name: "Contact", item: `${siteConfig.siteUrl}/contact` },
      ],
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema).replace(/</g, "\\u003c") }} />
          <SectionHeading
        as="h1"
        eyebrow="Contact & booking"
        title={`Talk to the ${siteConfig.location} garage`}
        description={`Send ${siteConfig.businessName} your vehicle details on WhatsApp, or call ${siteConfig.phone}. The workshop is at ${siteConfig.address}.`}
      />

      <div className="mt-8 grid gap-6 sm:mt-12 sm:gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-6">
          <div className="rounded-[1.5rem] border border-zinc-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6">
            <h3 className="text-xl font-bold text-zinc-900">Get in touch</h3>
            <ul className="mt-6 space-y-4 text-base text-zinc-600">
              {siteConfig.email ? <li className="flex items-start gap-3"><Mail className="mt-1 h-5 w-5 text-red-700" /> <a href={`mailto:${siteConfig.email}`} className="hover:text-zinc-900">{siteConfig.email}</a></li> : null}
              {siteConfig.phone ? <li className="flex items-start gap-3"><PhoneCall className="mt-1 h-5 w-5 text-red-700" /> <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`} className="hover:text-zinc-900">{siteConfig.phone}</a></li> : null}
              {getWhatsAppHref() ? <li className="flex items-start gap-3"><MessageCircleMore className="mt-1 h-5 w-5 text-[#25D366]" /> <a href={getWhatsAppHref()} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900">Chat on WhatsApp</a></li> : null}
              {siteConfig.address ? <li className="flex items-start gap-3"><MapPin className="mt-1 h-5 w-5 text-red-700" /> {siteConfig.address}</li> : null}
              {siteConfig.openingHours ? <li className="flex items-start gap-3"><Clock3 className="mt-1 h-5 w-5 text-red-700" /> {siteConfig.openingHours}</li> : null}
            </ul>
          </div>
        </div>

        <ContactForm />
      </div>

      <div className="mt-8 sm:mt-12">
        <WorkshopMap />
      </div>
    </div>
  );
}
