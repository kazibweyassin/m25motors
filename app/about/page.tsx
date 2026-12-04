import { ClipboardCheck, MessageSquareText, Wrench, ScanSearch } from "lucide-react";
import { BookingLink } from "@/components/booking-link";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { createPageMetadata } from "@/lib/page-metadata";
import { formatTownList, getBookingHref, nearbyTowns, siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: `About Our ${siteConfig.location} Garage`,
  description: `${siteConfig.legalName} is a ${siteConfig.location} garage for car servicing, diagnostics and repairs, working with drivers across ${siteConfig.region}.`,
  path: "/about",
});

const values = [
  {
    icon: Wrench,
    title: "Vehicle repairs",
    text: `${siteConfig.businessName} handles repair enquiries for common mechanical problems, including engine, brake, clutch and suspension concerns.`,
  },
  {
    icon: ScanSearch,
    title: "Diagnostics",
    text: "If a warning light appears or a car develops a fault, contact the garage with the symptoms and vehicle details to discuss diagnosis.",
  },
  {
    icon: MessageSquareText,
    title: "Customer communication",
    text: "Share the make, model, registration and symptoms when you enquire. The garage can then discuss the next steps for your vehicle.",
  },
  {
    icon: ClipboardCheck,
    title: "Servicing and maintenance",
    text: `Routine maintenance helps you keep on top of your car's service needs. Ask ${siteConfig.businessName} about the work required for your vehicle.`,
  },
];

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${siteConfig.siteUrl}/about#webpage`,
    name: `About ${siteConfig.businessName}`,
    description: `${siteConfig.legalName} services, diagnoses and repairs cars at ${siteConfig.streetAddress}, ${siteConfig.location} ${siteConfig.postalCode}.`,
    url: `${siteConfig.siteUrl}/about`,
    inLanguage: "en-GB",
    isPartOf: { "@id": `${siteConfig.siteUrl}/#website` },
    about: { "@id": `${siteConfig.siteUrl}/#business` },
    mainEntity: {
      "@type": "AutoRepair",
      "@id": `${siteConfig.siteUrl}/#business`,
      name: siteConfig.businessName,
      legalName: siteConfig.legalName,
      url: siteConfig.siteUrl,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.streetAddress,
        addressLocality: siteConfig.location,
        addressRegion: siteConfig.region,
        postalCode: siteConfig.postalCode,
        addressCountry: "GB",
      },
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.siteUrl },
        { "@type": "ListItem", position: 2, name: "About", item: `${siteConfig.siteUrl}/about` },
      ],
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema).replace(/</g, "\\u003c") }} />
      <SectionHeading
        as="h1"
        eyebrow="About the garage"
        title={`About ${siteConfig.businessName} in ${siteConfig.location}`}
        description={`${siteConfig.legalName} services, diagnoses and repairs cars at ${siteConfig.streetAddress}, ${siteConfig.location} ${siteConfig.postalCode}. Drivers also come from ${formatTownList(nearbyTowns)}.`}
      />

      <div className="mt-10 grid gap-4 sm:mt-16 sm:gap-6 lg:grid-cols-2">
        <Reveal>
        <div className="rounded-[1.5rem] border border-zinc-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-8">
          <h2 className="text-2xl font-black tracking-tight text-zinc-900 sm:text-3xl">Vehicle care in {siteConfig.location}</h2>
          <ul className="mt-6 space-y-4 text-base text-zinc-600">
            <li>• Car servicing and routine maintenance.</li>
            <li>• Diagnostics for warning lights and vehicle faults.</li>
            <li>• Repairs for brakes, engines, clutches and other components.</li>
            <li>• MOT preparation and repair enquiries.</li>
          </ul>
        </div>
        </Reveal>

        <Reveal delay={0.1}>
        <div className="overflow-hidden rounded-[1.5rem] border border-zinc-200 bg-zinc-900 p-5 text-white shadow-sm sm:rounded-[2rem] sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-400">Serving {siteConfig.location} and {siteConfig.region}</p>
          <p className="mt-5 text-xl leading-8 text-zinc-100">
            Tell the garage what vehicle you have, what symptoms you have noticed and when they started. {siteConfig.businessName} can discuss the appropriate next step and appointment availability.
          </p>
        </div>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-4 sm:mt-20 sm:gap-6 md:grid-cols-2 xl:grid-cols-4">
        {values.map(({ icon: Icon, title, text }, index) => (
          <Reveal key={title} delay={index * 0.07} lift>
          <div className="h-full rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-700">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900">{title}</h3>
            <p className="mt-3 text-base leading-7 text-zinc-600">{text}</p>
          </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-14 rounded-[1.5rem] border border-zinc-200 bg-white p-5 shadow-sm sm:mt-20 sm:rounded-[2rem] sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-red-700">Need a repair?</p>
            <h3 className="mt-3 text-2xl font-black tracking-tight text-zinc-900 sm:text-3xl">Tell us what the vehicle needs</h3>
          </div>
          <BookingLink href={getBookingHref()} className="w-full sm:w-auto" />
        </div>
      </div>
    </div>
  );
}
