import Image from "next/image";
import Link from "next/link";
import {
  ENLIGHTENMENT_PATH,
  EnlightenmentPost,
  formatDate,
} from "@/utils/enlightenment";
import Byline from "../Byline/Byline";
import styles from "./PostList.module.scss";

const PostImage = ({ post }: { post: EnlightenmentPost }) =>
  post.image ? (
    <Image
      src={post.image}
      alt={post.title}
      fill
      sizes="(max-width: 900px) 100vw, 50vw"
      style={{ objectFit: "cover" }}
    />
  ) : (
    <span className={styles["lead-image-fallback"]} aria-hidden="true">
      <Image src="/logo_icon.svg" alt="" width={96} height={96} />
    </span>
  );

const PostList = ({ posts }: { posts: EnlightenmentPost[] }) => {
  const [latest, ...rest] = posts;
  if (!latest) return null;
  const href = (p: EnlightenmentPost) => `${ENLIGHTENMENT_PATH}/${p.slug}`;

  return (
    <section className={styles["list"]}>
      <div className="content-block">
        <Link href={href(latest)} className={styles["lead"]}>
          <span className={styles["lead-image"]}>
            <PostImage post={latest} />
          </span>
          <span className={styles["lead-body"]}>
            <span className={styles["tag"]}>Latest · {latest.category}</span>
            <h2 className={styles["lead-title"]}>{latest.title}</h2>
            <span className={styles["lead-excerpt"]}>{latest.excerpt}</span>
            <Byline
              meta={`${formatDate(latest.date)} · ${latest.readMinutes} min read`}
            />
            <span className={styles["lead-more"]}>Read article →</span>
          </span>
        </Link>

        {rest.length ? (
          <div className={styles["archive"]}>
            <h2 className={styles["archive-title"]}>All articles</h2>
            <ul>
              {rest.map((post) => (
                <li key={post.slug}>
                  <Link href={href(post)} className={styles["archive-row"]}>
                    <span className={styles["archive-date"]}>
                      {formatDate(post.date)}
                    </span>
                    <span className={styles["archive-name"]}>{post.title}</span>
                    <span className={styles["archive-tag"]}>
                      {post.category}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
};

export default PostList;
