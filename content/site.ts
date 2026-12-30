import type { StaticImageData } from "next/image";
import hisaab from "@/images/hisaab.webp";
import lumifaith from "@/images/lumifaith.webp";
import moments from "@/images/moments.webp";
import placecloud from "@/images/placecloud.webp";
import podcast from "@/images/podcast.webp";

/*
 * Everything you are likely to edit lives in this file.
 *
 * Links left as "" are still to be filled in. They show on the page exactly
 * as designed, but do nothing when clicked until a URL is added here.
 */

export const site = {
  name: "Shubh",
  role: "Product Designer",
  location: "Bareilly, India",
  title: "Shubh, Product Designer",
  description:
    "Shubh is a product designer in Bareilly, India, who started as a developer. 60+ apps, web apps and landing pages designed in the last two years.",
};

/** Your email address, e.g. "hello@example.com". */
export const email = "";

export const links = {
  linkedin: "https://in.linkedin.com/in/shubhsharma19",
  twitter: "",
  dribbble: "",
  behance: "",
  github: "https://github.com/shubhxg",
  resume: "", // put the PDF in /public and use "/resume.pdf"
  buildmvpfast: "",
  kidjig: "",
};

export type Job = {
  title: string;
  href?: string;
  when: string;
  role: string;
  body?: string;
};

export const jobs: Job[] = [
  {
    title: "BuildMVPFast",
    href: links.buildmvpfast,
    when: "Jul 2025 – Present",
    role: "UI/UX & Product Designer",
    body: "Turning PRDs into end-to-end web and mobile experiences: flows, wireframes, prototypes and high-fidelity UI, plus the design systems that hold them together. SaaS platforms, dashboards and AI-powered products.",
  },
  {
    title: "Independent",
    when: "2024 – Present",
    role: "Freelance UI/UX Designer",
    body: "Smaller engagements across varied product ideas, taking work from a first idea to a polished interface.",
  },
  {
    title: "Kidjig Tech",
    href: links.kidjig,
    when: "May 2024 – Feb 2025",
    role: "UI/UX Design Intern",
    body: "Wireframes and interface design in a startup team, learning how design decisions become real products.",
  },
  {
    title: "Master of Computer Applications",
    when: "Education",
    role: "Honours · First Division",
  },
];

export type Project = {
  slug: string;
  name: string;
  kind: string;
  blurb: string;
  image: StaticImageData;
  alt: string;
  /** Full-width card. Leave out for half-width cards, which sit in pairs. */
  wide?: boolean;
};

export const projects: Project[] = [
  {
    slug: "placecloud",
    name: "PlaceCloud",
    kind: "Landing page",
    blurb:
      "Paid location guides, shoot bookings and gear lists for photographers and travel guides, all from one link.",
    image: placecloud,
    alt: "PlaceCloud landing page: the headline “Your best spots, finally paid for” above an illustrated mountain range",
    wide: true,
  },
  {
    slug: "moments",
    name: "Moments into Meaning",
    kind: "Landing page",
    blurb:
      "Capture photos, videos and thoughts, and let AI turn them into stories you can revisit.",
    image: moments,
    alt: "Two Moments into Meaning app screens: a welcome screen with a sticker-covered camcorder, and a stack of photos",
  },
  {
    slug: "podcast",
    name: "Podcast app",
    kind: "Mobile app",
    blurb:
      "Onboarding and discovery for an app that helps people learn from podcasts.",
    image: podcast,
    alt: "Two podcast app screens: a home feed of trending shows, and an episode player",
  },
  {
    slug: "hisaab",
    name: "Hisaab",
    kind: "Mobile app",
    blurb:
      "Split the bill by who had what: scan it, tap names onto dishes, and everyone pays their share by UPI.",
    image: hisaab,
    alt: "Four Hisaab app screens with friendly 3D characters: splash, welcome, a dessert roulette wheel and the home screen",
    wide: true,
  },
  {
    slug: "lumifaith",
    name: "LumiFaith App",
    kind: "Mobile app",
    blurb:
      "LumiFaith is a faith companion app that helps people build a daily habit of prayer, reflection and gratitude. It brings Scripture, journaling and gentle AI guidance together in one quiet space. The goal was to make spiritual reflection feel as warm and personal as a handwritten journal.",
    image: lumifaith,
    alt: "A row of LumiFaith app screens: onboarding, premium plans, home, gratitude journal and library",
    wide: true,
  },
];

export const toolkit = [
  { group: "Design", tools: "Figma · FigJam · Framer" },
  {
    group: "Development",
    tools: "HTML & CSS · React · Next.js · TypeScript · Tailwind CSS",
  },
];
