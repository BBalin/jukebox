import express from "express";
import {
  getPlaylists,
  createPlaylist,
  getPlaylistById,
} from "#db/queries/playlists";
import { getTracksByPlaylistId } from "#db/queries/track";
import { createPlaylistTrack } from "#db/queries/playlists_tracks";

const router = express.Router();

router.get("/", async (req, res) => {
  const playlists = await getPlaylists();
  res.send(playlists);
});

router.post("/", async (req, res) => {
  if (!req.body) return res.status(400).send("Request body is required.");

  const { name, description } = req.body;
  if (!name || !description)
    return res.status(400).send("Request body requires: name, description");

  const playlist = await createPlaylist(name, description);
  res.status(201).send(playlist);
});

router.param("id", async (req, res, next, id) => {
  const playlist = await getPlaylistById(id);
  if (!playlist) return res.status(404).send("Playlist not found.");
  req.playlist = playlist;
  next();
});

router.get("/:id", (req, res) => {
  res.send(req.playlist);
});

router.get("/:id/tracks", async (req, res) => {
  const playlistTracks = await getTracksByPlaylistId(req.playlist.id);
  res.send(playlistTracks);
});

router.post("/:id/tracks", async (req, res) => {
  if (!req.body) {
    return res.status(400).send("The request body is missing.");
  }
  const { trackId } = req.body;
  if (!trackId) {
    return res.status(400).send("trackId is missing.");
  }

  const playlistTrack = await createPlaylistTrack(req.playlist.id, trackId);
  res.status(201).send(playlistTrack);
});

export default router;
