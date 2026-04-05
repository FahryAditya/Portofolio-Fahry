export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://fahryaditya.dev/sitemap.xml",
    host: "https://fahryaditya.dev",
  };
}
