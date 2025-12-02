import React from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";

export default function App() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between p-4 border-b border-white/10">
        <Link to="/dashboard" className="text-xl font-bold">Convrsion CMS</Link>
        <div className="flex items-center gap-3">
          {token ? (
            <>
              <button onClick={logout} className="px-4 py-2 rounded-xl border border-white/20">Logout</button>
            </>
          ) : (
            <Link to="/login" className="px-4 py-2 rounded-xl border border-white/20">Login</Link>
          )}
        </div>
      </header>

      <main className="p-4">
        <Outlet />
      </main>
    </div>
  );
}
