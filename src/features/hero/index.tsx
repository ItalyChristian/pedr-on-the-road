import * as styles from "./styles.css";

export const Hero = () => {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>
        Encontros que movem histórias sobre rodas
      </h1>
      <p className={styles.description}>
        Somos a família Pedron — conectamos viajantes de motorhome da região em
        eventos memoráveis. Venha fazer parte dessa estrada.
      </p>
    </div>
  );
};
