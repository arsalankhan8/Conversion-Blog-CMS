import React, { useEffect, useState } from "react";
import api from "../api/api";
import PostCard from "../components/PostCard";
import ConfirmDialog from "../components/ConfirmDialog";
import { useNavigate } from "react-router-dom";

export default function Dashboard(){
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [delId, setDelId] = useState(null);
  const navigate = useNavigate();

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await api.get("/posts");
      const data = Array.isArray(res.data) ? res.data : [];
      setPosts(data);
    } catch (err) {
      console.error(err);
      setPosts([]); // optional: ensure it's always an array
    } finally {
      setLoading(false);
    }
  };

  useEffect(()=>{ fetchPosts(); }, []);

  const confirmDelete = (id) => setDelId(id);
  const doDelete = async () => {
    try {
      await api.delete(`/posts/${delId}`);
      setPosts(posts.filter(p => p._id !== delId));
      setDelId(null);
    } catch(err) {
      console.error(err);
      setDelId(null);
    }
  };

  return (
    <div>
      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-2xl font-bold">All Posts</h2>
        <div className="flex gap-2">
          <button onClick={()=>navigate("/editor")} className="px-4 py-2 rounded-xl bg-accentTeal text-black">New Post</button>
        </div>
      </div>

      {loading ? <div>Loading...</div> : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Array.isArray(posts) && posts.map(p => (
            <PostCard key={p._id} post={p} onDelete={confirmDelete} />
          ))}
        </div>
      )}

      <ConfirmDialog open={!!delId} title="Delete this post?" onConfirm={doDelete} onCancel={()=>setDelId(null)} />
    </div>
  );
}
