import React, { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Login(){
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true); setErr("");
    try{
      const res = await api.post("/auth/login", { email, password });
      console.log("[LOGIN RESPONSE]", res.status, res.data);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch(err){
      console.error("[LOGIN ERROR]", {
        message: err.message,
        status: err.response?.status,
        data: err.response?.data
      });
      setErr(err.response?.data?.message || "Login failed");
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-md mx-auto py-12">
      <div className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Admin Login</h2>
        {err && <div className="text-red-400 mb-2">{err}</div>}
        <form onSubmit={submit} className="flex flex-col gap-3">
          <input required value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="p-3 rounded-xl bg-transparent border border-white/10"/>
          <input required value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Password" className="p-3 rounded-xl bg-transparent border border-white/10"/>
          <button className="mt-3 px-4 py-2 rounded-xl bg-accentTeal text-black" disabled={loading}>{loading ? "Loading..." : "Login"}</button>
        </form>
      </div>
    </div>
  );
}
