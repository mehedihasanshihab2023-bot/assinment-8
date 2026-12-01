/**
 * True when the API is running on Vercel or when NODE_ENV is explicitly
 * production. Vercel injects the VERCEL flag, so this keeps secure cookies
 * and production CORS behaviour even if NODE_ENV is misconfigured.
 */
export const isProduction = () =>
  process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);
