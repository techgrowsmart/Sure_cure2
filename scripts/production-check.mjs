import { pathToFileURL } from "node:url";

const env = process.env;
const errors = [];
const warnings = [];
const ok = (message) => console.log(`✓ ${message}`);
const fail = (message) => errors.push(message);
const present = (name) => Boolean(env[name]?.trim());
const isFalse = (name) => env[name] === "false";

function validUrl(name, protocols) {
  if (!present(name)) return fail(`${name} is required`);
  try {
    const value = new URL(env[name]);
    if (!protocols.includes(value.protocol)) fail(`${name} must use ${protocols.join(" or ")}`);
  } catch { fail(`${name} must be a valid URL`); }
}

function strongSecret(name) {
  if (!present(name) || env[name].length < 32 || /CHANGE_ME|default|development-secret|^secret$/i.test(env[name])) {
    fail(`${name} must contain at least 32 non-placeholder characters`);
  }
}

export function runProductionCheck() {
  if (env.NODE_ENV !== "production" || env.APP_ENV !== "production") fail("NODE_ENV and APP_ENV must both be production");
  else ok("production environment");
  validUrl("APP_URL", ["https:"]);
  validUrl("DATABASE_URL", ["postgres:", "postgresql:"]);
  validUrl("REDIS_URL", ["redis:", "rediss:"]);
  if (present("APP_URL")) ok("application URL configured");
  if (present("DATABASE_URL")) ok("database configured");
  if (present("REDIS_URL")) ok("Redis configured");
  strongSecret("SESSION_SECRET");
  strongSecret("CSRF_SECRET");
  strongSecret("SURECURE_SESSION_HMAC_SECRET");
  if (present("SESSION_SECRET") && present("CSRF_SECRET")) ok("auth secrets configured");

  if (!present("OBJECT_STORAGE_BUCKET") || !present("OBJECT_STORAGE_REGION")) fail("object storage bucket and region are required");
  const iam = env.OBJECT_STORAGE_USE_IAM_ROLE === "true";
  if (!iam && (!present("OBJECT_STORAGE_ACCESS_KEY") || !present("OBJECT_STORAGE_SECRET_KEY"))) fail("object storage credentials or IAM-role mode are required");
  else ok("object storage configured");
  if (!present("SMTP_HOST") || !present("SMTP_FROM")) fail("SMTP_HOST and SMTP_FROM are required");

  for (const name of ["NEXT_PUBLIC_ENABLE_DEMO_AUTH", "NEXT_PUBLIC_ENABLE_PROTOTYPE_REGISTRATION", "ENABLE_DEV_OTP_INSPECTOR", "ENABLE_MOCK_DATA"]) {
    if (!isFalse(name)) fail(`${name} must be false`);
  }
  if (["NEXT_PUBLIC_ENABLE_DEMO_AUTH", "NEXT_PUBLIC_ENABLE_PROTOTYPE_REGISTRATION", "ENABLE_DEV_OTP_INSPECTOR", "ENABLE_MOCK_DATA"].every(isFalse)) ok("prototype and mock flags disabled");
  if (env.PAYMENTS_ENABLED === "true" && !["RAZORPAY_KEY_ID", "RAZORPAY_KEY_SECRET", "RAZORPAY_WEBHOOK_SECRET"].every(present)) fail("Razorpay credentials are required when payments are enabled");

  if (env.PRODUCTION_RUNTIME_READY !== "true") {
    fail("PRODUCTION_RUNTIME_READY is not true: production auth, shared persistence and object-storage adapters require completion and review");
  } else {
    warnings.push("PRODUCTION_RUNTIME_READY is an operator acknowledgement; verify the adapter checklist in PRODUCTION_HANDOFF.md");
  }

  warnings.forEach((message) => console.warn(`! ${message}`));
  errors.forEach((message) => console.error(`✗ ${message}`));
  if (errors.length) console.error(`Production check failed with ${errors.length} issue(s). No secret values were printed.`);
  return errors.length === 0;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) process.exit(runProductionCheck() ? 0 : 1);
