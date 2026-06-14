import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    client: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    category: {
      type: String,
      required: true,
      enum: [
        "Web Development",
        "Mobile Development",
        "Design & Creative",
        "Writing",
        "Marketing",
        "Data Science",
        "DevOps",
        "Other",
      ],
      default: "Other",
    },
    skills: { type: [String], default: [] },
    budget: { type: Number, required: true },
    budgetType: { type: String, enum: ["fixed", "hourly"], default: "fixed" },
    experienceLevel: {
      type: String,
      enum: ["entry", "intermediate", "expert"],
      default: "intermediate",
    },
    duration: { type: String, default: "1-3 months" },
    status: {
      type: String,
      enum: ["open", "in_progress", "closed"],
      default: "open",
    },
    proposalsCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

jobSchema.index({ title: "text", description: "text", skills: "text" });

export default mongoose.model("Job", jobSchema);
