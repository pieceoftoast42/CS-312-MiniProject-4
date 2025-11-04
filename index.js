import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
const port = 8000;

app.use(cors());
app.use(bodyParser.json());

//"database"
let users = [];
let posts = [];

//signup
app.post("/signup", (req, res) => {
  const { userId, password, name } = req.body;
  if (users.find(u => u.userId === userId)) {
    return res.status(400).json({ success: false, message: "User already exists" });
  }
  users.push({ userId, password, name });
  res.json({ success: true, message: "Signup successful" });
});

//signin
app.post("/signin", (req, res) => {
  const { userId, password } = req.body;
  const user = users.find(u => u.userId === userId && u.password === password);
  if (user) res.json({ success: true, user });
  else res.status(401).json({ success: false, message: "Invalid credentials" });
});

//get all posts
app.get("/blogs", (req, res) => {
  res.json(posts);
});

//create a new post
app.post("/blogs", (req, res) => {
  const { title, content, userId } = req.body;
  const id = posts.length + 1;
  posts.push({ id, title, content, userId });
  res.json({ success: true, message: "Post created", id });
});

//edit post
app.put("/blogs/:id", (req, res) => {
  const postId = parseInt(req.params.id);
  const { title, content, userId } = req.body;
  const post = posts.find(p => p.id === postId);

  if (!post) return res.status(404).json({ success: false, message: "Post not found" });
  if (post.userId !== userId)
    return res.status(403).json({ success: false, message: "Unauthorized" });

  post.title = title;
  post.content = content;
  res.json({ success: true, message: "Post updated" });
});

//delete post
app.delete("/blogs/:id", (req, res) => {
  const postId = parseInt(req.params.id);
  const { userId } = req.body;
  const index = posts.findIndex(p => p.id === postId);

  if (index === -1) return res.status(404).json({ success: false, message: "Post not found" });
  if (posts[index].userId !== userId)
    return res.status(403).json({ success: false, message: "Unauthorized" });

  posts.splice(index, 1);
  res.json({ success: true, message: "Post deleted" });
});

app.listen(port, () => console.log(`Server running on port ${port}`));