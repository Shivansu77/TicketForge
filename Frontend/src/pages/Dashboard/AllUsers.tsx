import React from 'react'

const AllUsers = () => {

    const [users, setUsers] = React.useState([]);

    React.useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch("http://localhost:8000/auth/getAllUsers", {
                    method: "GET",
                    headers: { "Content-Type": "application/json" },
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
    <div>AllUsers
        <ul>
            {users.map((user: any) => (
                <li key={user.id}>{user.name} ({user.email} {user.role})</li>
            ))}
        </ul>
    </div>
  )
}

export default AllUsers