import type { MetadataRoute } from "next";
import { siteConfig, services } from "@/lib/site";
import { blogPosts } from "@/lib/blog";

const currentDate = new Date().toISOString();

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", changeFrequency: "weekly" as const, priority: 1, lastModified: currentDate },
    { path: "/services", changeFrequency: "weekly" as const, priority: 0.9, lastModified: currentDate },
    { path: "/contact", changeFrequency: "monthly" as const, priority: 0.9, lastModified: currentDate },
    { path: "/about", changeFrequency: "monthly" as const, priority: 0.7, lastModified: currentDate },
    { path: "/privacy", changeFrequency: "yearly" as const, priority: 0.2, lastModified: currentDate },
  ].map(({ path, changeFrequency, priority, lastModified }) => ({
    url: `${siteConfig.siteUrl}${path}`,
    changeFrequency,
    priority,
    lastModified,
  }));

  const servicePages = services.map((service) => ({
    url: `${siteConfig.siteUrl}/services/${service.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    lastModified: currentDate,
  }));

  const blogPages = [
    {
      url: `${siteConfig.siteUrl}/blog`,
      lastModified: blogPosts.reduce((latest, post) => post.updatedAt > latest ? post.updatedAt : latest, blogPosts[0]?.updatedAt ?? currentDate),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    ...blogPosts.map((post) => ({
      url: `${siteConfig.siteUrl}/blog/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  return [...pages, ...servicePages, ...blogPages];
}
