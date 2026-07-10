import db from "#db/client";

import { createTracks } from "#db/queries/track";
import { createPlaylist } from "#db/queries/playlists";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  for (let i = 1; i <= 20; i++) {
    await createTracks("Track" + i, 3000);
  }
  for (let i = 1; i <= 10; i++) {
    await createPlaylist("Playlist" + i, "lorum");
  }
}
