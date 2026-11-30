import { Link } from "react-router";
import { CtaSection } from "../../components/CtaSection";
import { usePageMeta } from "../../hooks/usePageMeta";
import { paths } from "../../paths";
import { BuildSection } from "./BuildSection";
import { CollectionTiles } from "./CollectionTiles";
import { FeaturedPieces } from "./FeaturedPieces";
import { Hero } from "./Hero";
import { Marquee } from "./Marquee";
import { Philosophy } from "./Philosophy";
import { TradeSection } from "./TradeSection";
import { TrustStrip } from "./TrustStrip";
import { Woods } from "./Woods";

export function HomePage() {
  usePageMeta("The Kadamb · Handcrafted Solid Wood Furniture");

  return (
    <>
      <Hero />
      <TrustStrip />
      <Philosophy />
      <BuildSection />
      <Marquee />
      <CollectionTiles />
      <FeaturedPieces />
      <Woods />
      <TradeSection />
      <CtaSection
        eyebrow="Start a conversation"
        title={
          <>
            Looking for a piece that fits <em>your space?</em>
          </>
        }
        text="Share what you have in mind. We'll send the catalogue, finishes and a quote within one working day."
      >
        <div className="hero-actions">
          <Link to={paths.contact} className="btn btn-dark">
            Request catalogue
          </Link>
          <Link to={paths.collections()} className="btn btn-outline">
            Browse designs
          </Link>
        </div>
      </CtaSection>
    </>
  );
}
