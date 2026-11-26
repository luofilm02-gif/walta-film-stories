import { useCallback, useState } from "react";
import { TypingText } from "./TypingText";

const FIRST =
  "San Francisco news stations take great interest in The Silence We Flee production because the film includes a scene representing ICE and the agency's threat to immigrant safety.";

const SECOND =
  "Click the news stories below to read about the controversy surrounding the First Amendment right to free speech and Mageye Global Works' application for permission to film tense subject matter on the streets of Santa Rosa, California in Sonoma County, a region of Northern California.";

/**
 * The two Works paragraphs. The first types out, then the second follows,
 * so only one typing effect is ever running at a time.
 */
export function WorksCopy() {
  const [phase, setPhase] = useState(0);
  const firstDone = useCallback(() => setPhase(1), []);

  return (
    <>
      <p>
        <TypingText text={FIRST} start={phase === 0} onDone={firstDone} />
      </p>
      <p>
        <TypingText text={SECOND} speed={14} start={phase >= 1} />
      </p>
    </>
  );
}
