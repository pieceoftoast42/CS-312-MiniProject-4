import React, { useState } from "react";
import Signup from "./components/Signup";
import Signin from "./components/Signin";
import BlogPostForm from "./components/BlogPostForm";
import PostList from "./components/PostList";

function App() {
  const [user, setUser] = useState(null);

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Open Blog Posting</h1>

      {!user ? (
        <>
          <Signup />
          <hr />
          <Signin setUser={setUser} />
        </>
      ) : (
        <>
          <h2>Welcome, {user.name}</h2>
          <BlogPostForm user={user} />
          <hr />
          <PostList user={user} />
        </>
      )}
    </div>
  );
}

export default App;