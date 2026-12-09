import Image from "next/image";
import Link from "next/link";

/**
 * Full-bleed red interlude. The mascot is thresholded to black/white in CSS
 * and multiplied over the house red, so the field matches --accent exactly.
 */
const MascotBand = () => (
  <section
    aria-label="The house mark"
    className="bg-[var(--accent)] text-[var(--background)]"
  >
    <div className="site-container grid items-center gap-10 py-14 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:py-20">
      <div>
        <p className="eyebrow eyebrow--ink">Interlude — the house mark</p>
        <h2 className="mt-4 text-4xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
          Ship it,
          <br />
          then steep it.
        </h2>
        <p className="mt-6 max-w-[46ch] text-sm leading-7 text-[rgba(10,10,10,0.8)]">
          I put one black cat on one red field. It&apos;s the mark behind the
          favicon, the app icons, and the social card. Nine lives, one deploy
          pipeline. The original lives at{" "}
          <span className="font-mono text-[0.8125rem]">/mascot.jpg</span>.
        </p>
        <Link href="/tea" prefetch={false} className="text-button text-button--ink mt-8">
          The tea room
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <figure className="m-0">
        <div className="isolate border border-[rgba(10,10,10,0.35)] bg-[var(--accent)]">
          <Image
            src="/mascot.jpg"
            alt="Black cat in profile on a red field — the site's mascot"
            width={400}
            height={400}
            className="mascot-duotone block h-auto w-full"
          />
        </div>
        <figcaption className="mt-3 flex items-center justify-between font-mono text-[0.625rem] uppercase tracking-[0.16em] text-[rgba(10,10,10,0.8)]">
          <span>mascot.jpg — 400×400</span>
          <span>duotone / house red</span>
        </figcaption>
      </figure>
    </div>
  </section>
);

export default MascotBand;
