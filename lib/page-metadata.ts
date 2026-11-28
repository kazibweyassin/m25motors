import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

const socialImage = "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&h=630&q=85";

interface CreatePageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
  tags?: string[];
  noIndex?: boolean;
  noFollow?: boolean;
}

export function createPageMetadata({
  title,
  description,
  path,
  image = socialImage,
  imageAlt,
  type = "website",
  publishedTime,
  modifiedTime,
  authors = [siteConfig.businessName],
  section,
  tags,
  noIndex = false,
  noFollow = false,
}: CreatePageMetadataOptions): Metadata {
  const shareTitle = `${title} | ${siteConfig.businessName}`;
  const url = new URL(path, siteConfig.siteUrl).toString();
  const altText = imageAlt || `${siteConfig.businessName} ${title} in ${siteConfig.location}, ${siteConfig.region}`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: { "en-GB": path },
      types: { "text/plain": "/llms.txt" },
    },
    robots: {
      index: !noIndex,
      follow: !noFollow,
      googleBot: { index: !noIndex, follow: !noFollow, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: {
      title: shareTitle,
      description,
      url,
      siteName: siteConfig.businessName,
      locale: "en_GB",
      type,
      images: [{ url: image, width: 1200, height: 630, alt: altText }],
      ...(type === "article" && {
        publishedTime,
        modifiedTime: modifiedTime ?? publishedTime,
        authors,
        section,
        tags,
      }),
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [image],
      creator: "@m25motors",
      site: "@m25motors",
    },
    other: {
      "mobile-web-app-capable": "yes",
      "apple-mobile-web-app-capable": "yes",
    },
  };
}

export function createLocalBusinessMetadata(path: string): Metadata {
  const url = new URL(path, siteConfig.siteUrl).toString();
  return {
    title: `Car Repairs & Servicing in ${siteConfig.location} | ${siteConfig.businessName}`,
    description: `Car servicing, diagnostics and repairs in ${siteConfig.location}, ${siteConfig.region}. ${siteConfig.legalName}, ${siteConfig.streetAddress}. Call or WhatsApp to book.`,
    alternates: {
      canonical: path,
      languages: { "en-GB": path },
    },
    robots: { index: true, follow: true },
    openGraph: {
      title: `${siteConfig.businessName} | Car Repairs & Servicing`,
      description: `Car servicing, vehicle diagnostics and repairs in ${siteConfig.location}, ${siteConfig.region}.`,
      url,
      siteName: siteConfig.businessName,
      locale: "en_GB",
      type: "website",
      images: [{ url: socialImage, width: 1200, height: 630, alt: `${siteConfig.businessName} car repairs in ${siteConfig.location}, ${siteConfig.region}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${siteConfig.businessName} | Car Repairs & Servicing`,
      description: `Car servicing, diagnostics and repairs in ${siteConfig.location}, ${siteConfig.region}. Call or WhatsApp ${siteConfig.businessName} to book.`,
      images: [socialImage],
      creator: "@m25motors",
      site: "@m25motors",
    },
  };
}
