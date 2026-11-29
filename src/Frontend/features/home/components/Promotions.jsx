import Media from "../../../components/ui/Media.jsx";

export default function Promotions({ items }) {
  if (!items.length)
    return <div className="empty-state">Promotions coming soon.</div>;
  return (
    <section className="promotions" id="free-money" aria-label="Promotions">
      {items.slice(0, 3).map((item, index) => (
        <article
          className={`promo promo--${index === 0 ? "hero" : "small"} promo--${item.theme || "bonus"}`}
          key={item.id}
        >
          <Media src={item.imageUrl} alt="" className="promo-media">
            <div className="promo-art" aria-hidden="true">
              {index === 0 ? (
                <>
                  <span className="gift-lid" />
                  <span className="gift-box" />
                  <span className="bonus-number">
                    {item.artwork}
                    <small>{item.subtitle}</small>
                  </span>
                  <span className="coin coin--one">$</span>
                  <span className="coin coin--two">$</span>
                </>
              ) : index === 1 ? (
                <>
                  <span className="prize-ring" />
                  <span className="prize-word">
                    WIN
                    <br />
                    BIG.
                  </span>
                </>
              ) : (
                <>
                  <span className="small-gift">✦</span>
                  <span className="gift-box" />
                </>
              )}
            </div>
          </Media>
          <div className="promo-copy">
            {index === 0 ? <h1>{item.title}</h1> : <h2>{item.title}</h2>}
            {item.description && <p>{item.description}</p>}
            {item.label && (
              <a className="claim-button" href={item.href || "#bonuses"}>
                {item.label}
              </a>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
