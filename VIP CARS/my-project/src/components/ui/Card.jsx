import styles from "./Card.module.css";

export function Card({
  header,
  footer,
  interactive = false,
  children,
  className,
  ...rest
}) {
  return (
    <div
      className={[styles.card, interactive && styles.interactive, className].filter(Boolean).join(" ")}
      {...rest}
    >
      {header && <div className={styles.header}>{header}</div>}
      <div className={styles.body}>{children}</div>
      {footer && <div className={styles.footer}>{footer}</div>}
    </div>
  );
}
