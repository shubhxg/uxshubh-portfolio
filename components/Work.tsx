import Image from "next/image";
import { links, projects } from "@/content/site";
import hawk from "@/images/hawk.webp";
import side from "@/images/placecloud-side.webp";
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

      <div className="projects">
        {projects.map((p) => (
          <article key={p.slug} className={`project project--${p.slug}${p.wide ? " project--wide" : ""}`}>
            {p.slug === "placecloud" && (
              <div className="placecloud-extras" aria-hidden="true">
                <Image className="side side--left" src={side} alt="" sizes="860px" />
                <Image className="side side--right" src={side} alt="" sizes="860px" />
                <Image className="hawk" src={hawk} alt="" sizes="108px" />
              </div>
            )}
            <div className="project__shot">
              <Image
                src={p.image}
                alt={p.alt}
                sizes={
                  p.slug === "hisaab" || p.slug === "lumifaith"
                    ? "(max-width: 700px) 180vw, (max-width: 1088px) 95vw, 1040px"
                    : p.wide
                      ? "(max-width: 1088px) 95vw, 1040px"
                      : "(max-width: 700px) 95vw, (max-width: 1088px) 46vw, 506px"
                }
              />
            </div>
            <div className="project__head">
              <h3>{p.name}</h3>
              <span>{p.kind}</span>
            </div>
            <p>{p.blurb}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
