import type { MetadataRoute } from "next";
import { getLiveTools } from "@/data/tools";
import { projectPage, projects } from "@/data/work";
import { COUNTRY_PAGES } from "@/lib/countries";
import { absoluteUrl, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "weekly", priority: 1, images: [absoluteUrl("/work/lms/admin-dashboard.jpg")] },
    ...COUNTRY_PAGES.map((c) => ({ url: absoluteUrl(`/lms/${c.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 })),
    { url: absoluteUrl("/services"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/work"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    {
      url: absoluteUrl("/work/chembridge-lms"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
      images: ["/work/lms/admin-dashboard.jpg", "/work/lms/student-dashboard.jpg", "/work/lms/student-course.jpg"].map((i) => absoluteUrl(i)),
    },
    ...projects
      .filter((p) => !p.page)
      .map((p) => ({ url: absoluteUrl(projectPage(p)), lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: absoluteUrl("/about"), lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: absoluteUrl("/contact"), lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: absoluteUrl("/privacy"), lastModified: new Date(site.privacyLastUpdated), changeFrequency: "yearly", priority: 0.3 },
  ];

  // Only live tools: "coming soon" tools have no page yet.
  const tools: MetadataRoute.Sitemap = getLiveTools().map((t) => ({
    url: absoluteUrl(`/${t.slug}`),
    lastModified: new Date(t.dateAdded),
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  return [...pages, ...tools];
}
