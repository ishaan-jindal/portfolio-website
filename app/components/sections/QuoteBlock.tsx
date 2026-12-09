import type { Quote } from "@/app/lib/quotes";
import { getQuote } from "@/app/lib/quotes";

/** Presentational block — also used as the Suspense fallback.
 *  `ink` = dark-on-red variant for the hero poster panel. */
export const QuoteContent = ({ text, author, ink = false }: Quote & { ink?: boolean }) => (
  <>
    <p
      className={`text-sm leading-6 ${
        ink ? "text-[rgba(10,10,10,0.8)]" : "text-[var(--soft)]"
      }`}
    >
      &ldquo;{text}&rdquo;
    </p>
    <p
      className={`mt-2 font-mono text-[0.625rem] uppercase tracking-[0.16em] ${
        ink ? "text-[rgba(10,10,10,0.8)]" : "text-[var(--muted)]"
      }`}
    >
      &mdash; {author}
    </p>
  </>
);

const QuoteBlock = async ({ ink = false }: { ink?: boolean }) => {
  const quote = await getQuote();
  return <QuoteContent {...quote} ink={ink} />;
};

export default QuoteBlock;
