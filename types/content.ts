export type ProjectCategory = "APIs & Services" | "Systems & Data" | "Developer Tools";

export interface Project {
  id: string;
  name: string;
  domain: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  gradient: string;
}

export interface PricingItem {
  label: string;
  detail: string;
  price: string;
  popular?: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
  output: string;
}

export interface AboutRow {
  label: string;
  value: string;
}

export interface PhotoItem {
  id: string;
  src: string;
  title: string;
  album: "Me" | "Wallpapers";
  date: string;
  favorite?: boolean;
}

export interface ContactLink {
  id: "email" | "github" | "tiktok" | "instagram";
  label: string;
  value: string;
  href: string;
}
