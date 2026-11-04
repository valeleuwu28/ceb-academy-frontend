import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        © {new Date().getFullYear()} CEB Academy — Conferencia Episcopal
        Boliviana
      </p>
    </footer>
  );
}
