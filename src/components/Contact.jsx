import content from "../data/content.json";

const { profile, contact } = content;

export default function Contact() {
  return (
    <section className="section section--last" id="contact">
      <h2 className="section__title">
        <span className="mono section__num" aria-hidden="true">
          05.
        </span>
        Contact
      </h2>
      <p className="contact__lede">{contact.lede}</p>
      <a className="button contact__cta" href={`mailto:${profile.email}`}>
        {contact.ctaLabel}
      </a>
      <footer className="colophon mono">{contact.colophon}</footer>
    </section>
  );
}
