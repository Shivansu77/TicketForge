import { Link, Outlet } from "react-router";
import { getCurrentUser, logout } from "../utils/auth";

export default function AppLayout() {
  const user = getCurrentUser();

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <nav className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
        <Link to="/dashboard" className="font-semibold">
          TicketForge
        </Link>

        <div className="flex items-center gap-4 text-sm">
          <Link to="/dashboard" className="hover:underline">
            Dashboard
          </Link>
          {user?.role === "ADMIN" && (
            <div className="flex gap-2">
            <Link to="/getAllUsers" className="hover:underline">
              All Users
            </Link>
            <Link to="/create-event" className="cursor-pointer hover:underline">
              Create Event
            </Link>
            <Link to="ShowEvents" className="cursor-pointer hover:underline">showEvents</Link>
            </div>
            
          )}
          <button onClick={logout} className="rounded bg-black px-3 py-1.5 text-white">
            Logout
          </button>
        </div>
      </nav>

      <Outlet />
    </div>
  );
}
