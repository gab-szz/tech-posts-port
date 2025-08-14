import MenuLink from "../MenuLink";
import styles from "./Menu.module.css";

export default function Menu() {
  return (
    <header>
      <nav className={styles.navegacao}>
        <MenuLink href="/">Início</MenuLink>
        <MenuLink href="/sobremim">Sobre Mim</MenuLink>
      </nav>
    </header>
  );
}
