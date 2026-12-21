import classNames from "classnames";
import Image from "next/image";
import { AUTHOR } from "@/utils/enlightenment";
import styles from "./Byline.module.scss";

interface IByline {
  className?: string;
  meta?: string;
  size?: "md" | "lg";
}

const Byline = ({ className, meta, size = "md" }: IByline) => (
  <div className={classNames(styles["byline"], styles[size], className)}>
    <span className={styles["byline-avatar"]} aria-hidden="true">
      {AUTHOR.photo ? (
        <Image src={AUTHOR.photo} alt="" fill sizes="96px" />
      ) : (
        AUTHOR.initials
      )}
    </span>
    <span className={styles["byline-text"]}>
      <strong>{AUTHOR.name}</strong>
      <span>{meta ?? AUTHOR.role}</span>
    </span>
  </div>
);

export default Byline;
