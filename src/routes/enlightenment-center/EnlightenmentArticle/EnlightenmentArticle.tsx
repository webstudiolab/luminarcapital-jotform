import classNames from "classnames";
import Image from "next/image";
import Link from "next/link";
import Button from "@/ui/components/Button/Button";
import { useAppDispatch } from "@/hooks";
import { openModal } from "@/store/slices/modalSlice";
import {
  AUTHOR,
  ENLIGHTENMENT_PATH,
  EnlightenmentPost,
  formatDate,
} from "@/utils/enlightenment";
import Byline from "../Byline/Byline";
import styles from "./EnlightenmentArticle.module.scss";

const EnlightenmentArticle = ({ post }: { post: EnlightenmentPost }) => {
  const dispatch = useAppDispatch();

  return (
    <article>
      <div className={styles["hero-abstract"]} aria-hidden="true" />
      <header
        className={classNames(styles["hero"], {
          [styles["hero-with-image"]]: post.image,
        })}
      >
        <div className="content-block">
          <nav className={styles["crumbs"]} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href={ENLIGHTENMENT_PATH}>Enlightenment Center</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{post.title}</span>
          </nav>
          <div className={styles["hero-grid"]}>
            <div className={styles["hero-content"]}>
              <span className={styles["tag"]}>{post.category}</span>
              <h1 className={styles["hero-title"]}>{post.title}</h1>
              <p className={styles["hero-stand"]}>{post.excerpt}</p>
              <Byline size="lg" />
              <p className={styles["hero-meta"]}>
                <time dateTime={post.date}>{formatDate(post.date)}</time> ·{" "}
                {post.readMinutes} min read
              </p>
            </div>
            {post.image ? (
              <div className={styles["hero-image"]}>
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 45vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            ) : null}
          </div>
        </div>
      </header>

      <div className="content-block">
        {post.stats?.length ? (
          <div className={styles["stats"]}>
            {post.stats.map((stat) => (
              <div key={stat.label} className={styles["stats-item"]}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
            {post.statsNote ? (
              <small className={styles["stats-note"]}>{post.statsNote}</small>
            ) : null}
          </div>
        ) : null}

        <div className={styles["body"]}>
          <div
            className={styles["prose"]}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <aside className={styles["cta"]}>
            <div className={styles["cta-text"]}>
              <h2>Are you planning how much financing to take on?</h2>
              <p>
                See which financing option fits your cash flow, or apply in
                minutes.
              </p>
            </div>
            <div className={styles["cta-actions"]}>
              <Button
                color="white"
                className={styles["cta-apply"]}
                onClick={() =>
                  dispatch(openModal({ modal: "financing", size: "xl" }))
                }
              >
                Apply for Financing
              </Button>
              <Link href="/financing-options" className={styles["cta-link"]}>
                Financing Options
              </Link>
            </div>
          </aside>

          <footer className={styles["end"]}>
            <span className={styles["end-avatar"]} aria-hidden="true">
              {AUTHOR.photo ? (
                <Image src={AUTHOR.photo} alt="" fill sizes="120px" />
              ) : (
                AUTHOR.initials
              )}
            </span>
            <span className={styles["end-text"]}>
              <strong>{AUTHOR.name}</strong>
              <span>{AUTHOR.role}</span>
            </span>
            <Link href={ENLIGHTENMENT_PATH} className={styles["end-back"]}>
              ← Enlightenment Center
            </Link>
          </footer>
        </div>
      </div>
    </article>
  );
};

export default EnlightenmentArticle;
