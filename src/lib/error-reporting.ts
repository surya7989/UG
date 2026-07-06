type ErrorReportOptions = {
  mechanism?:
    "manual" | "onerror" | "unhandledrejection" | "react_error_boundary";
  handled?: boolean;
  severity?: "error" | "warning" | "info";
};

export function reportError(
  error: unknown,
  context: Record<string, unknown> = {},
) {
  if (typeof window === "undefined") return;

  console.error("[Urban Grouse Error]", error, context);

  if (process.env.NODE_ENV === "production") {
    // In production, you could send to your error tracking service here
    // e.g., Sentry, LogRocket, etc.
  }
}
