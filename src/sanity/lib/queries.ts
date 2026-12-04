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
// One ShadowStack Business workshop page per customer segment, at
// /vibe-coding-for-<segment>. Schema: src/sanity/schemaTypes/segmentPage.ts.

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
  segment: string;
  slug: string;
  contactEmail: string;
  seo?: { title?: string; description?: string };
  hero: { title: string; subtitle: string; ctaLabel: string };
  pricing: SegmentPricing;
  problem: {
    title: string;
    items?: { _key: string; title: string; body: string; example: string }[];
  };
  workshop: {
    title: string;
    steps?: { _key: string; time: string; title: string; body: string }[];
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
    errorPrompt?: string;
  };
  navigation: {
    whyLabel: string;
    workshopLabel: string;
    bookLabel: string;
    ctaLabel: string;
  };
  footer?: { location?: string; communityLabel?: string };
};

// A single segment page by slug.
export const SEGMENT_PAGE_QUERY = `*[_type == "segmentPage" && slug.current == $slug][0]{
    _id, segment, "slug": slug.current, contactEmail, seo, hero, pricing,
    problem{title, items[]{_key, title, body, example}},
    workshop{title, steps[]{_key, time, title, body}},
    booking{..., fields[]{_key, _type, label, options, placeholder}},
    navigation, footer
  }`;

// Just the slugs (static params).
export const SEGMENT_PAGE_SLUGS_QUERY = `*[_type == "segmentPage" && defined(slug.current)]{
    "slug": slug.current
  }`;
