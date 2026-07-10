const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

// ─────────────────────────────────────────────
// Helper: safe post select fields
// ─────────────────────────────────────────────
const POST_SELECT = {
  id: true,
  title: true,
  description: true,
  content: true,
  category: true,
  coverImage: true,
  published: true,
  createdAt: true,
  updatedAt: true,
  author: {
    select: { id: true, name: true, avatar: true },
  },
};

// ─────────────────────────────────────────────
// @route  GET /api/posts
// @desc   Get all published posts (public)
// @access Public
// ─────────────────────────────────────────────
const getAllPosts = async (req, res) => {
  try {
    const { category, search } = req.query;

    const where = { published: true };
    if (category) where.category = category;
    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    const posts = await prisma.post.findMany({
      where,
      select: POST_SELECT,
      orderBy: { createdAt: "desc" },
    });

    res.status(200).json({ posts });
  } catch (error) {
    console.error("getAllPosts error:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

// ─────────────────────────────────────────────
// @route  GET /api/posts/my
// @desc   Get current user's posts
// @access Protected
// ─────────────────────────────────────────────
const getMyPosts = async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      where: { authorId: req.user.id },
      select: POST_SELECT,
      orderBy: { createdAt: "desc" },
    });

    res.status(200).json({ posts });
  } catch (error) {
    console.error("getMyPosts error:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

// ─────────────────────────────────────────────
// @route  GET /api/posts/stats
// @desc   Get dashboard stats for current user
// @access Protected
// ─────────────────────────────────────────────
const getDashboardStats = async (req, res) => {
  try {
    const myPostsCount = await prisma.post.count({
      where: { authorId: req.user.id },
    });

    // Saved / liked counts from client-side localStorage; return 0 for now
    // These can be expanded later with DB-based like/save models
    res.status(200).json({
      stats: {
        myBlogs: myPostsCount,
        savedPosts: 0,
        likedPosts: 0,
        comments: 0,
      },
    });
  } catch (error) {
    console.error("getDashboardStats error:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

// ─────────────────────────────────────────────
// @route  GET /api/posts/:id
// @desc   Get a single post by ID (public)
// @access Public
// ─────────────────────────────────────────────
const getPostById = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid post ID." });

    const post = await prisma.post.findUnique({ where: { id }, select: POST_SELECT });
    if (!post) return res.status(404).json({ message: "Post not found." });

    res.status(200).json({ post });
  } catch (error) {
    console.error("getPostById error:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

// ─────────────────────────────────────────────
// @route  POST /api/posts
// @desc   Create a new blog post
// @access Protected
// ─────────────────────────────────────────────
const createPost = async (req, res) => {
  try {
    const { title, description, content, category, coverImage } = req.body;

    if (!title || !description || !content) {
      return res.status(400).json({ message: "Title, description, and content are required." });
    }

    const post = await prisma.post.create({
      data: {
        title: title.trim(),
        description: description.trim(),
        content: content.trim(),
        category: category || "Technology",
        coverImage: coverImage || null,
        authorId: req.user.id,
      },
      select: POST_SELECT,
    });

    res.status(201).json({ message: "Post published successfully!", post });
  } catch (error) {
    console.error("createPost error:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

// ─────────────────────────────────────────────
// @route  PUT /api/posts/:id
// @desc   Update own post
// @access Protected
// ─────────────────────────────────────────────
const updatePost = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid post ID." });

    const existing = await prisma.post.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ message: "Post not found." });
    if (existing.authorId !== req.user.id) {
      return res.status(403).json({ message: "You can only edit your own posts." });
    }

    const { title, description, content, category, coverImage } = req.body;

    const post = await prisma.post.update({
      where: { id },
      data: {
        ...(title && { title: title.trim() }),
        ...(description && { description: description.trim() }),
        ...(content && { content: content.trim() }),
        ...(category && { category }),
        ...(coverImage !== undefined && { coverImage: coverImage || null }),
      },
      select: POST_SELECT,
    });

    res.status(200).json({ message: "Post updated!", post });
  } catch (error) {
    console.error("updatePost error:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

// ─────────────────────────────────────────────
// @route  DELETE /api/posts/:id
// @desc   Delete own post
// @access Protected
// ─────────────────────────────────────────────
const deletePost = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid post ID." });

    const existing = await prisma.post.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ message: "Post not found." });
    if (existing.authorId !== req.user.id) {
      return res.status(403).json({ message: "You can only delete your own posts." });
    }

    await prisma.post.delete({ where: { id } });
    res.status(200).json({ message: "Post deleted successfully." });
  } catch (error) {
    console.error("deletePost error:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

module.exports = {
  getAllPosts,
  getMyPosts,
  getDashboardStats,
  getPostById,
  createPost,
  updatePost,
  deletePost,
};
