import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import Register from "./pages/Register/Register";
import Login from "./pages/Login/Login";
import Dashboard from "./pages/Dashboard/DashBoard";
import ProtectedRoute from "./components/ProtectedRoute";
import AllUsers from "./pages/Dashboard/AllUsers";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/getAllUsers" element={<ProtectedRoute allowedRoles={["ADMIN"]}><div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
          <h1 className="bg-emerald-500 text-white p-4">All Users</h1>
         <div className="text-gray-700"><AllUsers/></div>
        </div></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}
