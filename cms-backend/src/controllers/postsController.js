import Post from "../models/Post.js";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
dotenv.config();

const uploadDir = process.env.UPLOAD_DIR || "uploads";

export const listPosts = async (req, res) => {
  const posts = await Post.find().sort({ created_date: -1 });
  res.json(posts);
};

export const getPost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Not found" });
  res.json(post);
};

export const createPost = async (req, res) => {
  const { title, body, image_url } = req.body;
  const post = new Post({ title, body, image_url });
  await post.save();
  res.status(201).json(post);
};

export const updatePost = async (req, res) => {
  const { title, body, image_url } = req.body;
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Not found" });

  // If image_url replaced, and old image is local, delete old file
  if (image_url && post.image_url && post.image_url !== image_url && post.image_url.includes("/uploads/")) {
    const imagePath = post.image_url.split("/uploads/").pop();
    const fullPath = path.join(uploadDir, imagePath);
    try { fs.unlinkSync(fullPath); } catch(e) {}
  }

  post.title = title;
  post.body = body;
  post.image_url = image_url;
  await post.save();
  res.json(post);
};

export const deletePost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Not found" });

  // Delete local image file if it exists
  if (post.image_url && post.image_url.includes("/uploads/")) {
    const imagePath = post.image_url.split("/uploads/").pop();
    const fullPath = path.join(uploadDir, imagePath);
    try { fs.unlinkSync(fullPath); } catch (e) {}
  }

  // Remove the post document itself from MongoDB
  await Post.deleteOne({ _id: post._id });

  res.json({ message: "Deleted" });
};

export const uploadImage = async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file" });
  const baseUrl = process.env.BASE_URL || `http://localhost:${process.env.PORT || 4000}`;
  const url = `${baseUrl}/${(process.env.UPLOAD_DIR || "uploads")}/${req.file.filename}`;
  res.json({ url });
};
