import React from 'react';

export default function Navbar() {
  const token = localStorage.getItem('token');
  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/login';
  };

  return (
    <nav className="border-b border-gray-800 bg-[#0f1423] px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.href="/"}>
        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white">AI</div>
        <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          AI-CODE REVIEWER
        </span>
      </div>
      <div className="flex gap-4 items-center">
        {token ? (
          <>
            <button onClick={() => window.location.href="/dashboard"} className="text-sm text-gray-400 hover:text-white">Dashboard</button>
            <button onClick={() => window.location.href="/chat"} className="text-sm text-gray-400 hover:text-white">Review Playground</button>
            <button onClick={handleLogout} className="bg-red-950/40 text-red-400 border border-red-900/50 px-4 py-1.5 rounded-md text-sm hover:bg-red-900/50 transition">Logout</button>
          </>
        ) : (
          <>
            <button onClick={() => window.location.href="/login"} className="text-sm text-gray-300 hover:text-white">Login</button>
            <button onClick={() => window.location.href="/signup"} className="bg-indigo-600 text-white px-4 py-1.5 rounded-md text-sm font-medium hover:bg-indigo-500 transition">Sign Up</button>
          </>
        )}
      </div>
    </nav>
  );
}