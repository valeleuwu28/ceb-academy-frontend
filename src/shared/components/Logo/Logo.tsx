import styles from "./Logo.module.css";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  variant?: "color" | "gris" | "blanco";
  showText?: boolean;
  className?: string;
}

export function Logo({
  size = "md",
  variant = "color",
  showText = true,
  className,
}: LogoProps) {
  const logoSrc =
    variant === "blanco"
      ? "/assets/images/logo-ceb-blanco.png"
      : variant === "gris"
        ? "/assets/images/logo-ceb-gris.png"
        : "/assets/images/logo-ceb.png";

  return (
    <div
      className={[styles.wrapper, styles[size], className]
        .filter(Boolean)
        .join(" ")}
    >
      <img
        src={logoSrc}
        alt="CEB - Área de Evangelización"
        className={styles.img}
      />
      {showText && (
        <div className={styles.textWrapper}>
          <span className={styles.textSmall}>Área de</span>
          <span className={styles.textLarge}>Evangelización</span>
        </div>
      )}
    </div>
  );
}
