import React, { useEffect, useState } from 'react';

export default function Dashboard() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/reviews/history', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) setHistory(data);
    };
    fetchHistory();
  }, []);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Metrics Dashboard</h2>
      
      {history.length === 0 ? (
        <p className="text-gray-500">Run code analyses to render system dashboard timelines.</p>
      ) : (
        <div className="space-y-8">
          {/* Latest Metric Summary Card */}
          <div className="bg-[#0f1423] border border-gray-800 p-6 rounded-xl">
            <h3 className="text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wider">Latest Run Execution Comparison</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end h-40 border-b border-gray-800 pb-2">
              <div className="flex flex-col items-center">
                <div className="w-full bg-red-950/50 border border-red-800/60 rounded-t-md" style={{ height: `${history[0].analysis.workingBefore}%` }} />
                <span className="text-xs text-gray-400 mt-2">Your Code Quality ({history[0].analysis.workingBefore}%)</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-full bg-emerald-950/50 border border-emerald-800/60 rounded-t-md" style={{ height: `${history[0].analysis.workingAfter}%` }} />
                <span className="text-xs text-gray-400 mt-2">Target Optimized Score ({history[0].analysis.workingAfter}%)</span>
              </div>
            </div>
          </div>

          {/* Historical Log list */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Review History Log</h3>
            {history.map((item, idx) => (
              <div key={idx} className="bg-[#0f1423] border border-gray-800 p-4 rounded-lg space-y-2">
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>Run #{history.length - idx}</span>
                  <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="text-sm"><strong className="text-amber-500">Problem:</strong> {item.analysis.problem}</p>
                <p className="text-sm"><strong className="text-indigo-400">Solution:</strong> {item.analysis.solution}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}