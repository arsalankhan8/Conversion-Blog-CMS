import React from "react";
import { Link } from "react-router-dom";

export default function PostCard({ post, onDelete }) {
  return (
    <div className="card p-4 flex flex-col gap-3">
      <div className="w-full h-40 overflow-hidden rounded-xl bg-black flex items-center justify-center">
        {post.image_url ? (
          <img src={post.image_url} alt="" className="w-full h-full object-cover" />
        ) : (
          <div className="text-white/50">No Image</div>
        )}
      </div>
      <div>
        <h4 className="font-bold text-lg">{post.title}</h4>
        <p className="text-sm text-white/70 mt-2">{truncate(post.body, 30)}</p>
      </div>
      <div className="flex gap-3 mt-auto">
        <Link to={`/editor/${post._id}`} className="px-3 py-2 rounded-xl border border-white/20">Edit</Link>
        <button onClick={() => onDelete(post._id)} className="px-3 py-2 rounded-xl bg-red-600">Delete</button>
      </div>
    </div>
  );
}

function truncate(text="", max=30){
  const words = text.trim().split(/\s+/);
  return words.length <= max ? text : words.slice(0,max).join(" ") + "…";
}
