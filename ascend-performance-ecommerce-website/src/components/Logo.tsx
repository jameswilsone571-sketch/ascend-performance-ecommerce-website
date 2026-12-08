/**
 * ASCEND PERFORMANCE — brand artwork.
 * The AP monogram is authored here as vector path data so it stays crisp at any
 * size (favicon -> statement band) and is never a raster stand-in.
 * The wordmark is set in the brand display face with the tapered rules from the
 * supplied lockup.
 */

type MarkProps = {
  className?: string;
  title?: string;
};

export function ApMark({ className, title = "ASCEND PERFORMANCE monogram" }: MarkProps) {
  return (
    <svg
      viewBox="0 0 360 170"
      role="img"
      aria-label={title}
      className={className}
      fill="currentColor"
    >
      <g transform="translate(24 0) skewX(-10)">
        {/* A — lambda with crossbar (nonzero union) */}
        <path d="M 8,152 L 100,14 L 148,14 L 240,152 L 192,152 L 124,60 L 56,152 Z M 62,104 L 178,104 L 178,132 L 62,132 Z" />
        {/* P — stem and bowl with slot counter (evenodd cut) */}
        <path
          fillRule="evenodd"
          d="M 150,14 L 250,14 C 288,14 312,36 312,64 C 312,92 288,114 250,114 L 198,114 L 198,152 L 150,152 Z M 198,44 L 248,44 C 262,44 272,52 272,64 C 272,76 262,84 248,84 L 198,84 Z"
        />
      </g>
    </svg>
  );
}

/** Monogram used as a subtle watermark: outline-free, low opacity. */
export function ApMarkGhost({ className }: MarkProps) {
  return <ApMark className={className} title="ASCEND PERFORMANCE" />;
}

/**
 * Wordmark as a scalable vector plate — used to brand product photography so the
 * mark stays exactly the supplied artwork at any size.
 */
export function WordmarkSvg({ className, title = "ASCEND PERFORMANCE" }: MarkProps) {
  return (
    <svg
      viewBox="0 0 300 96"
      role="img"
      aria-label={title}
      className={className}
      fill="currentColor"
    >
      <text
        x="150"
        y="54"
        textAnchor="middle"
        fontFamily="Archivo, Helvetica Neue, Arial, sans-serif"
        fontWeight="800"
        fontSize="52"
        letterSpacing="1.5"
      >
        ASCEND
      </text>
      <path d="M 12,80.4 L 62,78.6 L 62,81.4 Z" />
      <path d="M 288,80.4 L 238,78.6 L 238,81.4 Z" />
      <text
        x="153"
        y="85"
        textAnchor="middle"
        fontFamily="Barlow, Helvetica Neue, Arial, sans-serif"
        fontWeight="500"
        fontSize="13"
        letterSpacing="6"
      >
        PERFORMANCE
      </text>
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col items-center ${className}`}>
      <span
        className="display leading-[0.82]"
        style={{ fontSize: "1em", letterSpacing: "0.015em" }}
      >
        ASCEND
      </span>
      <span className="mt-[0.12em] flex w-full items-center gap-[0.28em]">
        <span
          className="h-px flex-1"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,255,255,0) 0%, currentColor 88%, currentColor 100%)",
          }}
        />
        <span
          className="font-body font-medium uppercase"
          style={{ fontSize: "0.23em", letterSpacing: "0.38em", textIndent: "0.38em" }}
        >
          Performance
        </span>
        <span
          className="h-px flex-1"
          style={{
            background:
              "linear-gradient(270deg, rgba(255,255,255,0) 0%, currentColor 88%, currentColor 100%)",
          }}
        />
      </span>
    </span>
  );
}
