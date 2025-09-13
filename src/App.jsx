import React, { useEffect, useState } from "react";
import "./App.css";

const App = () => {
  const [users, setUsers] = useState([]);
  console.log(users, "user");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <>
      <h1 className="bg-pink-300 py-6 text-center text-3xl font-bold">
        Hlw Yeasin 🚀
      </h1>
      
      <h2 className="font-bold text-3xl">User List</h2>

      {users.map((user) => (
        <ul>
          <li className="text-2xl">{user.email}</li>
          <li className="text-2xl">{user.name}</li>
        </ul>
      ))}
    </>
  );
};

export default App