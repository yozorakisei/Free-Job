import { Router } from "express";
import {
  createProposal,
  getMyProposals,
  updateProposalStatus,
} from "../controllers/proposalController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();

router.post("/", protect, authorize("freelancer"), createProposal);
router.get("/mine", protect, getMyProposals);
router.put("/:id/status", protect, updateProposalStatus);

export default router;
