// Shared facts for metadata, structured data, crawler files, and social images.
// Only the directory homepage is intended to be indexed on this host.
export const seoConfig = Object.freeze({
  siteName: "subdomain.wtf",
  siteUrl: "https://subdomain.wtf/",
  title: "AI Apps, Developer Tools & Projects | subdomain.wtf",
  language: "en",
  locale: "en_US",
  robots: "max-image-preview:large",
  creator: {
    name: "Rishabh Bothra",
    email: "07rishabhjain@gmail.com",
    url: "https://www.bothrarishabh.com/",
    sameAs: ["https://github.com/07rjain"],
  },
  socialImage: {
    path: "/social-card.png",
    width: 1200,
    height: 630,
    type: "image/png",
  },
  description(projectCount) {
    return `Explore ${projectCount} apps and side projects by Rishabh: AI assistants, developer tools, notes, browser utilities, and creative experiments. Find your next useful tool.`;
  },
  imageAlt(projectCount) {
    return `subdomain.wtf: Curiosity, shipped. ${projectCount} apps, tools, and side projects by Rishabh.`;
  },
});

export function createStructuredData(projects) {
  const { siteName, siteUrl, title, creator, language, socialImage } =
    seoConfig;
  const id = (fragment) => `${siteUrl}#${fragment}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": id("creator"),
        name: creator.name,
        url: creator.url,
        sameAs: creator.sameAs,
      },
      {
        "@type": "WebSite",
        "@id": id("website"),
        name: siteName,
        url: siteUrl,
        description: seoConfig.description(projects.length),
        inLanguage: language,
        publisher: { "@id": id("creator") },
      },
      {
        "@type": "CollectionPage",
        "@id": id("webpage"),
        name: title,
        url: siteUrl,
        description: seoConfig.description(projects.length),
        inLanguage: language,
        isPartOf: { "@id": id("website") },
        author: { "@id": id("creator") },
        mainEntity: { "@id": id("projects") },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: new URL(socialImage.path, siteUrl).href,
          width: socialImage.width,
          height: socialImage.height,
          caption: seoConfig.imageAlt(projects.length),
        },
      },
      {
        "@type": "ItemList",
        "@id": id("projects"),
        name: "Rishabh’s apps, tools, and side projects",
        numberOfItems: projects.length,
        itemListOrder: "https://schema.org/ItemListUnordered",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "WebSite",
            name: project.name,
            url: project.url,
            description: project.description,
          },
        })),
      },
    ],
  };
}
