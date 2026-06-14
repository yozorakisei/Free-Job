import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import User from "./models/User.js";
import Job from "./models/Job.js";
import Proposal from "./models/Proposal.js";

const avatar = (seed) => `https://i.pravatar.cc/200?u=${seed}`;

const clients = [
  {
    name: "Acme Innovations",
    email: "client@workhub.dev",
    password: "password123",
    role: "client",
    location: "San Francisco, USA",
    avatar: avatar("acme"),
    bio: "A product studio building delightful software for startups.",
    rating: 4.9,
    reviewsCount: 31,
  },
  {
    name: "Nova Media",
    email: "nova@workhub.dev",
    password: "password123",
    role: "client",
    location: "London, UK",
    avatar: avatar("nova"),
    bio: "Digital agency for ambitious brands.",
    rating: 4.7,
    reviewsCount: 18,
  },
];

const freelancers = [
  {
    name: "Maya Patel",
    email: "freelancer@workhub.dev",
    password: "password123",
    role: "freelancer",
    title: "Senior Full-Stack Developer",
    location: "Berlin, Germany",
    avatar: avatar("maya"),
    bio: "8+ years building scalable web apps with React, Node and MongoDB.",
    hourlyRate: 65,
    skills: ["React", "Node.js", "MongoDB", "TypeScript", "AWS"],
    rating: 5.0,
    reviewsCount: 47,
  },
  {
    name: "Leo Carter",
    email: "leo@workhub.dev",
    password: "password123",
    role: "freelancer",
    title: "Product & UI/UX Designer",
    location: "Toronto, Canada",
    avatar: avatar("leo"),
    bio: "I design clean, conversion-focused interfaces. Figma wizard.",
    hourlyRate: 55,
    skills: ["Figma", "UI Design", "UX Research", "Prototyping", "Webflow"],
    rating: 4.8,
    reviewsCount: 29,
  },
  {
    name: "Sofia Rossi",
    email: "sofia@workhub.dev",
    password: "password123",
    role: "freelancer",
    title: "Mobile Engineer (React Native)",
    location: "Milan, Italy",
    avatar: avatar("sofia"),
    bio: "Shipping polished iOS & Android apps with React Native.",
    hourlyRate: 60,
    skills: ["React Native", "Expo", "Swift", "Kotlin", "Firebase"],
    rating: 4.9,
    reviewsCount: 22,
  },
  {
    name: "Daniel Kim",
    email: "daniel@workhub.dev",
    password: "password123",
    role: "freelancer",
    title: "Data Scientist & ML Engineer",
    location: "Seoul, South Korea",
    avatar: avatar("daniel"),
    bio: "Turning messy data into production ML. Python, PyTorch, SQL.",
    hourlyRate: 70,
    skills: ["Python", "PyTorch", "Pandas", "SQL", "MLOps"],
    rating: 4.7,
    reviewsCount: 15,
  },
];

