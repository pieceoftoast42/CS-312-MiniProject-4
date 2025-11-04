import React, { useState } from "react";

export default function BlogPostForm({ userId }) {
  const [form, setForm] = useState({ title: "", content: "" });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    fetch("http://localhost:8000/blogs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, userId }),
    }).then(() => setForm({ title: "", content: "" }));
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Create Post</h3>
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
      <textarea name="content" placeholder="Content" value={form.content} onChange={handleChange} />
      <button type="submit">Post</button>
    </form>
  );
}