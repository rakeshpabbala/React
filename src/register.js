import React, { useState } from "react";

export default function Register({ setPage }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.find((u) => u.email === email)) {
      alert("User already exists");
      return;
    }

    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful!");
    setPage("login");
  };

  return (
    <div className="flex flex-col items-center p-6 bg-white shadow-lg rounded-xl w-80">
      <h1 className="text-2xl font-bold mb-4">Register</h1>

      <input
        className="border p-2 mb-2 rounded w-full"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="border p-2 mb-2 rounded w-full"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        className="border p-2 mb-2 rounded w-full"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="bg-green-600 text-white px-4 py-2 rounded w-full mt-2"
        onClick={handleRegister}
      >
        Register
      </button>

      <p className="mt-4 text-sm">
        Already have an account? {" "}
        <span
          className="text-blue-600 cursor-pointer"
          onClick={() => setPage("login")}
        >
          Login
        </span>
      </p>
    </div>
  );
}