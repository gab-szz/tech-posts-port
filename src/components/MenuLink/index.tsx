import styles from "./MenuLink.module.css";
import { Link, useLocation } from "react-router-dom";
import { type ReactNode, type JSX } from "react";

interface MenuLinkProps {
  children: ReactNode;
  href: string;
}

const MenuLink = ({ children, href }: MenuLinkProps): JSX.Element => {
  const localizacao = useLocation();
  return (
    <Link
      to={href}
      className={`${styles.link} ${
        localizacao.pathname === href ? styles.linkDestacado : ""
      }`}
    >
      {children}
    </Link>
  );
};

export default MenuLink;
