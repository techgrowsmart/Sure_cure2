type SafeRuntimeStatus = {
  ready: boolean;
  issues: string[];
};

const value = (name: string) => process.env[name]?.trim();

export function getSafeRuntimeStatus(): SafeRuntimeStatus {
  if (process.env.APP_ENV !== "production") return { ready: true, issues: [] };
  const issues: string[] = [];
  if (!value("APP_URL")) issues.push("app-url");
  if (!value("DATABASE_URL")) issues.push("database");
  if (!value("REDIS_URL")) issues.push("redis");
  if (!value("SESSION_SECRET") || (value("SESSION_SECRET")?.length ?? 0) < 32) issues.push("session-secret");
  if (!value("CSRF_SECRET") || (value("CSRF_SECRET")?.length ?? 0) < 32) issues.push("csrf-secret");
  if (!value("OBJECT_STORAGE_BUCKET")) issues.push("object-storage");
  if (process.env.PRODUCTION_RUNTIME_READY !== "true") issues.push("runtime-adapters");
  return { ready: issues.length === 0, issues };
}

export function publicRuntimeInfo() {
  return {
    service: "surecure",
    version: value("APP_VERSION") || value("GIT_SHA") || "unknown",
  } as const;
}
