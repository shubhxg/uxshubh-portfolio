import Image from "next/image";
import { email, links, toolkit } from "@/content/site";
import garden from "@/images/garden.webp";
import laptop from "@/images/shubh-laptop.webp";
import { Anchor, Icon, Pixel } from "./ui";

export function Toolkit() {
  return (
    <section id="toolkit" className="col toolkit">
      <h2 className="label">Toolkit</h2>
      <dl>
        {toolkit.map((row) => (
          <div className="tools" key={row.group}>
            <dt>{row.group}</dt>
            <dd>{row.tools}</dd>
          </div>
        ))}
      </dl>
      <p>
        My development background helps me design with technical constraints and component
        architecture in mind, and work closely with engineering teams.
      </p>
    </section>
  );
}

export function Philosophy() {
  return (
    <section className="philosophy">
      <h2 className="eyebrow">How I think about design</h2>
      <p className="philosophy__quote">
        Thoughtful without being complicated. Beautiful without sacrificing usability.
        Functional <em>without feeling mechanical.</em>
      </p>
      <Image className="garden" src={garden} alt="" sizes="(max-width: 760px) 95vw, 696px" />
    </section>
  );
}

export function Footer({ id }: { id?: string }) {
  return (
    <footer id={id} className="footer">
      <div className="band band--footer" aria-hidden="true">
        <Pixel name="blocks-band" width={96} height={7} />
      </div>
      <div className="footer__scene">
        <div className="footer__inner">
          <Pixel className="footer__bird-1" name="bird-glide" width={11} height={4} />
          <Pixel className="footer__bird-2" name="bird-flying" width={11} height={5} />
          <h2 className="footer__title">Have an interesting idea or product to work on?</h2>
          <p>Let’s connect and create something meaningful.</p>
          <Anchor className="btn btn--dark btn--lg" href={`mailto:${email}`}>
            <Icon name="mail" />
            {email}
          </Anchor>
          <div className="footer__links">
            <Anchor href={links.linkedin}>LinkedIn</Anchor>
            <Anchor href={links.twitter}>Twitter</Anchor>
            {links.dribbble && <Anchor href={links.dribbble}>Dribbble</Anchor>}
            <Anchor href={links.behance}>Behance</Anchor>
            <Anchor href={links.github}>GitHub</Anchor>
            {links.resume && <Anchor href={links.resume}>Résumé</Anchor>}
          </div>
        </div>
        <Pixel className="footer__flower" name="flower-blue" width={16} height={30} />
        <Image className="footer__shubh" src={laptop} alt="" sizes="440px" />
      </div>
      <div className="footer__ground" />
      <div className="footer__base">
        <div className="footer__meta">
          <span>© 2026 Shubh</span>
          <span>Built with love and human touch</span>
        </div>
      </div>
    </footer>
  );
}
