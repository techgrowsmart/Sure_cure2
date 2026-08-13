const developmentDefault = process.env.NODE_ENV !== "production";
const enabled = (value: string | undefined, fallback: boolean) => value === undefined ? fallback : value === "true";

export const publicFeatures = {
  demoAuth: enabled(process.env.NEXT_PUBLIC_ENABLE_DEMO_AUTH, developmentDefault),
  prototypeRegistration: enabled(process.env.NEXT_PUBLIC_ENABLE_PROTOTYPE_REGISTRATION, developmentDefault),
} as const;
