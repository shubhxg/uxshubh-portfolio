import Link from "next/link";
import { featured, links } from "@/content/site";
import { ProjectGrid } from "./ProjectGrid";
import { Anchor, Icon } from "./ui";

export function Work() {
  return (
    <section id="work" className="work">
      <div className="col">
        <h2 className="label">Selected work</h2>
        <h3 className="title">Things I’ve designed and built.</h3>
        <p>
          My client work is under NDA, so instead here are some projects I’ve designed and
          built myself. Some are up on Behance and some I’m working on right now. Happy to
          walk you through the work.
        </p>
        <div className="actions">
          <Anchor className="btn btn--dark" href={links.behance}>
            <Icon name="behance" />
            More on Behance
          </Anchor>
          <a className="btn" href="#contact">Ask for a private walkthrough</a>
        </div>
      </div>

      <ProjectGrid projects={featured} />

      <div className="more">
        <Link className="btn btn--dark" href="/projects">More projects</Link>
      </div>
    </section>
  );
}
