import db from "#db/client";

export async function createTracks(name, duration_ms) {
  try {
    const sql = `
        INSERT INTO tracks (name, duration_ms)
        VALUES ($1, $2)
        RETURNING *
    `;
    const values = [name, duration_ms];
    const {
      rows: [track],
    } = await db.query(sql, values);
    return track;
  } catch (error) {
    console.error("ERROR AT CREATETRACK", error);
  }
}

export async function getAllTracks() {
  try {
    const sql = `
  SELECT * FROM tracks
  `;
    const { rows: tracks } = await db.query(sql);
    return tracks;
  } catch (error) {
    console.error("ERROR GETTING ALL TRACKS", error);
  }
}

export async function getTrackById(id) {
  const sql = `
    SELECT * 
    FROM tracks 
    WHERE id = $1
  `;
  const {
    rows: [track],
  } = await db.query(sql, [id]);
  return track;
}

export async function getTracksByPlaylistId(id) {
  const sql = `
  SELECT tracks.*
  FROM
    tracks
    JOIN playlist_tracks ON playlist_tracks.track_id = tracks.id
    JOIN playlists ON playlists.id = playlist_tracks.playlist_id
  WHERE playlists.id = $1
  `;
  const { rows: tracks } = await db.query(sql, [id]);
  return tracks;
}
