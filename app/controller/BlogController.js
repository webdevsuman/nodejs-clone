const Blog = require("../models/Blog");

class BlogController {
  async submitBlog(req, res) {
    try {
      const { title, content } = req.body;

      if (!title || !content) {
        return res.status(400).json({
          status: false,
          message: "Title and content are required",
        });
      }

      const blog = await Blog.create({
        title,
        content,
        authorName: req.author.name,
        isPublished: false,
      });

      return res.status(201).json({
        status: true,
        message: "Blog submitted successfully",
        data: blog,
      });
    } catch (error) {
      return res.status(500).json({
        status: false,
        message: error.message,
      });
    }
  }

  async getSubmittedBlogs(req, res) {
    try {
      const blogs = await Blog.find({ isPublished: false });

      return res.status(200).json({
        status: true,
        message: "Submitted blogs fetched successfully",
        total: blogs.length,
        data: blogs,
      });
    } catch (error) {
      return res.status(500).json({
        status: false,
        message: error.message,
      });
    }
  }

  async publishBlog(req, res) {
    try {
      const id = req.params.id;
      const blog = await Blog.findById(id);

      if (!blog) {
        return res.status(404).json({
          status: false,
          message: "Blog not found",
        });
      }

      if (blog.isPublished) {
        return res.status(400).json({
          status: false,
          message: "Blog is already published",
        });
      }

      blog.isPublished = true;
      await blog.save();

      return res.status(200).json({
        status: true,
        message: "Blog published successfully",
        data: blog,
      });
    } catch (error) {
      return res.status(500).json({
        status: false,
        message: error.message,
      });
    }
  }

  async getPublishedBlogs(req, res) {
    try {
      if (req.user.role !== "user") {
        return res.status(403).json({
          status: false,
          message: "Only users can view published blogs",
        });
      }

      const blogs = await Blog.find({ isPublished: true });

      return res.status(200).json({
        status: true,
        message: "Published blogs fetched successfully",
        total: blogs.length,
        data: blogs,
      });
    } catch (error) {
      return res.status(500).json({
        status: false,
        message: error.message,
      });
    }
  }

  async getPublishedBlogById(req, res) {
    try {
      if (req.user.role !== "user") {
        return res.status(403).json({
          status: false,
          message: "Only users can view published blogs",
        });
      }

      const id = req.params.id;
      const blog = await Blog.findOne({ _id: id, isPublished: true });

      if (!blog) {
        return res.status(404).json({
          status: false,
          message: "Published blog not found",
        });
      }

      return res.status(200).json({
        status: true,
        message: "Published blog fetched successfully",
        data: blog,
      });
    } catch (error) {
      return res.status(500).json({
        status: false,
        message: error.message,
      });
    }
  }
}

module.exports = new BlogController();
