import express from "express";
const router = express.Router();

let posts = [
  {
    id: 1,
    title: "First Post",
    content: "This is the content of the first post.",
  },
  {
    id: 2,
    title: "Second Post",
    content: "This is the content of the second post.",
  },
  {
    id: 3,
    title: "Third Post",
    content: "This is the content of the third post.",
  },
];
// Get all posts
router.get("/", (req, res) => {
  console.log(req.query);
  const limit = parseInt(req.query.limit);

  if (!isNaN(limit) && limit > 0) {
    res.status(200).json(posts.slice(0, limit));
    return;
  } else {
    res.status(200).json(posts);
    return;
  }
});

// Get single post by id
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find((post) => post.id === id);
  if (!post) {
    res.status(404).json({ message: "Post not found" });
    return;
  } else {
    res.status(200).json(post);
    return;
  }
});

// Create new post
router.post("/", (req, res) => {
  console.log(req.body);
  const newPost = {
    id: posts.length + 1,
    title: req.body.title,
    content: req.body.content,
  };
  if (!newPost.title || !newPost.content) {
    return res.status(400).json({ message: "Title and content are required" });
  } else {
    posts.push(newPost);
    return res.status(201).json({ message: "Post created successfully" });
  }
});

// Update a Post
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find((post) => post.id === id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  post.title = req.body.title;
  post.content = req.body.content;
  res.status(200).json({ message: "Post updated successfully", posts: posts });
});

// Delete a Post
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const postIndex = posts.findIndex((post) => post.id === id);

  if (postIndex === -1) {
    return res.status(404).json({ message: "Post not found" });
  }

  posts.splice(postIndex, 1);
  res.status(200).json({ message: "Post deleted successfully", posts: posts });
});

export default router;
