// Run Xer Store on Cloudflare Workers. The frontend (public/) is served as static
// assets; requests for /api, /images and /healthz reach the Express app below.
import { env } from 'cloudflare:workers';
import { httpServerHandler } from 'cloudflare:node';
import { createApp } from './src/app.js';
import { d1Adapter } from './src/db-d1.js';
import { ensureSchema } from './src/schema.js';
import { seedDemo } from './src/demo-data.js';
import schemaSql from './migrations/0001_init.sql';

const db = d1Adapter(env.DB);
const app = createApp({
  db,
  currency: env.CURRENCY || '$',
  siteName: env.SITE_NAME || 'Xer Store',
});
app.listen(3000);
const handler = httpServerHandler({ port: 3000 });

// On the first request: create the tables, then add the demo stores if they aren't there yet.
// Set SEED_DEMO to "false" in wrangler.jsonc to start with an empty site.
async function setup() {
  await ensureSchema(db, schemaSql);
  if (env.SEED_DEMO !== 'false') {
    // A failed seed (e.g. two first requests at once) must not break the site.
    await seedDemo(db).catch((err) => console.error('Demo data not added:', err.message));
  }
}

let ready;
export default {
  async fetch(request, workerEnv, ctx) {
    ready ??= setup().catch((err) => {
      ready = undefined;
      throw err;
    });
    await ready;
    return handler.fetch(request, workerEnv, ctx);
  },
};
