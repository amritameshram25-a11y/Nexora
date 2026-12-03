import { useSyncExternalStore } from "react";
import { gameSound } from "./sound-engine.js";
export default function SoundControls() {
  const { enabled, volume } = useSyncExternalStore(
    gameSound.subscribe,
    gameSound.getSnapshot,
  );
  return (
    <div className="game-sound-controls" role="group" aria-label="Game audio">
      <button
        type="button"
        aria-label={enabled ? "Mute game sounds" : "Enable game sounds"}
        aria-pressed={enabled}
        onClick={() => {
          gameSound.unlock();
          gameSound.configure({ enabled: !enabled });
          if (!enabled) gameSound.play("click");
        }}
      >
        {enabled ? "♫ Sound on" : "♫ Sound off"}
      </button>
      <label>
        Volume{" "}
        <input
          aria-label="Game sound volume"
          type="range"
          min="0"
          max="100"
          value={Math.round(volume * 100)}
          onChange={(event) => {
            gameSound.unlock();
            gameSound.configure({ volume: Number(event.target.value) / 100 });
          }}
        />
      </label>
    </div>
  );
}
