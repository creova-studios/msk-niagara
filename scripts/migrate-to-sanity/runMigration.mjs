import { pathToFileURL } from 'node:url';

export async function runMigration(moduleUrl, migrate) {
  if (!process.argv[1] || pathToFileURL(process.argv[1]).href !== moduleUrl) return;

  const { client } = await import('./client.mjs');
  const { uploadPublicImage } = await import('./uploadImage.mjs');
  await migrate({
    writeDocument: (document) => client.createOrReplace(document),
    uploadPublicImage,
    log: console.log,
  });
}
