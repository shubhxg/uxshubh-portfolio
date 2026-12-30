import { links, site } from "@/content/site";
import { Anchor, Icon, Pixel } from "./ui";

export function Hero() {
  return (
    <>
      <nav className="nav" aria-label="Primary">
        <div className="nav__pill">
          <a href="#about" className="is-active">About</a>
          <a href="#experience">Experience</a>
          <a href="#work">Work</a>
          <a href="#toolkit">Toolkit</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <header className="hero">
        <div className="hero__art" aria-hidden="true">
          <Pixel eager className="hero__bird-1" name="bird-flying" width={11} height={5} />
          <Pixel eager className="hero__bird-2" name="bird-glide" width={11} height={4} />
          <Pixel eager className="hero__flower" name="flower-hero" width={28} height={44} />
        </div>
        <div className="hero__text">
          <p className="eyebrow">
            {site.name} · {site.role} · {site.location}
          </p>
          <h1 className="display">
            I care about how things <span className="hand">look</span>
            <span className="blue">,</span> how they{" "}
            <span className="hand">work</span>, and how they make people{" "}
            <span className="hand">feel</span>.
          </h1>
          <p className="hero__lede">
            A product designer who started as a developer. I’ve designed 60+ apps, web
            apps and landing pages in the last two years.
          </p>
          <div className="actions">
            <a className="btn btn--talk" href="#contact">Let’s talk</a>
            {links.resume && (
              <Anchor className="btn btn--resume" href={links.resume}>
                <Icon name="file" />
                Résumé
              </Anchor>
            )}
          </div>
        </div>
      </header>

      <div className="band" aria-hidden="true">
        <Pixel eager name="blocks-band" width={96} height={7} />
      </div>
    </>
  );
}
