import React, { useState } from 'react';

export default function CodeChat() {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
    if (!code.trim()) return;
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/reviews/analyze', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ code })
      });
      const data = await res.json();
      if (res.ok) {
        setResult(data.analysis);
      } else {
        alert(data.message || "Failed to analyze code. Make sure you're logged in!");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6 h-[calc(100vh-80px)]">
      {/* Left Input Panel */}
      <div className="flex flex-col border border-gray-800 bg-[#0f1423] rounded-xl p-4">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-semibold text-gray-300">Paste Your Snippet</span>
          <button onClick={handleAnalyze} disabled={loading} className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-gray-700 text-white text-xs font-semibold px-4 py-2 rounded-md transition">
            {loading ? 'Analyzing Code...' : 'Submit Code'}
          </button>
        </div>
        <textarea 
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="// Paste problematic code here..."
          className="flex-1 w-full p-4 bg-[#090d16] border border-gray-800 text-gray-300 font-mono text-sm rounded-lg focus:outline-none focus:border-indigo-500 resize-none"
        />
      </div>

      {/* Right AI Review Feed Panel */}
      <div className="flex flex-col border border-gray-800 bg-[#0f1423] rounded-xl p-4 overflow-y-auto">
        <h3 className="text-sm font-semibold text-gray-300 mb-4">AI Chatbot Analysis</h3>
        
        {!result && !loading && (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-500 text-sm">
            <span>No code analyzed yet. Put your script on the left side to compile metrics.</span>
          </div>
        )}

        {loading && (
          <div className="flex-1 flex items-center justify-center text-indigo-400 text-sm animate-pulse">
            <span>Gemini engine is reviewing architecture blocks...</span>
          </div>
        )}

        {result && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#141b2e] border border-gray-800 p-4 rounded-lg text-center">
                <span className="block text-xs text-gray-400 uppercase tracking-wider mb-1">Your Code Health</span>
                <span className="text-3xl font-bold text-red-400">{result.workingBefore}%</span>
              </div>
              <div className="bg-[#141b2e] border border-gray-800 p-4 rounded-lg text-center">
                <span className="block text-xs text-gray-400 uppercase tracking-wider mb-1">Post Review Target</span>
                <span className="text-3xl font-bold text-emerald-400">{result.workingAfter}%</span>
              </div>
            </div>

            <div className="bg-[#141b2e] border-l-4 border-amber-500 p-4 rounded-r-lg">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-500 mb-1">Identified Problem</h4>
              <p className="text-sm text-gray-300">{result.problem}</p>
            </div>

            <div className="bg-[#141b2e] border-l-4 border-indigo-500 p-4 rounded-r-lg">
              <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-500 mb-1">Proposed Optimization</h4>
              <p className="text-sm text-gray-300">{result.solution}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}