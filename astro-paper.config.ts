import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://michael.gardanier.dev/",
    title: "Michael Gardanier",
    description: "Software engineer. Book reviews and notes.",
    author: "Michael Gardanier",
    profile: "https://michael.gardanier.dev",
    ogImage: "default-og.jpg",
    lang: "en",
    timezone: "America/Denver",
    dir: "ltr",
  },
  posts: {
    perPage: 6,
    perIndex: 6,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
    toc: false,
  },
  socials: [
    { name: "github", url: "https://github.com/mgardanier" },
    { name: "linkedin", url: "https://www.linkedin.com/in/michael-gardanier-056635b6/" },
    { name: "mail", url: "mailto:mgardanier@gmail.com" },
  ],
  shareLinks: [],
});