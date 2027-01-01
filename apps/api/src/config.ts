export type DemoConfig = { port: number; host: string; allowedOrigins: string[] };

/** This unauthenticated demo must not accidentally start as a production API. */
export function readDemoConfig(env: NodeJS.ProcessEnv): DemoConfig {
  if (env.NODE_ENV === 'production') {
    throw new Error('The demo API cannot run in production mode.');
  }
  const rawPort = env.PORT ?? '4000';
  if (!/^\d+$/.test(rawPort)) throw new Error('PORT must be a valid TCP port.');
  const port = Number(rawPort);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be a valid TCP port.');
  }
  const host = env.HOST ?? '127.0.0.1';
  if (!['127.0.0.1', '::1', '0.0.0.0'].includes(host)) {
    throw new Error('HOST must be 127.0.0.1, ::1 or 0.0.0.0 for explicit LAN testing.');
  }
  const adminOrigin = env.ADMIN_ORIGIN ?? 'http://localhost:3000';
  let origin: URL;
  try {
    origin = new URL(adminOrigin);
  } catch {
    throw new Error('ADMIN_ORIGIN must be an HTTP(S) origin.');
  }
  if (!['http:', 'https:'].includes(origin.protocol) || origin.username || origin.password ||
      origin.pathname !== '/' || origin.search || origin.hash || adminOrigin.trim() !== adminOrigin) {
    throw new Error('ADMIN_ORIGIN must be an HTTP(S) origin without credentials, path, query or fragment.');
  }
  return { port, host, allowedOrigins: [...new Set([origin.origin, 'http://localhost:8081'])] };
}
