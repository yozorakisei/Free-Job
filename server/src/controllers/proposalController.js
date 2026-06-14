import asyncHandler from "express-async-handler";
import Proposal from "../models/Proposal.js";
import Job from "../models/Job.js";

// @route POST /api/proposals  (freelancer applies to a job)
export const createProposal = asyncHandler(async (req, res) => {
  const { job: jobId, coverLetter, bidAmount, estimatedDays } = req.body;

  const job = await Job.findById(jobId);
  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }
  if (job.status !== "open") {
    res.status(400);
    throw new Error("This job is no longer accepting proposals");
  }
  if (job.client.toString() === req.user._id.toString()) {
    res.status(400);
    throw new Error("You cannot apply to your own job");
  }

  const already = await Proposal.findOne({ job: jobId, freelancer: req.user._id });
  if (already) {
    res.status(400);
    throw new Error("You have already submitted a proposal for this job");
  }

  const proposal = await Proposal.create({
    job: jobId,
    freelancer: req.user._id,
    coverLetter,
    bidAmount,
    estimatedDays,
  });
  job.proposalsCount += 1;
  await job.save();

  res.status(201).json(proposal);
});

// @route GET /api/proposals/job/:jobId  (job owner sees proposals)
export const getJobProposals = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.jobId);
  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }
  if (job.client.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not authorized to view proposals for this job");
  }
  const proposals = await Proposal.find({ job: req.params.jobId })
    .populate("freelancer", "name avatar title location hourlyRate rating skills")
    .sort({ createdAt: -1 });
  res.json(proposals);
});

// @route GET /api/proposals/mine  (freelancer's submitted proposals)
export const getMyProposals = asyncHandler(async (req, res) => {
  const proposals = await Proposal.find({ freelancer: req.user._id })
    .populate({
      path: "job",
      select: "title budget budgetType status category",
      populate: { path: "client", select: "name avatar" },
    })
    .sort({ createdAt: -1 });
  res.json(proposals);
});

// @route PUT /api/proposals/:id/status  (job owner accepts/rejects)
export const updateProposalStatus = asyncHandler(async (req, res) => {
  const { status } = req.body; // "accepted" | "rejected"
  const proposal = await Proposal.findById(req.params.id).populate("job");
  if (!proposal) {
    res.status(404);
    throw new Error("Proposal not found");
  }
  if (proposal.job.client.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not authorized");
  }
  proposal.status = status;
  await proposal.save();

  if (status === "accepted") {
    await Job.findByIdAndUpdate(proposal.job._id, { status: "in_progress" });
    await Proposal.updateMany(
      { job: proposal.job._id, _id: { $ne: proposal._id } },
      { status: "rejected" }
    );
  }
  res.json(proposal);
});
