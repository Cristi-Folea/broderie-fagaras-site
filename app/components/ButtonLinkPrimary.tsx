import Link from "next/link";

type ButtonLinkPrimaryVar = {
  href: string;
  children: React.ReactNode;
};

function ButtonLinkPrimary({ href, children }: ButtonLinkPrimaryVar) {
  return (
    <Link
      href={href}
      className="relative rounded-full overflow-hidden border px-3 py-2 text-sm md:text-xl -medium bg-primary shadow-[inset_0_0_5px_rgba(0,0,0,0.5)]"
    >
      <svg
        aria-hidden
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-0 h-full w-full "
      >
        <defs>
          <filter id="noiseFilter">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="1.3"
              numOctaves="4"
              stitchTiles="stitch"
              result="noise"
            />
            <feColorMatrix in="noise" type="saturate" values="0" />
          </filter>

          <mask id="noiseMask" mask-type="luminance">
            <rect
              width="100%"
              height="100%"
              filter="url(#noiseFilter)"
              opacity="1"
            />
          </mask>
        </defs>

        <rect
          width="100%"
          height="100%"
          fill="rgba(0,0,0,0.5)"
          mask="url(#noiseMask)"
        />
      </svg>
      <span className="relative">{children}</span>
    </Link>
  );
}

export default ButtonLinkPrimary;
