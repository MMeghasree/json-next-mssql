"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.log("Fetch error:", err));
  }, []);

  const storeUsers = async () => {
    const res = await fetch("/api/storeUsers", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(users),
    });

    const data = await res.json();

    if (!res.ok) {
      alert("Error: " + data.error);
    } else {
      alert(data.message);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Users List</h1>

      <button
        onClick={storeUsers}
        style={{
          padding: "10px",
          marginBottom: "20px",
          cursor: "pointer",
        }}
      >
        Store Users in MSSQL
      </button>

      <ul>
        {users.map((u) => (
          <li key={u.id}>
            ID: {u.id} | Name: {u.name} | Email: {u.email} | City:{" "}
            {u?.address?.city}
          </li>
        ))}
      </ul>
    </div>
  );
}