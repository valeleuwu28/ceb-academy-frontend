export const ENV = {
  API_URL: (
    import.meta.env.VITE_API_URL ??
    "https://ceb-academy-backend.onrender.com/api"
  ).replace(/\/+$/, ""),
  USE_MOCKS: import.meta.env.VITE_USE_MOCKS === "true",
} as const;
