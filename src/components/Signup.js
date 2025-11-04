import React, { useState } from "react";

export default function Signup() {
  const [form, setForm] = useState({ userId: "", password: "", name: "" });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    fetch("http://localhost:8000/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then(res => res.json())
      .then(data => alert(data.message));
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Signup</h3>
      <input name="userId" placeholder="User ID" onChange={handleChange} />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} />
      <input name="name" placeholder="Name" onChange={handleChange} />
      <button type="submit">Signup</button>
    </form>
  );
}