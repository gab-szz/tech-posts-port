import styles from "./Banner.module.css";
import circuloColorido from "../../assets/circulo_colorido.png";

const Banner = () => {
  return (
    <section className={styles.banner}>
      <div className={styles.apresentacao}>
        <h1>Olá, eu sou Gabriel</h1>
        <p>
          Sou um desenvolvedor apaixonado por tecnologia e este é o meu espaço
          para compartilhar conhecimentos, experiências e projetos. Fique à
          vontade para explorar os posts e interagir!
        </p>
      </div>

      <div className={styles.imagem}>
        <img
          className={styles.circuloColorido}
          src={circuloColorido}
          alt="Imagem"
        />
      </div>
    </section>
  );
};

export default Banner;
