import app from './app.js';
import { env } from './config/env.js';
import { seedDemoUsers } from './services/auth.service.js';
import { syncDatabase } from './models/index.js';
import { seedCatalog } from './services/catalog.service.js';

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function connectWithRetry(maxAttempts = 10, delayMs = 2000) {
  let lastError = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      await syncDatabase();
      return;
    } catch (error) {
      lastError = error;
      console.warn(`Database connection attempt ${attempt}/${maxAttempts} failed: ${error.message}`);
      if (attempt < maxAttempts) {
        await wait(delayMs);
      }
    }
  }

  throw lastError;
}

async function bootstrap() {
  await connectWithRetry();
  await seedDemoUsers();
  await seedCatalog();

  app.listen(env.port, () => {
    console.log(`PET CENTER backend running on http://localhost:${env.port}`);
  });
}

bootstrap().catch((error) => {
  console.error('Unable to start backend', error);
  process.exit(1);
});