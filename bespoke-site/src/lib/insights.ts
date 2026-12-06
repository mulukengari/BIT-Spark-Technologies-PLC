export type Insight = {
  title: string;
  category: string;
  summary: string;
};

export const insightCategories = [
  "Cloud & Infrastructure",
  "Networking",
  "Cybersecurity",
  "Storage & Recovery",
  "Software & Workplace",
  "IT Planning",
];

export const insights: Insight[] = [
  {
    title: "Build a practical cloud readiness plan",
    category: "Cloud & Infrastructure",
    summary:
      "Start with application dependencies, data sensitivity, identity, connectivity, and operating responsibilities. Compare hosting options against those requirements before committing to a migration sequence.",
  },
  {
    title: "Design networks around users and workloads",
    category: "Networking",
    summary:
      "Map sites, users, applications, and traffic flows first. Redundancy, segmentation, wireless coverage, and monitoring can then be designed around how the organization actually works.",
  },
  {
    title: "Strengthen cybersecurity with layered controls",
    category: "Cybersecurity",
    summary:
      "Review identity, endpoint protection, network boundaries, data handling, and incident readiness together. Clear ownership and tested procedures help make individual security tools more effective.",
  },
  {
    title: "Choose storage to match data needs",
    category: "Storage & Recovery",
    summary:
      "Evaluate workloads by capacity, performance, availability, retention, and recovery requirements. A tiered design can help balance operational needs without treating all data alike.",
  },
  {
    title: "Plan Microsoft 365 and digital workplace changes",
    category: "Software & Workplace",
    summary:
      "Consider identity, collaboration, device management, information protection, licensing, and user adoption as connected parts of a workplace rollout.",
  },
  {
    title: "Make infrastructure refreshes easier to scope",
    category: "IT Planning",
    summary:
      "Inventory assets, dependencies, support status, capacity trends, and recovery needs before selecting replacements. A phased plan makes dependencies and priorities easier to communicate.",
  },
];
