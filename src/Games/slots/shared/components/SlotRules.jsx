import SlotSymbol from "./SlotSymbol.jsx";
import { COIN_PAY, EGYPT_PAY } from "../engine/slot-engine.js";
export default function SlotRules({ config }) {
  if (config.rules) {
    const Symbol = config.renderSymbol || SlotSymbol;
    return (
      <section className="slot-rules">
        <p>
          Original local demo rules · Virtual credits · Maximum total return
          2,500× base bet
        </p>
        <div className="slot-paytable">
          {Object.entries(config.paytable).map(([symbol, value]) => (
            <article key={symbol}>
              <Symbol cell={{ symbol }} />
              <strong>{symbol}</strong>
              <span>
                {value}× {config.payLabel}
              </span>
            </article>
          ))}
        </div>
        <ul>
          {config.rules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </section>
    );
  }

  const egypt = config.kind === "egypt",
    pays = egypt ? EGYPT_PAY : COIN_PAY;
  return (
    <section className="slot-rules">
      <p>
        Local demo rules · Virtual credits only · Maximum total return 2,500×
        base bet
      </p>
      <div className="slot-paytable">
        {Object.entries(pays).map(([symbol, value]) => (
          <article key={symbol}>
            <SlotSymbol cell={{ symbol }} />
            <strong>{symbol}</strong>
            <span>
              {value}× {egypt ? "per 3-reel way" : "per matching line"}
            </span>
          </article>
        ))}
      </div>
      {egypt ? (
        <ul>
          <li>
            Seven reels start with three active rows. Match a symbol on at least
            three adjacent reels, starting from the left.
          </li>
          <li>
            Winning symbols disappear. Adjacent stone cells open, and new
            symbols drop. Each spin is limited to five cascade evaluations in
            this demo.
          </li>
          <li>
            For four, five, six or seven matching reels, the base ways award
            multiplies by 2, 4, 8 or 16. Multiple matching symbols create
            multiple ways.
          </li>
          <li>
            Three scarabs in a paid spin trigger five free spins with 2× wins.
            Free spins cannot retrigger in this demo. Open cells persist within
            this round.
          </li>
          <li>
            Four or more coins after cascades pay their displayed total. Bonus
            demo costs 50× base stake and opens the full board for five free
            spins. Boost costs 25% extra and raises the scarab draw weight.
          </li>
        </ul>
      ) : (
        <ul>
          <li>
            Five fixed lines: three horizontal rows and two diagonals. Three
            matching symbols on a line pay the listed multiple of the total
            stake.
          </li>
          <li>
            The 7 substitutes for regular symbols only. Three sevens pay 12× per
            line. Coins and Collect do not substitute.
          </li>
          <li>
            At least two coins and one Collect anywhere trigger Hold & Collect.
            Coins lock in place. Three respins reset whenever a new coin lands.
          </li>
          <li>
            Coin values are 1, 2, 3, 5, 10 or 25×. Bonus coins can also award
            Mini 25×, Minor 50× or Major 150×. Fill every position for an
            additional 2,000× Grand award. The demo stops after twelve respins
            if needed and collects all held coins.
          </li>
        </ul>
      )}
      <p>
        These are original demo mechanics and paytables. No provider RTP,
        certification, exact odds, or real-money functionality is claimed.
      </p>
    </section>
  );
}
