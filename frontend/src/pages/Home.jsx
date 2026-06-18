import React from 'react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 text-xs font-medium mb-6">
        ✨ Powered by Gemini 1.5 Flash
      </div>
      <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight max-w-3xl leading-tight mb-6">
        Review, Optimize & Debug Your Code <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Instantly</span>
      </h1>
      <p className="text-gray-400 text-lg max-w-xl mb-10">
        Stop pushing bugs to production. Let AI break down, grade, and optimize your code implementation inside a unified smart cockpit.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <button onClick={() => window.location.href = '/chat'} className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-8 py-3.5 rounded-lg shadow-lg shadow-indigo-600/20 transition-all duration-200">
          Code with AI
        </button>
        <button onClick={() => window.location.href = '/dashboard'} className="bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-200 font-medium px-8 py-3.5 rounded-lg transition">
          View Dashboard
        </button>
      </div>
    </div>
  );
}