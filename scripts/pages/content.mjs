import { existsSync } from 'node:fs';
import { migrate as hubs } from '../migrate-to-sanity/migrate-research-hubs.mjs';
import { migrate as people } from '../migrate-to-sanity/migrate-team-members.mjs';
import { migrate as partners } from '../migrate-to-sanity/migrate-community-partners.mjs';
import { migrate as projects } from '../migrate-to-sanity/migrate-research-projects.mjs';
import { migrate as publications } from '../migrate-to-sanity/migrate-publications.mjs';
import { migrate as events } from '../migrate-to-sanity/migrate-timeline-events.mjs';
import { migrate as media } from '../migrate-to-sanity/migrate-media.mjs';

export async function loadRepositoryContent() {
  const documents = new Map();
  const destination = {
    writeDocument: (document) => documents.set(document._id, document),
    uploadPublicImage(publicPath) {
      if (!publicPath) return;
      if (existsSync(new URL(`../../public${publicPath}`, import.meta.url))) {
        return { _type: 'image', localPath: publicPath };
      }
    },
  };

  for (const migrate of [hubs, people, partners, projects, publications, events, media]) {
    await migrate(destination);
  }

  return [...documents.values()];
}
