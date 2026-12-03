import { useEffect, useRef } from "react";
import { gameSound } from "./sound-engine.js";
// Changes in settled game state trigger effects, never rendering or loading history.
export function useSoundFeedback(eventKey, cue) {
  const previous = useRef(eventKey);
  useEffect(() => {
    if (previous.current !== eventKey) {
      previous.current = eventKey;
      if (cue) gameSound.play(cue);
    }
  }, [eventKey, cue]);
}
