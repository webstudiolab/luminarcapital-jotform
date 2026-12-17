import classNames from "classnames";
import Image from "next/image";
import Button from "@/ui/components/Button/Button";
import styles from "./EnlightenmentHero.module.scss";

interface IEnlightenmentHero {
  className?: string;
  latestHref?: string;
}

const EnlightenmentHero = ({ className, latestHref }: IEnlightenmentHero) => (
  <>
    <div className={styles["hero-abstract"]} aria-hidden="true" />
    <section className={classNames(styles["hero"], className)}>
      <div className="content-block">
        <div className="row">
          <div className="col-xs-12 col-lg-6 col-gutter-lr">
            <div className={styles["hero-content"]}>
              <p className={styles["hero-kicker"]}>Luminar Capital</p>
              <h1 className={styles["hero-title"]}>
                Enlightenment <span>Center</span>
              </h1>
              <p className={styles["hero-description"]}>
                Practical guides on cash flow and financing for small business
                owners
              </p>
              {latestHref ? (
                <div className={styles["hero-actions"]}>
                  <Button href={latestHref}>Read the latest article</Button>
                </div>
              ) : null}
            </div>
          </div>
          <div className="col-xs-12 col-lg-6 col-gutter-lr">
            <div className={styles["hero-banner"]}>
              <Image
                src="/banners/enlightenment-lighthouse.svg"
                alt="Illustration of a lighthouse on a cliff by the sea"
                fill
                priority
                unoptimized
              />
            </div>
            <p className={styles["hero-credit"]}>
              <a
                href="https://storyset.com/security"
                target="_blank"
                rel="noopener noreferrer"
              >
                Illustration by Storyset
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  </>
);

export default EnlightenmentHero;
