import type { Note } from "@/app/lib/notes";
import { getNote } from "@/app/lib/notes";

/** Presentational field note — `ink` = dark-on-red variant for the hero. */
export const NoteContent = ({ text, ink = false }: Note & { ink?: boolean }) => (
  <>
    <p
      className={`text-sm leading-6 ${
        ink ? "text-[rgba(10,10,10,0.8)]" : "text-[var(--soft)]"
      }`}
    >
      {text}
    </p>
    <p
      className={`mt-2 font-mono text-[0.625rem] uppercase tracking-[0.16em] ${
        ink ? "text-[rgba(10,10,10,0.8)]" : "text-[var(--muted)]"
      }`}
    >
      field note
    </p>
  </>
);

const NoteBlock = ({ ink = false }: { ink?: boolean }) => (
  <NoteContent {...getNote()} ink={ink} />
);

export default NoteBlock;
