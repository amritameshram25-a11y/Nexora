import { useRef } from "react";

function MatchCard({ match, onSelectBet }) {
  return (
    <article className="sports-match">
      <div className="sports-match__meta">
        <span className="sports-match__league-icon" aria-hidden="true">
          🏏
        </span>
        <div className="sports-match__league">
          <strong title={match.league}>{match.league}</strong>
          <span>{match.sportLabel}</span>
        </div>
      </div>
      <div className="sports-match__status">
        <span className="sports-match__live">
          <span aria-hidden="true">◉</span> {match.time}
        </span>
        <span className="sports-match__tv" aria-hidden="true">▣</span>
      </div>
      <div className="sports-match__teams">
        <div className="sports-match__team">
          <span className="sports-match__team-logo">{match.homeInitials}</span>
          <span className="sports-match__team-name">{match.homeTeam}</span>
          <strong>{match.homeScore}</strong>
        </div>
        <div className="sports-match__team">
          <span className="sports-match__team-logo">{match.awayInitials}</span>
          <span className="sports-match__team-name">{match.awayTeam}</span>
          <strong>{match.awayScore}</strong>
        </div>
      </div>
      {match.odds?.length > 0 && (
        <>
          <span className="sports-match__market-label">{match.market}</span>
          <div className="sports-match__odds">
            {match.odds.map((odd) => (
              <button
                key={odd.id}
                type="button"
                aria-label={`${odd.label} ${odd.value}`}
                onClick={() =>
                  onSelectBet({
                    id: `${match.id}-${odd.id}`,
                    match: `${match.homeTeam} vs ${match.awayTeam}`,
                    selection: odd.label,
                    odds: odd.value,
                  })
                }
              >
                <span>{odd.label}</span>
                <strong>{odd.value}</strong>
              </button>
            ))}
          </div>
        </>
      )}
    </article>
  );
}

export default function LiveMatches({ matches, onSelectBet }) {
  const matchesRef = useRef(null);

  return (
    <section className="sports-section">
      <div className="sports-section__heading">
        <h2>
          <span className="sports-section__live-dot" aria-hidden="true">
            ◉
          </span>
          Top Live
        </h2>
        <div className="sports-section__actions">
          <button type="button" className="sports-section__view">
            View all
          </button>
          <button
            type="button"
            aria-label="Scroll matches left"
            onClick={() => matchesRef.current?.scrollBy({ left: -320, behavior: "smooth" })}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Scroll matches right"
            onClick={() => matchesRef.current?.scrollBy({ left: 320, behavior: "smooth" })}
          >
            ›
          </button>
        </div>
      </div>
      {matches.length ? (
        <div className="sports-section__matches" ref={matchesRef}>
          {matches.map((match) => (
            <MatchCard key={match.id} match={match} onSelectBet={onSelectBet} />
          ))}
        </div>
      ) : (
        <p className="sports-section__empty">No live matches available.</p>
      )}
    </section>
  );
}
