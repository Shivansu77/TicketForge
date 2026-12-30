import { useEffect, useState } from "react";

type User = {
  id: number;
  name: string | null;
  email: string;
  role: string;
};

const AllUsers = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:8000/auth/getAllUsers", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    fetchUsers();
  }, []);

  return (
    <main className="min-h-screen bg-white p-6">
      <h1 className="mb-4 text-xl font-semibold">All Users</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} ({user.email} - {user.role})
          </li>
        ))}
      </ul>
    </main>
  );
};

export default AllUsers;
