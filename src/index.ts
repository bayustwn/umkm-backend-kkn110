import { serve } from 'bun';
import { app } from './app';
import prisma from './prisma/prisma';
import { env } from './utils/env';

// Jangan gunakan `export default app` di file ini: Bun >= 1.3 menganggap default
// export dengan properti `fetch` sebagai server config dan memanggil serve dua kali.
const server = serve({
  fetch: app.fetch,
  port: env.PORT,
});

console.log(`Server berjalan di http://localhost:${env.PORT}`);

let isShuttingDown = false;

async function shutdown(signal: string): Promise<void> {
  if (isShuttingDown) return;
  isShuttingDown = true;
  console.log(`Menerima ${signal}, menutup server...`);

  try {
    await server.stop(true);
    await prisma.$disconnect();
  } catch (error) {
    console.error('Gagal menutup server dengan bersih:', error);
  } finally {
    process.exit(0);
  }
}

process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));
