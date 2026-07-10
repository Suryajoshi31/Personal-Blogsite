const express = require("express");
const {
  getAllPosts,
  getMyPosts,
  getDashboardStats,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} = require("../controllers/post.controller");
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();

// ── Public ──────────────────────────────────
router.get("/", getAllPosts);
router.get("/:id", getPostById);

// ── Protected ────────────────────────────────
router.get("/my/posts", protect, getMyPosts);
router.get("/my/stats", protect, getDashboardStats);
router.post("/", protect, createPost);
router.put("/:id", protect, updatePost);
router.delete("/:id", protect, deletePost);

module.exports = router;
