import striptags from "striptags";
import { LOCAL_POSTS } from "@/content/enlightenment/posts";

export const ENLIGHTENMENT_PATH = "/enlightenment-center";

export const AUTHOR = {
  name: "Misha Mikhaylov, CFA",
  role: "CEO and Founder, Luminar Capital",
  initials: "MM",
  // Square photo in public/authors/. Leave null to show the initials instead.
  photo: "/authors/misha-mikhaylov.jpg" as string | null,
};

export interface EnlightenmentStat {
  value: string;
  label: string;
}

export interface EnlightenmentPostInput {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  modified: string;
  category: string;
  image: string | null;
  stats?: EnlightenmentStat[];
  statsNote?: string;
  content: string;
}

export interface EnlightenmentPost extends EnlightenmentPostInput {
  readMinutes: number;
}

interface WPPost {
  slug: string;
  date: string;
  modified: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  featured_image_src?: string | null;
}

const decode = (text: string) =>
  text
    .replace(/&#8217;|&#8216;/g, "'")
    .replace(/&#8220;|&#8221;/g, '"')
    .replace(/&#8211;|&#8212;/g, "-")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&hellip;|&#8230;/g, "...");

const readMinutes = (html: string) =>
  Math.max(
    1,
    Math.ceil(striptags(html).split(/\s+/).filter(Boolean).length / 200),
  );

const withReadTime = (post: EnlightenmentPostInput): EnlightenmentPost => ({
  ...post,
  readMinutes: readMinutes(post.content),
});

const fromWordPress = (post: WPPost): EnlightenmentPostInput => ({
  slug: post.slug,
  title: decode(striptags(post.title.rendered)),
  excerpt: decode(striptags(post.excerpt.rendered)).trim(),
  date: post.date,
  modified: post.modified,
  category: "Article",
  image: post.featured_image_src || null,
  content: post.content.rendered,
});

async function fetchWordPressPosts(): Promise<EnlightenmentPostInput[]> {
  const base = process.env.WORDPRESS_API_URL;
  if (!base) return [];
  try {
    const res = await fetch(`${base}/wp-json/wp/v2/posts?per_page=100`);
    if (!res.ok) return [];
    const data: WPPost[] = await res.json();
    return Array.isArray(data) ? data.map(fromWordPress) : [];
  } catch (err) {
    console.warn("Enlightenment Center: WordPress posts fetch failed", err);
    return [];
  }
}

// Newest first. A WordPress post replaces a local post with the same slug.
export async function getAllPosts(): Promise<EnlightenmentPost[]> {
  const wordpress = await fetchWordPressPosts();
  const slugs = new Set(wordpress.map((p) => p.slug));
  return [...wordpress, ...LOCAL_POSTS.filter((p) => !slugs.has(p.slug))]
    .map(withReadTime)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getPostBySlug(
  slug: string,
): Promise<EnlightenmentPost | null> {
  const posts = await getAllPosts();
  return posts.find((p) => p.slug === slug) || null;
}

export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
