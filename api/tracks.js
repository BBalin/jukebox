import express from "express";
import { getAllTracks, getTrackById } from "#db/queries/track";

const router = express.Router();

router.get("/", async (req, res) => {
  const tracks = await getAllTracks();
  res.send(tracks);
});

router.get("/:id", async (req, res, next) => {
  try {
    const trackId = await getTrackById(req.params.id);

    if (!trackId) {
      return res.status(404).send("Track doesn't exist.");
    }

    res.send(trackId);
  } catch (error) {
    next(error);
  }
});

export default router;
