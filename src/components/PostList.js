import React, { useEffect, useState } from "react";

export default function PostList({ userId }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/blogs")
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);

  const handleDelete = id => {
    fetch(`http://localhost:8000/blogs/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId }),
    })
      .then(() => setPosts(posts.filter(p => p.id !== id)));
  };

  return (
    <div>
      <h3>All Posts</h3>
      {posts.map(p => (
        <div key={p.id}>
          <h4>{p.title}</h4>
          <p>{p.content}</p>
          {p.userId === userId && (
            <button onClick={() => handleDelete(p.id)}>Delete</button>
          )}
        </div>
      ))}
    </div>
  );
}