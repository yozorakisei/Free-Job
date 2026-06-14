import { Router } from "express";
import {
  getJobs,
  getJob,
  createJob,
  updateJob,
  deleteJob,
  getMyJobs,
} from "../controllers/jobController.js";
import { getJobProposals } from "../controllers/proposalController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();

router.get("/", getJobs);
router.get("/mine/posted", protect, getMyJobs);
router.post("/", protect, authorize("client"), createJob);
router.get("/:id", getJob);
router.put("/:id", protect, updateJob);
router.delete("/:id", protect, deleteJob);
router.get("/:jobId/proposals", protect, getJobProposals);

export default router;
