const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  posterImage: String,
  applicationLink: String,
  jobType: { type: String, required: true },
  industry: String,
  department: String,
  roleCategory: String,
  openings: { type: Number, default: 1 },
  location: String,
  workMode: { type: String, enum: ['On-site', 'Remote', 'Hybrid'], default: 'On-site' },
  isFeatured: { type: Boolean, default: false },
  isUrgent: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  
  // Extended fields
  salary: String,
  salaryType: { type: String, default: 'Per Month' },
  experience: String,
  qualification: String,
  responsibilities: String,
  description: String,
  
  status: { type: String, default: 'Published' },
  createdAt: { type: Date, default: Date.now },
  expiresAt: { type: Date }
});

module.exports = mongoose.model("Job", jobSchema);
