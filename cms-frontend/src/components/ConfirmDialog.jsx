import React from "react";

export default function ConfirmDialog({ open, title, onConfirm, onCancel }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center z-[9000]">
      <div
        className="absolute inset-0 backdrop-blur-sm bg-black/70"
        onClick={onCancel}
      ></div>
      <div className="card p-6 z-10 w-11/12 max-w-md bg-[#021515] border border-white/10">
        <h3 className="text-lg font-bold mb-4 text-white">{title}</h3>
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-xl border border-white/20 text-white/80 hover:bg-white/5"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-xl bg-accentTeal text-black hover:bg-[#00f0f0]"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
