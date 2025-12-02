import express from "express";
import auth from "../middleware/auth.js";
import upload from "../middleware/upload.js";
import {
  listPosts, getPost, createPost, updatePost, deletePost, uploadImage
} from "../controllers/postsController.js";

const router = express.Router();

router.get("/", listPosts);
router.get("/:id", getPost);
router.post("/", auth, createPost);
router.put("/:id", auth, updatePost);
router.delete("/:id", auth, deletePost);

router.post("/upload", auth, upload.single("image"), uploadImage);

export default router;
