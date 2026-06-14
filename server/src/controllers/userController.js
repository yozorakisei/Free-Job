import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import Job from "../models/Job.js";

// @route GET /api/users/freelancers  (browse talent)
export const getFreelancers = asyncHandler(async (req, res) => {
  const { search, skill, limit = 12 } = req.query;
  const query = { role: "freelancer" };
  if (skill) query.skills = skill;
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: "i" } },
      { title: { $regex: search, $options: "i" } },
      { skills: { $regex: search, $options: "i" } },
    ];
  }
  const freelancers = await User.find(query)
    .sort({ rating: -1 })
    .limit(Math.min(50, Number(limit)));
  res.json(freelancers);
});

// @route GET /api/users/:id  (public profile)
export const getUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }
  const jobsPosted =
    user.role === "client" ? await Job.countDocuments({ client: user._id }) : 0;
  res.json({ user, jobsPosted });
});

// @route PUT /api/users/profile  (update own profile)
export const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const fields = [
    "name",
    "title",
    "bio",
    "avatar",
    "location",
    "hourlyRate",
    "skills",
  ];
  fields.forEach((f) => {
    if (req.body[f] !== undefined) user[f] = req.body[f];
  });
  await user.save();
  res.json(user);
});
