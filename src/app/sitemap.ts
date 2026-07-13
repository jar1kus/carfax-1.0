import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://example.com";

  return [
    {
      url: `${baseUrl}/`,
      priority: 1,
    },
    {
      url: `${baseUrl}/dashboard`,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/admin`,
      priority: 0.4,
    },
  ];
}
