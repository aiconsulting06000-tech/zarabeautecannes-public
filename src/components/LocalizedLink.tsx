import { Link, type LinkProps } from "react-router-dom";
import { useLocalePath } from "@/i18n/useLocalePath";

type LocalizedLinkProps = Omit<LinkProps, "to"> & { to: string };

/** A Link that automatically prepends the current locale prefix. */
const LocalizedLink = ({ to, ...rest }: LocalizedLinkProps) => {
  const lp = useLocalePath();
  return <Link to={lp(to)} {...rest} />;
};

export default LocalizedLink;
