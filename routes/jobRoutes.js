const express = require("express");
const router = express.Router();
const {
  getAllJobs,
  createJob,
  getJobById,
  updateJob,
  deleteJob,
  getStats,
  getJobBySlug
} = require("../controllers/jobController");

router.route("/stats").get(getStats);
router.route("/slug/:slug").get(getJobBySlug);
router.route("/").get(getAllJobs).post(createJob);
router.route("/:id").get(getJobById).put(updateJob).delete(deleteJob);

module.exports = router;
