import { GetStaticPaths, GetStaticPropsContext } from "next";
import Head from "next/head";
import striptags from "striptags";
import EnlightenmentArticle from "@/routes/enlightenment-center/EnlightenmentArticle/EnlightenmentArticle";
import {
  AUTHOR,
  ENLIGHTENMENT_PATH,
  EnlightenmentPost,
  getAllPosts,
  getPostBySlug,
} from "@/utils/enlightenment";

const SITE = "https://www.luminarcapital.com";

export default function EnlightenmentArticlePage({
  post,
}: {
  post: EnlightenmentPost;
}) {
  const url = `${SITE}${ENLIGHTENMENT_PATH}/${post.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.modified,
    mainEntityOfPage: url,
    url,
    ...(post.image ? { image: post.image } : {}),
    author: {
      "@type": "Person",
      name: AUTHOR.name,
      jobTitle: AUTHOR.role,
    },
    publisher: { "@id": `${SITE}/#organization` },
    wordCount: striptags(post.content).split(/\s+/).filter(Boolean).length,
  };

  return (
    <>
      <Head>
        <title>{`${post.title} | Luminar Capital`}</title>
        <meta name="description" content={post.excerpt} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:url" content={url} />
        {post.image ? <meta property="og:image" content={post.image} /> : null}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </Head>
      <EnlightenmentArticle post={post} />
    </>
  );
}

export const getStaticProps = async (context: GetStaticPropsContext) => {
  const post = await getPostBySlug(String(context.params?.slug || ""));
  if (!post) return { notFound: true, revalidate: 600 };
  return { props: { post }, revalidate: 600 };
};

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getAllPosts();
  return {
    paths: posts.map((p) => ({ params: { slug: p.slug } })),
    fallback: "blocking",
  };
};
