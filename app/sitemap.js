export default function sitemap() {
  const baseUrl = "https://fahryaditya.dev";
  const lastModified = new Date("2026-04-05");

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: { id: `${baseUrl}` },
      },
    },
  ];
}
