"use client";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center px-6 py-4 border-b border-slate-700 bg-slate-900">
      <h1 className="text-xl font-semibold text-indigo-400">
        Room Booker
      </h1>

      <button className="text-sm bg-slate-800 px-4 py-2 rounded-lg hover:bg-slate-700">
        Logout
      </button>
    </div>
  );
}