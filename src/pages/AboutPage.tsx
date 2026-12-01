import { Link } from "react-router";
import { PageHero } from "../components/PageHero";
import { Reveal, RevealImage } from "../components/Reveal";
import { photoUrl } from "../data/images";
import { usePageMeta } from "../hooks/usePageMeta";
import { paths } from "../paths";

// Mission, vision and reasons from The Kadamb's company profile
const PURPOSE = [
  {
    title: "Our mission",
    text: "To craft high-quality wooden furniture and décor that combines traditional craftsmanship with modern design, bringing elegance, durability and function to every space.",
  },
  {
    title: "Our vision",
    text: "To become a trusted name in premium wooden creations, known for timeless designs, sustainable practices and exceptional craftsmanship that enhances lifestyles.",
  },
];

const REASONS = [
  "Premium quality wood",
  "Custom design solutions",
  "Durable, long-lasting products",
  "Affordable pricing",
  "Skilled craftsmanship",
];

const TRADE_SERVICES = [
  "Custom development from your drawings",
  "Samples before bulk production",
  "Pre-shipment quality inspection",
  "Export packing for container loads",
];

export function AboutPage() {
  usePageMeta(
    "Our Story · The Kadamb",
    "The Kadamb crafts premium wooden furniture and décor that blends traditional techniques with contemporary design.",
  );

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
              An expression of <em>artistry</em>
            </h2>
            <p className="muted">
              At The Kadamb, we believe furniture is more than just functional: it is an expression of artistry, warmth and timeless
              elegance. Rooted in a passion for craftsmanship, we create premium wooden furniture and décor that blends traditional
              techniques with contemporary design.
            </p>
            <p className="muted">
              Our collection spans finely crafted wooden décor, designer lamps and lighting, handcrafted tables and chairs, and
              luxurious sofas. Skilled artisans with years of expertise make every piece, with close attention to detail, durability
              and the natural beauty of wood.
            </p>
            <p className="muted">
              We choose high-quality materials and sustainable practices, so whether you are furnishing a home or a commercial
              space, each piece is made to elevate the room and to last.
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
                Mission &amp; <em>vision</em>
              </h2>
            </div>
          </div>
          <div className="values">
            {PURPOSE.map(({ title, text }) => (
              <Reveal key={title} className="value">
                <h3>{title}</h3>
                <p className="muted">{text}</p>
              </Reveal>
            ))}
            <Reveal className="value">
              <h3>Why choose us</h3>
              <ul className="perks muted">
                {REASONS.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </Reveal>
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
