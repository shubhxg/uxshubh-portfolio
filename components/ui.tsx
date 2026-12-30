import type { ReactNode } from "react";

const paths = {
  file: <path d="M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6" />,
  x: <path d="M4 4l16 16M20 4L4 20" />,
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
    </>
  ),
  dribbble: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.6 9.5c5 .3 10-.8 14-4.5M6 19c2.5-5 6.5-7.5 15-6M9 3.5c3.5 4.5 6 10.5 6.5 17" />
    </>
  ),
  behance: (
    <path d="M3 6h5a2.5 2.5 0 0 1 0 5H3zM3 11h6a3 3 0 0 1 0 6H3zM14 7h5M13.5 14h7a3.5 3.5 0 1 0-1 2.6" />
  ),
  github: (
    <path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
};

export type IconName = keyof typeof paths;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

type AnchorProps = { href?: string; className?: string; children: ReactNode };

/** A link. With an empty href it renders in place but is not clickable. */
export function Anchor({ href, className, children }: AnchorProps) {
  const external = href?.startsWith("http");
  return (
    <a
      className={className}
      href={href || undefined}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

/** A link inside a sentence, kept on one line with its icon. */
export function IconLink({ icon, href, children }: AnchorProps & { icon: IconName }) {
  return (
    <span className="icon-link">
      <Icon name={icon} />
      <Anchor href={href}>{children}</Anchor>
    </span>
  );
}

/** Decorative pixel art. Tiny SVGs, so they skip the image optimiser. */
export function Pixel({
  name,
  width,
  height,
  className,
  eager,
}: {
  name: string;
  width: number;
  height: number;
  className?: string;
  eager?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={`/pixel/${name}.svg`}
      width={width}
      height={height}
      alt=""
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
