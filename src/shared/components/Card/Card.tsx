import type { HTMLAttributes, ReactNode } from "react";
import styles from "./Card.module.css";
import { cn } from "@shared/utils/cn";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: "sm" | "md" | "lg";
  hoverable?: boolean;
}

export function Card({
  children,
  padding = "md",
  hoverable = false,
  className,
  ...rest
}: CardProps) {
  return (
    <div
      className={cn(
        styles.card,
        styles[padding],
        hoverable && styles.hoverable,
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
