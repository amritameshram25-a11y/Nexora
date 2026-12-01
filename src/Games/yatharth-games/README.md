# Yatharth Games — screenshot-style game rooms

This update recreates the supplied screenshot's section structure with original Nexora demo artwork and local behavior. It is not 1win source code, a real-player feed or an exact copy of proprietary game assets.

## Install

Back up and replace only `src/Games/yatharth-games`. Keep `src/Frontend`, package files and your teammate's other game folders. Existing routes remain unchanged. Run `npm run dev`; no additional dependency is needed.

## Visible sections

- Left: All / My / Top tabs, displayed bet count, player/stake/multiplier/return rows and Previous bets button. All and Top include explicitly labelled sample rows. My shows only your local queued, active and completed demo bets. Top sorts positive returns.
- Top: game title, demo badge, ambient-tone/sound-preview controls on desktop, How to play, demo balance and game chooser. Chat can be hidden and restored.
- Multiplier strip: recent completed local crash rounds for flight games; completed payout/stake ratios for other games. Before history exists, preview chips are explicitly labelled examples. Flight results are saved separately, up to 30 per game.
- Center: game-specific stage. Lucky Jet has an original SVG pilot and cloud/trail scene; Crash has its own chart; remaining games retain their board/coin/draw/road mechanics.
- Below stage: two independent stake panels for Lucky Jet/Crash; game-appropriate controls for Coin Flip, Limbo, Mines and Lucky Road.
- Right: local chat, example shared-bet card, own text messages, share-last-bet card, emoji button, character counter and session label. Nothing is transmitted. GIF search is visibly unavailable without a connected service.
- Previous-bet dialog: My bets, Previous bet and How to play; filters, time, stake, payout, net P/L and round details. Up to 50 completed local bets remain saved per game.

## Dual flight engine

Lucky Jet and Crash each use a single local room clock, with a waiting phase, flight, crash and next round. Both panels in the same room share the crash result. Each reserves and settles its own stake; collecting one does not collect the other.

- Press BET to reserve stake. A bet placed during flight/end queues for the next round.
- Cancel a queued bet to refund it. An active bet can only cash out or lose at crash.
- Autowithdrawal validates a 1.01–12.00 target and collects automatically only if that target precedes the crash.
- Autobet starts only on BET, for a selected 2/3/5/10 rounds. The first bet counts toward that limit. Future bets reserve stake when their next waiting phase begins. Insufficient funds stops the plan. Stop auto prevents future bets and cancels a queued stake; an already active stake continues under its normal rules.
- Repeated cash-out/settlement is guarded by reservation IDs. Leaving the room cancels timers, stops future bets and refunds unfinished stakes. This refund rule is demo-only.
- Crash multipliers are sampled locally and capped at 12×. Background timer delays are handled against elapsed time; an eligible automatic target is processed before resolving the sampled crash.

Demo wallet starts at 10,000 credits. Stake range 1–1,000, with two decimals. Wallet resets on refresh or leaving the game layout; completed bet and multiplier logs are independent. Clearing browser storage removes those logs. No deposits, withdrawals, authenticated account or real-money payout is connected.

## Files and responsibility

`shared/components/game-shell/`:

- `ReferenceGameShell.jsx`: room composition and dialogs.
- `GameHeader.jsx`: header tools and optional synthesized audio previews.
- `BetsSidebar.jsx`: All/My/Top list.
- `RoundStrip.jsx`: top multiplier strip.
- `GameChat.jsx`: local chat/shared cards.
- `DualBetPanel.jsx`: stake, presets, autobets, autowithdrawal and action controls.

Flight composition: `shared/components/FlightGame.jsx`. Flight logic: `shared/hooks/useFlightRoom.js`. Crash-specific entry and stage stay under `crash/`; Lucky Jet entry, stage and original SVG pilot stay under `lucky-jet/`. Their game-specific BetPanel files export the reusable dual panel. Crash does not import the Lucky Jet screen.

Each other game has its own `*BetPanel.jsx`, stage/board and hook. They compose through `shared/components/GameFrame.jsx`, which uses the same room shell. Main layout CSS is `shared/styles/reference-game.css`. JSX, betting controls, stages, state logic and CSS remain separate.

Unused older manual-flight implementations were removed in this folder. Replace the folder rather than merging if you want those legacy files removed locally.

## Phone layout

Game / All–My bets / Chat tabs keep all sections available without squeezing three columns into a phone. Flight panels stack below the stage. Previous-bet tables become cards inside a native dialog. Navigation, multiplier strips and Road lanes scroll inside their own regions. The tablet chat opens as a toggleable side overlay; desktop chat occupies its own column.

## Verification

Production build passed. Browser checks covered desktop/phone sections, dual stake reservations, next-round cancellation, two automatic cash-out returns, stored history, auto-target validation, stop-auto, local chat/send/share, rules and game navigation, Mines interaction and collection. A controlled test of the actual flight hook also covered manual cash-out, independent settlement, duplicate protection, crash losses, exactly two automatic rounds, queued cancellation, validation, stop-auto and unmount refunds. All six room layouts were checked at 320px and 390px iframe viewports for page-level overflow. Desktop and phone-width screenshots were inspected. Physical mobile devices were not tested.

## Backend later

Replace local clocks/randomness and wallet reservations with authoritative server events/requests. Server-side code must own rounds, balances, allowed actions, payout calculations and settlement. Populate player activity, online counts and chat from verified backend data; the current labelled examples must not be presented as live players. Client-side history is only a local demo log, not a financial ledger.