const jobTemplates = [
  {
    title: "Build a SaaS dashboard with React & charts",
    category: "Web Development",
    description:
      "We need a responsive analytics dashboard built in React. Must include charts, filters, dark mode and a clean component library. Designs provided in Figma.",
    skills: ["React", "TypeScript", "Recharts", "Tailwind CSS"],
    budget: 4500,
    budgetType: "fixed",
    experienceLevel: "expert",
    duration: "1-3 months",
  },
  {
    title: "Redesign mobile app onboarding flow",
    category: "Design & Creative",
    description:
      "Looking for a product designer to rethink our onboarding. Goal is to improve activation. Deliverables: user flow, hi-fi Figma screens, prototype.",
    skills: ["Figma", "UI Design", "UX Research"],
    budget: 2200,
    budgetType: "fixed",
    experienceLevel: "intermediate",
    duration: "Less than 1 month",
  },
  {
    title: "React Native developer for fitness app (ongoing)",
    category: "Mobile Development",
    description:
      "Ongoing role to add features to our existing React Native fitness app. Experience with HealthKit and Firebase is a big plus.",
    skills: ["React Native", "Firebase", "Expo"],
    budget: 55,
    budgetType: "hourly",
    experienceLevel: "expert",
    duration: "3-6 months",
  },
  {
    title: "Set up CI/CD pipeline on AWS",
    category: "DevOps",
    description:
      "Need a DevOps engineer to set up automated deployment for a Node + React app using GitHub Actions, Docker and AWS ECS.",
    skills: ["AWS", "Docker", "GitHub Actions", "Node.js"],
    budget: 1800,
    budgetType: "fixed",
    experienceLevel: "expert",
    duration: "Less than 1 month",
  },
  {
    title: "Write SEO blog articles for tech startup",
    category: "Writing",
    description:
      "We publish 4 articles a month on developer tools. Looking for a writer who understands SaaS and can write engaging, well-researched posts.",
    skills: ["SEO", "Content Writing", "Copywriting"],
    budget: 40,
    budgetType: "hourly",
    experienceLevel: "intermediate",
    duration: "3-6 months",
  },
  {
    title: "Build a recommendation model for e-commerce",
    category: "Data Science",
    description:
      "Help us build a product recommendation engine. We have ~2 years of order data. Deliverable: trained model + API endpoint.",
    skills: ["Python", "PyTorch", "Pandas", "MLOps"],
    budget: 6000,
    budgetType: "fixed",
    experienceLevel: "expert",
    duration: "1-3 months",
  },
  {
    title: "Landing page design + Webflow build",
    category: "Design & Creative",
    description:
      "Design and build a high-converting marketing landing page in Webflow. Brand assets provided. Mobile-first, fast, animated.",
    skills: ["Webflow", "UI Design", "Prototyping"],
    budget: 1500,
    budgetType: "fixed",
    experienceLevel: "intermediate",
    duration: "Less than 1 month",
  },
  {
    title: "Full-stack MERN developer for marketplace MVP",
    category: "Web Development",
    description:
      "Build the MVP of a two-sided marketplace using MongoDB, Express, React and Node. Auth, listings, search and payments.",
    skills: ["React", "Node.js", "MongoDB", "Express"],
    budget: 8000,
    budgetType: "fixed",
    experienceLevel: "expert",
    duration: "3-6 months",
  },
  {
    title: "Google Ads & growth marketing specialist",
    category: "Marketing",
    description:
      "Manage and optimize our paid acquisition across Google and Meta. Monthly budget of $10k. Report on CAC and ROAS weekly.",
    skills: ["Google Ads", "Meta Ads", "Analytics"],
    budget: 50,
    budgetType: "hourly",
    experienceLevel: "intermediate",
    duration: "More than 6 months",
  },
];

// Seeds the currently-connected database. Caller manages the connection.
export const seedDatabase = async () => {
  console.log("Clearing existing data...");
  await Promise.all([
    User.deleteMany({}),
    Job.deleteMany({}),
    Proposal.deleteMany({}),
  ]);

  console.log("Creating users...");
  const createdClients = [];
  for (const c of clients) createdClients.push(await User.create(c));
  const createdFreelancers = [];
  for (const f of freelancers) createdFreelancers.push(await User.create(f));

  console.log("Creating jobs...");
  const createdJobs = [];
  for (let i = 0; i < jobTemplates.length; i++) {
    const owner = createdClients[i % createdClients.length];
    createdJobs.push(await Job.create({ ...jobTemplates[i], client: owner._id }));
  }

  console.log("Creating sample proposals...");
  const sampleProposals = [
    {
      job: createdJobs[0],
      freelancer: createdFreelancers[0],
      coverLetter:
        "I've built several React dashboards with charting and dark mode. I can start right away and deliver clean, well-tested components.",
      bidAmount: 4300,
      estimatedDays: 35,
    },
    {
      job: createdJobs[1],
      freelancer: createdFreelancers[1],
      coverLetter:
        "Onboarding redesign is my sweet spot. I'd start with a quick activation audit, then move to flows and hi-fi screens.",
      bidAmount: 2100,
      estimatedDays: 21,
    },
    {
      job: createdJobs[2],
      freelancer: createdFreelancers[2],
      coverLetter:
        "I've shipped 6 React Native apps including two fitness apps with HealthKit. Happy to do a paid trial week.",
      bidAmount: 52,
      estimatedDays: 90,
    },
  ];
  for (const p of sampleProposals) {
    await Proposal.create({
      job: p.job._id,
      freelancer: p.freelancer._id,
      coverLetter: p.coverLetter,
      bidAmount: p.bidAmount,
      estimatedDays: p.estimatedDays,
    });
    p.job.proposalsCount += 1;
    await p.job.save();
  }

  console.log("\n✓ Seed complete!");
  console.log("\nLogin with any of these (password: password123):");
  console.log("  Client     → client@workhub.dev");
  console.log("  Freelancer → freelancer@workhub.dev");
};

// CLI entrypoint: `npm run seed` against the MONGO_URI in .env
const isCLI = process.argv[1] && process.argv[1].endsWith("seed.js");
if (isCLI) {
  const { default: dotenv } = await import("dotenv");
  dotenv.config();
  connectDB()
    .then(seedDatabase)
    .then(() => mongoose.connection.close())
    .then(() => process.exit(0))
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
