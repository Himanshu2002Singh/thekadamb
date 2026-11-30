import { Link } from "react-router";
import { PageHero } from "../components/PageHero";
import { usePageMeta } from "../hooks/usePageMeta";
import { paths } from "../paths";

export function NotFoundPage() {
  usePageMeta("Page not found · The Kadamb");

  return (
    <PageHero
      eyebrow="Page not found"
      title={
        <>
          This page has <em>moved on.</em>
        </>
      }
      text="The link may be old or mistyped. The collections are a good place to start."
    >
      <Link to={paths.collections()} className="btn btn-dark">
        Browse the collections
      </Link>
    </PageHero>
  );
}
