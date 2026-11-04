import { type ReactNode } from "react";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "@app/providers/AuthProvider";
import { ErrorBoundary } from "@shared/components/ErrorBoundary";

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>{children}</AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
