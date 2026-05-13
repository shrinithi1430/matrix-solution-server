const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  getAllBlogs,
  getBlogBySlug,
  createBlog,
  updateBlog,
  deleteBlog,
  getAllBlogsAdmin,
} = require("../controllers/blogController");

router.get("/", getAllBlogs);
router.get("/admin", authMiddleware, getAllBlogsAdmin);
router.get("/:slug", getBlogBySlug);
router.post("/create", authMiddleware, createBlog);
router.put("/:id", authMiddleware, updateBlog);
router.delete("/:id", authMiddleware, deleteBlog);

module.exports = router;
