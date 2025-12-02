import React, { useEffect, useState } from "react";
import api from "../api/api";
import { useNavigate, useParams } from "react-router-dom";

export default function Editor(){
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState({ title:"", body:"", image_url:"" });
  const [loading, setLoading] = useState(!!id);
  const [saving, setSaving] = useState(false);
  const [file, setFile] = useState(null);

  useEffect(()=>{
    if(!id) return;
    (async ()=> {
      try{
        const res = await api.get(`/posts/${id}`);
        setPost(res.data);
      } catch(e){
        console.error(e);
      } finally { setLoading(false); }
    })();
  }, [id]);

  const uploadFile = async () => {
    if(!file) return null;
    const fd = new FormData();
    fd.append("image", file);
    const res = await api.post("/posts/upload", fd, {
      headers: { "Content-Type": "multipart/form-data" }
    });
    return res.data.url;
  };

  const save = async () => {
    setSaving(true);
    try {
      let imageUrl = post.image_url;
      if (file) imageUrl = await uploadFile();

      const payload = { title: post.title, body: post.body, image_url: imageUrl };

      if (id) {
        await api.put(`/posts/${id}`, payload);
      } else {
        await api.post("/posts", payload);
      }
      navigate("/dashboard");
    } catch(e){
      console.error(e);
    } finally { setSaving(false); }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="card p-6 flex flex-col gap-4">
        <h2 className="text-2xl font-bold">{id ? "Edit Post" : "New Post"}</h2>
        <input value={post.title} onChange={e=>setPost({...post, title:e.target.value})} placeholder="Title" className="p-3 rounded-xl bg-transparent border border-white/10" />
        <textarea value={post.body} onChange={e=>setPost({...post, body:e.target.value})} rows="8" placeholder="Body" className="p-3 rounded-xl bg-transparent border border-white/10" />
        <div className="flex gap-4 items-center">
          <input type="file" accept="image/*" onChange={e=>setFile(e.target.files[0])} />
          {post.image_url && !file && <img src={post.image_url} alt="" className="h-20 rounded-lg object-cover" />}
          {file && <div className="text-sm">{file.name}</div>}
        </div>
        <div className="flex gap-3">
          <button onClick={save} disabled={saving} className="px-4 py-2 rounded-xl bg-accentTeal text-black">{saving ? "Saving..." : "Save/Publish"}</button>
          <button onClick={()=>navigate("/dashboard")} className="px-4 py-2 rounded-xl border">Back</button>
        </div>
      </div>
    </div>
  );
}
