import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/routes/index";
import { translations } from "@/lib/translations";

export const Route = createFileRoute("/en")({
  head: () => ({
    meta: [
      { title: translations.en.metadataTitle },
      { name: "description", content: translations.en.metadataDescription },
      { name: "author", content: "Nayha" },
      { property: "og:title", content: translations.en.metadataTitle },
      { property: "og:description", content: translations.en.metadataDescription },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: translations.en.metadataTitle },
      { name: "twitter:description", content: translations.en.metadataDescription },
    ],
    links: [
      { rel: "canonical", href: "https://nayha.lovable.app/en" },
      { rel: "alternate", hrefLang: "he", href: "https://nayha.lovable.app/" },
      { rel: "alternate", hrefLang: "en", href: "https://nayha.lovable.app/en" },
      { rel: "alternate", hrefLang: "x-default", href: "https://nayha.lovable.app/" },
    ],
  }),
  component: EnglishHome,
});

function EnglishHome() {
  return <Home language="en" />;
}
