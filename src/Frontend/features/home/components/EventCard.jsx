import Media from "../../../components/ui/Media.jsx";

export default function EventCard({ event }) {
  return (
    <article className="event-card">
      <header className="event-heading">
        <span className="league-badge" aria-hidden="true">
          ♜
        </span>
        <div>
          <h3 title={event.league}>{event.league}</h3>
          <p>{event.sport}</p>
        </div>
      </header>
      <span className={`event-status ${event.live ? "is-live" : ""}`}>
        <span aria-hidden="true">◉</span> {event.status}
      </span>
      <div className="event-teams">
        {event.teams?.map((team) => (
          <div className="event-team" key={team.name}>
            <Media src={team.logoUrl} alt="" className="team-logo">
              <span>{team.initials || team.name.slice(0, 2)}</span>
            </Media>
            <span>{team.name}</span>
            <strong>{team.score}</strong>
          </div>
        ))}
      </div>
      <p className="event-market">{event.market}</p>
      <div className="event-odds">
        {event.odds?.map((odd) => (
          <div className="odd" key={odd.label}>
            <span>{odd.label}</span>
            <strong>{odd.value}</strong>
          </div>
        ))}
      </div>
    </article>
  );
}
