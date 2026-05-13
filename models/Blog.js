const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
    },
    shortDescription: {
      type: String,
      default: "",
    },
    content: {
      type: String,
      default: "",
    },
    coverImage: {
      type: String,
      default: "",
    },
    company: {
      type: String,
      default: "",
    },
    location: {
      type: String,
      default: "",
    },
    jobType: {
      type: String,
      enum: ["Full-time", "Part-time", "Contract", "Remote", "Internship", "Hybrid"],
      default: "Full-time",
    },
    experienceLevel: {
      type: String,
      enum: ["Entry", "Mid", "Senior", "Manager", "Director"],
      default: "Entry",
    },
    salaryRange: {
      type: String,
      default: "",
    },
    category: {
      type: String,
      default: "",
    },
    applicationUrl: {
      type: String,
      default: "",
    },
    responsibilities: {
      type: String,
      default: "",
    },
    requirements: {
      type: String,
      default: "",
    },
    benefits: {
      type: String,
      default: "",
    },
    author: {
      type: String,
      default: "Admin",
    },
    tags: {
      type: [String],
      default: [],
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Blog", blogSchema);
