import { Link } from "react-router-dom";
import { EmptyState } from "./EmptyState";
import { ROUTES } from "@shared/constants/routes";

export function NotFoundPage() {
  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
      <EmptyState
        title="404 — Página no encontrada"
        description="Lo sentimos, la página que buscas no existe o fue movida."
        action={<Link to={ROUTES.DASHBOARD}>Volver al inicio</Link>}
      />
    </div>
  );
}
