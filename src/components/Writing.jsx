import content from "../data/content.json";
import { images } from "../data/images.js";

const { writing } = content;

export default function Writing() {
  return (
    <section className="section" id="writing">
      <h2 className="section__title">
        <span className="mono section__num" aria-hidden="true">
          04.
        </span>
        Writing
      </h2>

      <ul className="posts">
        {writing.map((post) => (
          <li className="posts__card" key={post.href}>
            <a href={post.href} target="_blank" rel="noreferrer">
              <span className="posts__thumb">
                <img src={images[post.imageKey]} alt="" loading="lazy" />
                <span className="posts__read mono" aria-hidden="true">
                  Read on Medium
                </span>
              </span>
              <span className="posts__meta">
                <span className="posts__title">{post.title}</span>
                <span className="mono posts__date">{post.date}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
