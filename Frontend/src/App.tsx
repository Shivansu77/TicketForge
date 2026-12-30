import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router";
import AppLayout from "./components/AppLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import AllUsers from "./pages/Admin/AllUsers";
import Dashboard from "./pages/Dashboard/DashBoard";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import { getHomePath } from "./utils/auth";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to={getHomePath()} replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
              <Route path="/getAllUsers" element={<AllUsers />} />
            </Route>
          </Route>
        </Route>

        <Route
          path="/unauthorized"
          element={
            <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-white">
              <h1 className="text-xl font-semibold">Unauthorized</h1>
              <Link to="/dashboard" className="text-sm underline">
                Back to dashboard
              </Link>
            </main>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
