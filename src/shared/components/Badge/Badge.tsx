import type { ReactNode } from "react";
import styles from "./Badge.module.css";
import { cn } from "@shared/utils/cn";

type Variant = "default" | "success" | "warning" | "danger" | "info";

interface BadgeProps {
  children: ReactNode;
  variant?: Variant;
}

export function Badge({ children, variant = "default" }: BadgeProps) {
  return <span className={cn(styles.badge, styles[variant])}>{children}</span>;
}
