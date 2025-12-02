import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  title: { type: String, required: true },
  body: { type: String, default: "" },
  image_url: { type: String, default: "" },
  created_date: { type: Date, default: Date.now }
});

export default mongoose.model("Post", postSchema);
