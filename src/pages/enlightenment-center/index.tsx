import Head from "next/head";
import InformBox from "@/ui/components/InformBox/InformBox";
import EnlightenmentHero from "@/routes/enlightenment-center/EnlightenmentHero/EnlightenmentHero";
import PostList from "@/routes/enlightenment-center/PostList/PostList";
import {
  ENLIGHTENMENT_PATH,
  EnlightenmentPost,
  getAllPosts,
} from "@/utils/enlightenment";

const TITLE = "Enlightenment Center | Luminar Capital Financing Guides";
const DESCRIPTION =
  "Practical guides on cash flow and financing for small business owners, from Luminar Capital.";

export default function EnlightenmentCenter({
  posts,
}: {
  posts: EnlightenmentPost[];
}) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link
          rel="canonical"
          href={`https://www.luminarcapital.com${ENLIGHTENMENT_PATH}`}
        />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
      </Head>
      <EnlightenmentHero
        latestHref={
          posts[0] ? `${ENLIGHTENMENT_PATH}/${posts[0].slug}` : undefined
        }
      />
      {posts.length ? (
        <PostList posts={posts} />
      ) : (
        <InformBox
          title="Coming Soon!"
          description="Exciting things are on the way - stay tuned!"
        />
      )}
    </>
  );
}

export const getStaticProps = async () => ({
  props: { posts: await getAllPosts() },
  revalidate: 600,
});
