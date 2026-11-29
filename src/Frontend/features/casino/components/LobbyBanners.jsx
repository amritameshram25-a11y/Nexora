import Media from "../../../components/ui/Media.jsx";

export default function LobbyBanners({ banners }) {
  return (
    <section className="lobby-banners" aria-label="Casino highlights">
      {banners.slice(0, 2).map((banner, index) => (
        <article
          className={`lobby-banner lobby-banner--${index === 0 ? "season" : "weekly"}`}
          key={banner.id}
        >
          <Media src={banner.imageUrl} alt="" className="lobby-banner-media">
            <div className="lobby-banner-art" aria-hidden="true">
              {index === 0 ? (
                <>
                  <span className="orbit orbit--one" />
                  <span className="orbit orbit--two" />
                  <span className="season-token">₮</span>
                  <span className="season-star">✦</span>
                </>
              ) : (
                <>
                  <span className="astronaut-card">
                    <small>100HP</small>
                    <strong>ASTRONAUT</strong>
                    <span>★</span>
                  </span>
                  <span className="weekly-spark">✧</span>
                </>
              )}
            </div>
          </Media>
          <div className="lobby-banner-copy">
            <span className="lobby-eyebrow">{banner.eyebrow}</span>
            <h2>{banner.title}</h2>
            <p>{banner.description}</p>
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("casino-originals")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore games
            </button>
          </div>
        </article>
      ))}
    </section>
  );
}
