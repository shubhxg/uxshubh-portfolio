import Image from "next/image";
import { jobs, links } from "@/content/site";
import face from "@/images/face.webp";
import tree from "@/images/tree.webp";
import { Anchor, IconLink, Pixel } from "./ui";

export function Story() {
  return (
    <div className="story">
      <section id="about" className="col about">
        <Image className="face" src={face} alt="" sizes="154px" />
        <h2 className="label">About</h2>
        <p>
          Hey! I’m a product designer at{" "}
          <Anchor href={links.buildmvpfast}>BuildMVPFast</Anchor>, where I design products
          across industries, from early-stage MVPs to complex SaaS platforms and AI-powered
          apps.
        </p>
        <p>
          I started on the development side, learning how products are built behind the
          scenes. In 2024 I realised my strongest pull was design: not just how things
          function, but how they look, feel and make people feel. Development gave me a
          technical foundation. Design gave me a direction.
        </p>
        <p>
          Say hi on <IconLink icon="x" href={links.twitter}>Twitter</IconLink>, connect on{" "}
          <IconLink icon="linkedin" href={links.linkedin}>LinkedIn</IconLink>, browse{" "}
          {links.dribbble && (
            <>
              <IconLink icon="dribbble" href={links.dribbble}>Dribbble</IconLink> and{" "}
            </>
          )}
          <IconLink icon="behance" href={links.behance}>Behance</IconLink>,{" "}
          {!links.resume && "or "}see my code on{" "}
          <IconLink icon="github" href={links.github}>GitHub</IconLink>
          {links.resume && (
            <>
              , or read my <IconLink icon="file" href={links.resume}>résumé</IconLink>
            </>
          )}
          .
        </p>
      </section>

      <section className="col stats" aria-label="At a glance">
        <div className="stat">
          <p className="stat__num">60+</p>
          <p>Apps, web apps and landing pages designed</p>
        </div>
        <div className="stat">
          <p className="stat__num">2 yrs</p>
          <p>Designing products for startups and teams</p>
        </div>
        <div className="stat stat--grey">
          <p className="stat__num" aria-hidden="true">&lt;/&gt;</p>
          <p>A developer’s eye for what’s buildable</p>
        </div>
      </section>

      <section id="experience" className="col experience">
        <h2 className="label">Experience</h2>
        {jobs.map((job) => (
          <div className="job" key={job.title}>
            <div className="job__head">
              <h3>
                {job.href === undefined ? (
                  job.title
                ) : (
                  <Anchor href={job.href}>{job.title}</Anchor>
                )}
              </h3>
              <span>{job.when}</span>
            </div>
            <div className="job__role">{job.role}</div>
            {job.body && <p>{job.body}</p>}
          </div>
        ))}
      </section>

      <div className="tree" aria-hidden="true">
        <Image src={tree} alt="" sizes="(max-width: 1079px) 300px, 669px" />
        <Pixel className="tree__bird" name="bird-perched" width={16} height={10} />
      </div>
    </div>
  );
}
