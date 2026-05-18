const Job = require("../models/jobModel");

// Get all jobs
exports.getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      $or: [
        { expiresAt: null },
        { expiresAt: { $gt: new Date() } }
      ]
    }).sort({ createdAt: -1 });
    res.json({ success: true, count: jobs.length, data: jobs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create a job
exports.createJob = async (req, res) => {
  try {
    const job = await Job.create(req.body);
    res.status(201).json({ success: true, data: job });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get single job
exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findOne({
      _id: req.params.id,
      $or: [
        { expiresAt: null },
        { expiresAt: { $gt: new Date() } }
      ]
    });
    if (!job) return res.status(404).json({ success: false, message: "Job not found" });
    res.json({ success: true, data: job });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Update a job
exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!job) return res.status(404).json({ success: false, message: "Job not found" });
    res.json({ success: true, data: job });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Delete a job
exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ success: false, message: "Job not found" });
    res.json({ success: true, message: "Job deleted successfully" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get dashboard stats
exports.getStats = async (req, res) => {
  try {
    const filter = {
      $or: [
        { expiresAt: null },
        { expiresAt: { $gt: new Date() } }
      ]
    };
    
    const totalJobs = await Job.countDocuments(filter);
    const activeJobs = await Job.countDocuments({ ...filter, isActive: true });
    const urgentJobs = await Job.countDocuments({ ...filter, isUrgent: true });
    
    // Calculate total openings
    const jobs = await Job.find(filter);
    const totalOpenings = jobs.reduce((acc, job) => acc + (job.openings || 0), 0);
    
    // Get recent jobs (last 5)
    const recentJobs = await Job.find(filter).sort({ createdAt: -1 }).limit(5);

    res.json({
      success: true,
      data: {
        totalJobs,
        activeJobs,
        urgentJobs,
        totalOpenings,
        recentJobs
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get job by slug
exports.getJobBySlug = async (req, res) => {
  try {
    const job = await Job.findOne({
      slug: req.params.slug,
      $or: [
        { expiresAt: null },
        { expiresAt: { $gt: new Date() } }
      ]
    });
    if (!job) return res.status(404).json({ success: false, message: "Job not found" });
    res.json({ success: true, data: job });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
