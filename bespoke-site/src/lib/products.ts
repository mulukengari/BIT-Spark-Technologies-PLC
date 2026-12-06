import {
  AppWindow,
  Cloud,
  HardDrive,
  Network,
  Server,
  ShieldCheck,
  Database,
  type LucideIcon,
} from "lucide-react";

export type ProductCategory = {
  id: string;
  title: string;
  productType: string;
  description: string;
  icon: LucideIcon;
};

export const productCategories: ProductCategory[] = [
  {
    id: "enterprise-servers",
    title: "Enterprise Servers",
    productType: "Compute hardware",
    description:
      "Server platforms for business applications, virtualization, and data center workloads.",
    icon: Server,
  },
  {
    id: "enterprise-storage",
    title: "Enterprise Storage",
    productType: "Storage hardware",
    description:
      "Storage solutions planned around capacity, performance, availability, and data protection.",
    icon: HardDrive,
  },
  {
    id: "data-center-infrastructure",
    title: "Data Center Infrastructure",
    productType: "Infrastructure",
    description:
      "Integrated compute, racks, power, cooling, and facility infrastructure planning.",
    icon: Database,
  },
  {
    id: "networking-equipment",
    title: "Networking Equipment",
    productType: "Network hardware",
    description:
      "Wired, wireless, routing, and switching equipment selected for your network requirements.",
    icon: Network,
  },
  {
    id: "cybersecurity-products",
    title: "Cybersecurity Products",
    productType: "Security hardware and software",
    description:
      "Security platforms and controls scoped to protect networks, users, devices, and data.",
    icon: ShieldCheck,
  },
  {
    id: "backup-disaster-recovery",
    title: "Backup & Disaster Recovery",
    productType: "Data protection",
    description:
      "Backup and recovery technologies selected to support retention and continuity requirements.",
    icon: Database,
  },
  {
    id: "software-licensing",
    title: "Software & Licensing",
    productType: "Software and licensing",
    description:
      "Business software and licensing requirements reviewed with your users, systems, and lifecycle needs.",
    icon: AppWindow,
  },
  {
    id: "cloud-infrastructure",
    title: "Cloud Infrastructure",
    productType: "Cloud services",
    description:
      "Cloud and hybrid infrastructure options aligned to application, security, and operational needs.",
    icon: Cloud,
  },
];

export const productTypes = [
  ...new Set(productCategories.map(({ productType }) => productType)),
];
