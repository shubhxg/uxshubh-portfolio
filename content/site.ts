import type { StaticImageData } from "next/image";
import crew from "@/images/crew.webp";
import hisaab from "@/images/hisaab.webp";
import lumifaith from "@/images/lumifaith.webp";
import moments from "@/images/moments.webp";
import pebble from "@/images/pebble.webp";
import placecloud from "@/images/placecloud.webp";
import podcast from "@/images/podcast.webp";

/*
 * Everything you are likely to edit lives in this file.
 *
 * Dribbble and the résumé are hidden while their link is "". Add a URL and
 * they appear everywhere they belong.
 */

export const site = {
  name: "Shubh",
  role: "Product Designer",
  location: "Bareilly, India",
  title: "Shubh, Product Designer",
  description:
    "Shubh is a product designer in Bareilly, India, who started as a developer. 60+ apps, web apps and landing pages designed in the last two years.",
};

export const email = "ux.shubhsharma@gmail.com";

export const links = {
  linkedin: "https://in.linkedin.com/in/shubhsharma19",
  twitter: "https://x.com/shubhstwt",
  dribbble: "",
  behance: "https://www.behance.net/uxshubh",
  github: "https://github.com/shubhxg",
  resume: "", // put the PDF in /public and use "/resume.pdf"
  buildmvpfast: "https://buildmvpfa.st",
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
  /** Where the project name links to, if anywhere. */
  href?: string;
  /** Full-width card. Leave out for half-width cards, which sit in pairs. */
  wide?: boolean;
};

/** Every project, in order. The first four show on the home page. */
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
    slug: "lumifaith",
    name: "LumiFaith App",
    kind: "Mobile app",
    blurb:
      "LumiFaith is a faith companion app that helps people build a daily habit of prayer, reflection and gratitude. It brings Scripture, journaling and gentle AI guidance together in one quiet space. The goal was to make spiritual reflection feel as warm and personal as a handwritten journal.",
    image: lumifaith,
    alt: "A row of LumiFaith app screens: onboarding, premium plans, home, gratitude journal and library",
    wide: true,
  },
  {
    slug: "crew",
    name: "Crew",
    kind: "Mac app",
    href: "https://github.com/shubhxg/crew",
    blurb:
      "Run a whole crew of AI agents from one friendly Mac app. Give the lead one goal and it picks the team, splits the work and checks every result, then comes to you for the decisions.",
    image: crew,
    alt: "Crew: a researcher, a designer and a developer agent working together in one chat, next to who is doing what and the files changed",
    wide: true,
  },
  {
    slug: "pebble",
    name: "Pebble",
    kind: "Web app",
    href: "https://github.com/shubhxg/Pebble",
    blurb:
      "22 hand-picked tools for everyday files, from photo editing to merging PDFs. Free, no sign-up, and nothing gets uploaded: everything runs in your browser.",
    image: pebble,
    alt: "Pebble home screen: a drop zone for any file above illustrated cards for the photo editor, PDF editor and JSON formatter",
    wide: true,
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
];

export const featured = projects.slice(0, 4);

export const toolkit = [
  { group: "Design", tools: "Figma · FigJam · Framer" },
  {
    group: "Development",
    tools: "HTML & CSS · React · Next.js · TypeScript · Tailwind CSS",
  },
];
