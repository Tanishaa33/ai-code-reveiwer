import { Outlet, Link } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#f8f8fb]">
      <nav className="bg-[#07102B] text-white px-8 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          AI-CODE REVIEWER
        </Link>

        <div className="flex gap-4">
          <Link to="/" className="hover:text-purple-300">
            Home
          </Link>

          <Link to="/chat" className="hover:text-purple-300">
            Chat
          </Link>
        </div>
      </nav>

      <main>
        <Outlet />
      </main>
    </div>
  );
}