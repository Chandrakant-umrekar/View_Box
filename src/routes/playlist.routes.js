import { Router } from "express";
import {
  getPlaylistById,
  getUserPlaylists,
  createPlaylist,
  deletePlaylist,
  updatePlaylist,
  addVideoToPlaylist,
  removeVideoFromPlaylist,
} from "../controllers/playlist.controller.js";
import { verifyJwt } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/u/:userId").get(getUserPlaylists);

router.route("/create").post(verifyJwt, createPlaylist);

router
  .route("/p/:playlistId")
  .get(getPlaylistById)
  .patch(verifyJwt, updatePlaylist)
  .delete(verifyJwt, deletePlaylist);

router.route("/:playlistId/videos").patch(verifyJwt, addVideoToPlaylist);

router
  .route("/:playlistId/videos/:videoId")
  .patch(verifyJwt, removeVideoFromPlaylist);

export default router;
