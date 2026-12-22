import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

export const sanityClient = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || "qq29b577",
  dataset: import.meta.env.VITE_SANITY_DATASET || "production",
  apiVersion: "2025-02-19",
  useCdn: true,
});

const imageBuilder = imageUrlBuilder(sanityClient);

export function sanityImage(source) {
  return source?.asset ? imageBuilder.image(source).auto("format") : null;
}

export const articleFields = `
  _id, title, "slug": slug.current, language, excerpt, publishedAt,
  readingTimeMinutes, seo, mainImage{..., asset->},
  "categories": categories[]->title,
  "author": author->{name, "slug": slug.current, image{..., asset->}},
  body[]{..., asset->}
`;

export const publishedArticlesQuery = `*[_type == "post" && defined(slug.current) && !(_id in path("drafts.**")) && !(_id in path("versions.**")) && (!defined(publishedAt) || publishedAt <= now())] | order(publishedAt desc){${articleFields}}`;

export const publishedArticleBySlugQuery = `*[_type == "post" && slug.current == $slug && !(_id in path("drafts.**")) && !(_id in path("versions.**")) && (!defined(publishedAt) || publishedAt <= now())][0]{${articleFields}}`;
