import content from "../data/content.json";

const { profile, hero } = content;

export default function Hero() {
  return (
    <section className="hero" id="top">
      <p className="mono hero__kicker">{hero.kicker}</p>
      <h1 className="hero__line">{hero.headline}</h1>
      <p className="hero__role">{hero.roleLine}</p>
      <p className="hero__lede">{hero.lede}</p>
      <div className="hero__actions">
        <a className="button" href={profile.cv}>
          {hero.resumeLabel}
        </a>
        <a className="button button--ghost" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
      </div>
    </section>
  );
}
