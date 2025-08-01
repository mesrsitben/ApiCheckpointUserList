import React, { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data } = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        setUsers(data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchUsers();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <h1 className="text-3xl font-bold text-center mb-10">List of Users</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2  gap-6 max-w-6xl mx-auto place-items-center">
        {users.map((user) => (
          <div className="h-60  bg-white  rounded-xl w-full m-2 px-10 py-4  border-1 border-gray-200">
            <h1 className="text-xl font-semibold">{user.name}</h1>
            <p className="text-lg text-gray-700">{user.username}</p>

            <p className="text-lg text-gray-700">📧{user.email}</p>
            <p className="text-lg text-gray-700">
              📍{user.address.street}, {user.address.city}
            </p>
            <p className="text-lg text-gray-700">📞 {user.phone}</p>
            <p className="text-lg text-gray-700">🔗{user.website}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserList;
