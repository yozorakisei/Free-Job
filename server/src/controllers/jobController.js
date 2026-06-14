import asyncHandler from "express-async-handler";
import Job from "../models/Job.js";
import Proposal from "../models/Proposal.js";

// @route GET /api/jobs  (public, with search + filters + pagination)
export const getJobs = asyncHandler(async (req, res) => {
  const {
    search,
    category,
    budgetType,
    experienceLevel,
    minBudget,
    maxBudget,
    sort = "newest",
    page = 1,
    limit = 9,
  } = req.query;

  const query = { status: "open" };
  if (search) query.$text = { $search: search };
  if (category) query.category = category;
  if (budgetType) query.budgetType = budgetType;
  if (experienceLevel) query.experienceLevel = experienceLevel;
  if (minBudget || maxBudget) {
    query.budget = {};
    if (minBudget) query.budget.$gte = Number(minBudget);
    if (maxBudget) query.budget.$lte = Number(maxBudget);
  }

  const sortMap = {
    newest: { createdAt: -1 },
    oldest: { createdAt: 1 },
    budget_high: { budget: -1 },
    budget_low: { budget: 1 },
  };

  const pageNum = Math.max(1, Number(page));
  const perPage = Math.min(50, Number(limit));
  const total = await Job.countDocuments(query);
  const jobs = await Job.find(query)
    .populate("client", "name avatar location rating")
    .sort(sortMap[sort] || sortMap.newest)
    .skip((pageNum - 1) * perPage)
    .limit(perPage);

  res.json({
    jobs,
    page: pageNum,
    pages: Math.ceil(total / perPage) || 1,
    total,
  });
});

// @route GET /api/jobs/:id
export const getJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id).populate(
    "client",
    "name avatar location rating reviewsCount createdAt"
  );
  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }
  res.json(job);
});

// @route POST /api/jobs  (client only)
export const createJob = asyncHandler(async (req, res) => {
  const job = await Job.create({ ...req.body, client: req.user._id });
  res.status(201).json(job);
});

// @route PUT /api/jobs/:id  (owner only)
export const updateJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }
  if (job.client.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not authorized to edit this job");
  }
  Object.assign(job, req.body);
  await job.save();
  res.json(job);
});

// @route DELETE /api/jobs/:id  (owner only)
export const deleteJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }
  if (job.client.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not authorized to delete this job");
  }
  await job.deleteOne();
  await Proposal.deleteMany({ job: job._id });
  res.json({ message: "Job removed" });
});

// @route GET /api/jobs/mine/posted  (client's own jobs)
export const getMyJobs = asyncHandler(async (req, res) => {
  const jobs = await Job.find({ client: req.user._id }).sort({ createdAt: -1 });
  res.json(jobs);
});
