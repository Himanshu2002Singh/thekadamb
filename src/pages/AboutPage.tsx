import { Link } from "react-router";
import { PageHero } from "../components/PageHero";
import { Reveal, RevealImage } from "../components/Reveal";
import { photoUrl } from "../data/images";
import { usePageMeta } from "../hooks/usePageMeta";
import { paths } from "../paths";

const PROMISES = [
  {
    title: "Honest material",
    text: "No particle board and no hidden fillers. Solid sheesham, mango, teak, acacia and walnut, sustainably sourced.",
  },
  {
    title: "Joinery that lasts",
    text: "Mortise-and-tenon and dovetail joints, reinforced where it matters, so pieces stay sturdy for decades.",
  },
  {
    title: "Finished by hand",
    text: "Every surface is sanded and finished by hand in natural oils and lacquers that deepen with age.",
  },
];

const TRADE_SERVICES = [
  "Custom development from your drawings",
  "Samples before bulk production",
  "Pre-shipment quality inspection",
  "Export packing for container loads",
];

export function AboutPage() {
  usePageMeta("Our Story · The Kadamb", "The Kadamb is a solid wood furniture workshop in Jodhpur, Rajasthan.");

  return (
    <>
      <PageHero
        wood
        eyebrow="Our story"
        title={
          <>
            Named after a tree. <em>Built like one.</em>
          </>
        }
        text="The kadamb is a sacred tree of India, with golden blossoms and shade that lasts for generations. We set out to make furniture the same way."
      />

      <section>
        <div className="container split">
          <RevealImage src={photoUrl("1547609434-b732edfee020", 1100)} alt="Carpenter at work in the workshop" />
          <Reveal>
            <span className="eyebrow">Who we are</span>
            <h2>
              A workshop in <em>Jodhpur</em>
            </h2>
            <p className="muted">
              Jodhpur has been a furniture-making city for generations. The Kadamb brings together carpenters, carvers and polishers
              from that tradition with clean, modern design.
            </p>
            <p className="muted">
              We work only in solid, seasoned wood. Every piece is built to order, inspected by hand and packed to travel safely,
              whether to a home in Mumbai or a showroom overseas.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="wood" id="craft">
        <div className="container">
          <div className="section-head center">
            <div>
              <span className="eyebrow">What we stand for</span>
              <h2>
                Three <em>promises</em>
              </h2>
            </div>
          </div>
          <div className="values">
            {PROMISES.map(({ title, text }) => (
              <Reveal key={title} className="value">
                <h3>{title}</h3>
                <p className="muted">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="trade">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Trade &amp; projects</span>
            <h2>
              Partners in <em>India and abroad</em>
            </h2>
            <p className="muted">
              We work with retailers, interior designers, architects, hotels and importers. We offer custom sizes and finishes,
              sampling, private-label production and export-ready packing.
            </p>
            <ul className="perks">
              {TRADE_SERVICES.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
            <Link to={paths.contact} className="btn btn-dark">
              Start a trade enquiry
            </Link>
          </Reveal>
          <RevealImage src={photoUrl("1788296817269-8df0458ab799", 1100)} alt="Woodworking tools on a sunlit workbench" />
        </div>
      </section>
    </>
  );
}
