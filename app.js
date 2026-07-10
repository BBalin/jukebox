import express from "express";
const app = express();
export default app;

import tracksRouter from "#api/tracks";
import playlistRouter from "#api/playlists";

app.use(express.json());

app.use("/tracks", tracksRouter);
app.use("/playlists", playlistRouter);

app.use((err, req, res, next) => {
  // Foreign key violation
  if (err.code === "22P02") {
    return res.status(400).send(err.message);
  }

  // TODO
  if (err.code === "23505") {
    return res.status(400).send(err.message);
  }

  if (err.code === "23503") {
    return res.status(400).send(err.message);
  }

  next(err);
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).send("Something went wrong.");
});
