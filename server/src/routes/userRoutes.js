import { Router } from "express";
import {
  getFreelancers,
  getUser,
  updateProfile,
} from "../controllers/userController.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.get("/freelancers", getFreelancers);
router.put("/profile", protect, updateProfile);
router.get("/:id", getUser);

export default router;
