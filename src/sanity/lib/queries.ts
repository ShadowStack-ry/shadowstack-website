import type { PortableTextBlock } from "@portabletext/types";
import type { SanityImageSource } from "@sanity/image-url";

export type PostType = "news" | "knowledge-sharing";

export type PostAuthor = {
  _id: string;
  name: string;
  bio?: string;
  avatar?: SanityImageSource;
  linkedin?: string;
  github?: string;
  lovable?: string;
};

export type PostListItem = {
  _id: string;
  title: string;
  subtitle?: string;
  slug: string;
  type: PostType;
  publishedAt: string;
  coverImage?: SanityImageSource & { alt?: string };
  authors?: Pick<PostAuthor, "_id" | "name">[];
};

export type Post = Omit<PostListItem, "authors"> & {
  body?: PortableTextBlock[];
  authors?: PostAuthor[];
};

// All published posts, newest first (blog index).
export const POSTS_QUERY = `*[_type == "blogPost" && defined(slug.current)]
  | order(publishedAt desc){
    _id, title, subtitle, "slug": slug.current, type, publishedAt, coverImage,
    "authors": authors[]->{_id, name}
  }`;

// A single post by slug (post page).
export const POST_QUERY = `*[_type == "blogPost" && slug.current == $slug][0]{
    _id, title, subtitle, "slug": slug.current, type, publishedAt, coverImage, body,
    "authors": authors[]->{_id, name, bio, avatar, linkedin, github, lovable}
  }`;

// Just the slugs (static params).
export const POST_SLUGS_QUERY = `*[_type == "blogPost" && defined(slug.current)]{
    "slug": slug.current
  }`;

export const TYPE_LABELS: Record<PostType, string> = {
  news: "News",
  "knowledge-sharing": "Knowledge Sharing",
};

// ── Segment pages ─────────────────────────────────────────────────────────
// One ShadowStack Business workshop page per customer segment and language:
// /vibe-coding-for-<segment> (English), /fi/vibe-coding-<...> (Finnish).
// Schema: src/sanity/schemaTypes/segmentPage.ts.

export type SegmentLanguage = "en" | "fi";

export type BookingQuestion =
  | { _key: string; _type: "selectQuestion"; label: string; options?: string[] }
  | { _key: string; _type: "numberQuestion"; label: string }
  | { _key: string; _type: "textQuestion"; label: string; placeholder?: string };

export type SegmentPricing = {
  singleLabel: string;
  singlePrice: number;
  seriesLabel: string;
  seriesPricePerWorkshop: number;
  seriesCount: number;
  priceUnit?: string;
  vatNote?: string;
  singleNote?: string;
  seriesTotalLabel?: string;
  seriesSavingLabel?: string;
  included?: string[];
};

export type SegmentPage = {
  _id: string;
  _updatedAt: string;
  segment: string;
  language: SegmentLanguage;
  slug: string;
  // The same page in other languages, for hreflang and the language switch.
  translations?: { language: SegmentLanguage; slug: string }[];
  contactEmail: string;
  seo?: { title?: string; description?: string };
  hero: { title: string; subtitle: string; ctaLabel: string };
  pricing: SegmentPricing;
  problem: {
    title: string;
    exampleLabel?: string;
    problemLabel?: string;
    solutionLabel?: string;
    items?: { _key: string; title: string; body: string; example: string }[];
  };
  workshop: {
    title: string;
    steps?: { _key: string; time: string; title: string; body: string }[];
  };
  hosts?: {
    title: string;
    showMoreLabel: string;
    showLessLabel: string;
    items?: {
      _key: string;
      role: string;
      bio: string;
      person: {
        name: string;
        linkedin?: string;
        avatar?: { asset?: { _ref?: string }; alt?: string; hotspot?: unknown; crop?: unknown };
      } | null;
    }[];
  };
  testimonial?: { quote?: string; credit?: string };
  faq?: {
    title: string;
    items?: { _key: string; question: string; answer: string }[];
  };
  booking: {
    title: string;
    subtitle?: string;
    emailPrompt?: string;
    fields?: BookingQuestion[];
    buildPrompt: string;
    nameLabel: string;
    emailLabel: string;
    organizationLabel: string;
    roleLabel: string;
    packageLabel: string;
    submitLabel: string;
    successTitle?: string;
    successBody?: string;
    errorMessage?: string;
    errorPrompt?: string;
  };
  navigation: {
    whyLabel: string;
    workshopLabel: string;
    faqLabel?: string;
    bookLabel: string;
    ctaLabel: string;
  };
  footer?: { location?: string; communityLabel?: string };
};

// Pages linked as translations: an English page and every page whose
// translationOf points at it.
const SEGMENT_TRANSLATIONS = `"translations": *[_type == "segmentPage"
    && defined(slug.current) && _id != ^._id
    && (_id == ^.translationOf._ref
      || translationOf._ref == ^._id
      || (defined(^.translationOf._ref) && translationOf._ref == ^.translationOf._ref))
  ]{language, "slug": slug.current}`;

// A single segment page by slug and language.
export const SEGMENT_PAGE_QUERY = `*[_type == "segmentPage" && slug.current == $slug && language == $language][0]{
    _id, _updatedAt, segment, language, "slug": slug.current, ${SEGMENT_TRANSLATIONS},
    contactEmail, seo, hero, pricing,
    problem{title, exampleLabel, problemLabel, solutionLabel, items[]{_key, title, body, example}},
    workshop{title, steps[]{_key, time, title, body}},
    hosts{title, showMoreLabel, showLessLabel, items[]{_key, role, bio, person->{name, linkedin, avatar}}},
    testimonial,
    faq{title, items[]{_key, question, answer}},
    booking{..., fields[]{_key, _type, label, options, placeholder}},
    navigation, footer
  }`;

// Slugs in one language (static params).
export const SEGMENT_PAGE_SLUGS_QUERY = `*[_type == "segmentPage" && defined(slug.current) && language == $language]{
    "slug": slug.current
  }`;

// Every segment page with its translations (sitemap).
export const SEGMENT_PAGES_SITEMAP_QUERY = `*[_type == "segmentPage" && defined(slug.current) && defined(language)]{
    _updatedAt, language, "slug": slug.current, ${SEGMENT_TRANSLATIONS}
  }`;

export type PrivacyPage = {
  language: SegmentLanguage;
  title: string;
  intro?: string;
  updated: string;
  seoDescription?: string;
  body: PortableTextBlock[];
};

export const PRIVACY_PAGE_QUERY = `*[_type == "privacyPage" && language == $language][0]{
  language, title, intro, updated, seoDescription, body
}`;

export const PRIVACY_PAGES_SITEMAP_QUERY = `*[_type == "privacyPage" && defined(language)]{
  _updatedAt, language
}`;
