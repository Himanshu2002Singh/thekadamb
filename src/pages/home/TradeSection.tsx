import { Link } from "react-router";
import { Reveal } from "../../components/Reveal";
import { paths } from "../../paths";

const TERMS = [
  ["Custom", "Sizes & finishes"],
  ["4–6 wks", "Typical lead time"],
  ["Samples", "Available on request"],
  ["Pan-India", "& export shipping"],
];

export function TradeSection() {
  return (
    <section className="wood" id="trade">
      <div className="container trade">
        <Reveal>
          <span className="eyebrow">For retailers &amp; designers</span>
          <h2>
            Trade &amp; <em>bulk orders</em>
          </h2>
          <p className="muted">
            We supply retailers, interior designers, hotels and importers in India and abroad. Custom sizes, finishes and
            private-label production are available.
          </p>
          <Link to={paths.contact} className="btn btn-brass">
            Talk to our trade team
          </Link>
        </Reveal>
        <Reveal className="terms">
          {TERMS.map(([title, text]) => (
            <div key={title}>
              <strong>{title}</strong>
              <span>{text}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
