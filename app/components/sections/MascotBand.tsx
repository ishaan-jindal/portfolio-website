import Image from "next/image";
import Link from "next/link";

/**
 * Full-bleed red interlude. The mascot is thresholded to black/white in CSS
 * and multiplied over the house red, so the field matches --accent exactly.
 * The cat faces right, into its own approval stamp.
 */
const MascotBand = () => (
  <section
    aria-label="The house cat"
    className="bg-[var(--accent)] text-[var(--background)]"
  >
    <div className="site-container grid items-center gap-10 py-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-20">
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
        <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-[rgba(10,10,10,0.8)]">
          <span>reviewed-by: house cat</span>
          <span>9 lives / 0 rollbacks</span>
        </figcaption>
      </figure>

      <div>
        <p className="eyebrow eyebrow--ink">Interlude — code review</p>
        <h2 className="mt-5 inline-block -rotate-2 border-[3px] border-current px-4 py-2 text-5xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
          LGTM.
        </h2>
        <p className="mt-6 max-w-[46ch] text-sm leading-7 text-[rgba(10,10,10,0.8)]">
          Every diff I ship gets one reviewer: the house cat. A slow blink is
          approval. Sitting on the keyboard is a request for changes.
        </p>
        <Link href="/tea" prefetch={false} className="text-button text-button--ink mt-8">
          The tea room
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  </section>
);

export default MascotBand;
