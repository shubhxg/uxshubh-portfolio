import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Closing";
import { ProjectGrid } from "@/components/ProjectGrid";
import { projects, site } from "@/content/site";

const title = `Projects by ${site.name}, ${site.role}`;
const description = `Landing pages, mobile apps and tools designed and built by ${site.name}: ${projects.map((p) => p.name).join(", ")}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects" },
  openGraph: { type: "website", url: "/projects", siteName: site.name, title, description, images: "/opengraph-image.png" },
};

export default function ProjectsPage() {
  return (
    <>
      <nav className="nav" aria-label="Primary">
        <div className="nav__pill">
          <Link href="/#work" className="back">← Back to home</Link>
        </div>
      </nav>
      <main className="all-projects">
        <h1 className="display">All projects</h1>
        <ProjectGrid projects={projects} />
      </main>
      <Footer />
    </>
  );
}
