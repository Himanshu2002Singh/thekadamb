import { Link } from "react-router";
import logoUrl from "../assets/kadamb-logo.webp";
import { paths } from "../paths";

interface LogoProps {
  onClick?: () => void;
}

export function Logo({ onClick }: LogoProps) {
  return (
    <Link to={paths.home} className="logo" onClick={onClick}>
      <img src={logoUrl} alt="The Kadamb" width={400} height={400} />
    </Link>
  );
}
