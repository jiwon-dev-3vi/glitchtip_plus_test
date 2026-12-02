import { createRequire } from 'node:module';

export default defineEventHandler(() => {
  const error = new Error('fixture:nuxt-4.7.1:server');
  if (process.env.AX_TELEMETRY_CONFIG_FILE) {
    // The WAS agent installs the Node SDK in the application root.
    createRequire(import.meta.url)('@sentry/node').captureException(error);
  }
  throw error;
});
