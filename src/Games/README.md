# Nexora game modules

Start here when working on a game. Folders describe mechanics, not contributor names.

| Folder | Games |
| --- | --- |
| `crash/crash` | Crash |
| `crash/lucky-jet` | Lucky Jet; shares the flight engine with Crash |
| `mines/mines` | Mines |
| `mines/towers-climb` | Towers Climb; row-by-row mine avoidance |
| `instant/coin-flip` | Coin Flip |
| `instant/limbo` | Limbo |
| `instant/dice` | Dice number demo |
| `instant/instant-double` | Instant Double colour demo |
| `road/lucky-road` | Lucky Road |
| `puzzle/crypto-merge` | Crypto Merge risk-board demo |
| `penalty` | Penalty |
| `shared` | Reusable UI, audio, styles, demo wallet and common engines |

## Within a game

- `GameName.jsx`: assembles the screen.
- `components/`: JSX for the board, betting controls and other game-specific UI.
- `hooks/`: state, round transitions and timers.
- `styles/`: CSS only. Keep game selectors prefixed with the game name.

Keep changes inside your game when possible. Coordinate edits to `shared/`, the catalog and app routes with the other contributor. Do not duplicate the flight engine or create author-name folders.

## Shared pieces

- `components/GameFrame.jsx` and `components/game-shell/ReferenceGameShell.jsx`: controls, stage, multiplier strip, All/My/Top activity, previous-bet dialogs, rules, chooser and optional local chat.
- `components/FlightGame.jsx`: assembles both flight games; each retains its own stage and bet panel.
- `components/StakeInput.jsx`: amount, half/double and preset controls.
- `hooks/useFlightRoom.js`: dual-panel reservations, cashout and bounded autobet.
- `hooks/useDemoRound.js`: reserve/settle/refund and saved bet history for compatible games.
- `styles/game-theme.css`: shared teal/blue design tokens, dashboard layout and responsive overrides. Change common chrome here.
- `audio/sound-engine.js`: original Web Audio effects. `SoundControls.jsx` provides mute/volume; preferences persist locally. `useSoundFeedback.js` reacts to changes in game state, not saved history loading.

## Add another game

1. Pick its mechanic category and add a game directory with the structure above.
2. Export its entry component from `../index.js`.
3. Register its slug/name in `shared/game-catalog.js` and its React Router route in `Frontend/app/App.jsx`. Slugs remain stable even if folders move.
4. Add a card in the home/casino fixture, or return a matching name/slug from the backend. `getGameRoute` only opens locally registered games.
5. Use `gameSound.play('bet')`, `reveal`, `step`, `flip`, `roll`, `launch`, `crash`, `win`, `lose`, `cashout`, `goal` or `save` after accepted actions/results. Do not call it from a render or reducer. A trusted click/key unlocks audio. Muted, hidden or unvisited pages stay silent; navigation stops scheduled notes.
6. Clear timers and refund any unresolved demo reservation on unmount. Check 320px, 390px, tablet and desktop layouts.

## Current integration boundary

All games use virtual values; no real-money backend is connected. The six older games and Instant Double share the demo wallet. Towers Climb and Penalty retain their existing screen-local balances; Crypto Merge uses points and Dice generates numbers. These are separate demo models, not a production financial ledger. Keep authoritative outcomes, funds, live activity/chat and settlement on the backend when connecting it.

The repository's newer modules had missing imports/styles and were not registered in the router. Those paths are repaired. The Instant Double placeholder now has a small independent colour-draw demo; it is not a claim to reproduce the provider's rules. Crypto Merge retains the existing risk-board implementation rather than introducing a new merging mechanic.

Audio effects are synthesized locally and have no downloaded audio assets. They are original equivalents for game events, not the exact 1win recordings. Use properly licensed assets if replacing them later. Audio requires a user gesture and browser/system sound support.

## Verify

Run from repository root:

```sh
npm ci
node --test tests/*.test.js
npm run build
npm run dev
```

The tests cover audio gating, mute/persistence, volume, visibility, voice cleanup/limits, every relative import and all eleven game routes. Browser checks are still needed for visual and perceptual audio review.
