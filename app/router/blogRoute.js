const express = require("express");
const BlogController = require("../controller/BlogController");
const AuthCheck = require("../middleware/auth");
const AuthCheckAdmin = require("../middleware/adminAuthCheck");
const AuthCheckAuthor = require("../middleware/authorAuthCheck");

const router = express.Router();

router.post("/author/blog/create", AuthCheckAuthor, BlogController.submitBlog);
router.get("/admin/blog/submitted", AuthCheckAdmin, BlogController.getSubmittedBlogs);
router.patch("/admin/blog/publish/:id", AuthCheckAdmin, BlogController.publishBlog);

router.get("/blog", AuthCheck, BlogController.getPublishedBlogs);
router.get("/blog/:id", AuthCheck, BlogController.getPublishedBlogById);

module.exports = router;
