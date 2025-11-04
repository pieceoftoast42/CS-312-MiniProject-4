import React, { useState } from "react";

export default function Signin({ onLogin }) {
  const [form, setForm] = useState({ userId: "", password: "" });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    fetch("http://localhost:8000/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) onLogin(data.user);
        else alert(data.message);
      });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Signin</h3>
      <input name="userId" placeholder="User ID" onChange={handleChange} />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} />
      <button type="submit">Signin</button>
    </form>
  );
}