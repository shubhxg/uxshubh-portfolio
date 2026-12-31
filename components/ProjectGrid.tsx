import Image from "next/image";
import type { Project } from "@/content/site";
import hawk from "@/images/hawk.webp";
import side from "@/images/placecloud-side.webp";
import { Anchor } from "./ui";

/** Shots that phones crop in on, so they need a larger image there. */
const cropped = ["hisaab", "lumifaith", "crew", "pebble"];

function ProjectCard({ project: p }: { project: Project }) {
  const sizes = cropped.includes(p.slug)
    ? "(max-width: 700px) 180vw, (max-width: 1088px) 95vw, 1040px"
    : p.wide
      ? "(max-width: 1088px) 95vw, 1040px"
      : "(max-width: 700px) 95vw, (max-width: 1088px) 46vw, 506px";

  return (
    <article className={`project project--${p.slug}${p.wide ? " project--wide" : ""}`}>
      {p.slug === "placecloud" && (
        <div className="placecloud-extras" aria-hidden="true">
          <Image className="side side--left" src={side} alt="" sizes="860px" />
          <Image className="side side--right" src={side} alt="" sizes="860px" />
          <Image className="hawk" src={hawk} alt="" sizes="108px" />
        </div>
      )}
      <div className="project__shot">
        <Image src={p.image} alt={p.alt} sizes={sizes} />
        {/* The same shot as three creased panels, shown only while it unfolds */}
        <div className="fold" aria-hidden="true">
          <div className="fold__panel">
            <div className="fold__face"><Image src={p.image} alt="" sizes={sizes} /></div>
            <div className="fold__panel">
              <div className="fold__face"><Image src={p.image} alt="" sizes={sizes} /></div>
              <div className="fold__panel">
                <div className="fold__face"><Image src={p.image} alt="" sizes={sizes} /></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="project__head">
        <h3>{p.href ? <Anchor href={p.href}>{p.name}</Anchor> : p.name}</h3>
        <span>{p.kind}</span>
      </div>
      <p>{p.blurb}</p>
    </article>
  );
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="projects">
      {projects.map((p) => (
        <ProjectCard key={p.slug} project={p} />
      ))}
    </div>
  );
}
