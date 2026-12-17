import * as styles from "./schedule.css";
import type { DaySchedule } from "./types";

interface Props {
  schedule: DaySchedule[];
}

export function Programacao({ schedule }: Props) {
  return (
    <section className={styles.sectionProgramacao} id="programacao">
      <div className={styles.container}>
        <div className={styles.tituloSecao}>
          <div className={styles.eyebrow}>Confira os detalhes</div>
          <h2 className={styles.titulo}>Programação</h2>
          <div className={styles.linha} />
        </div>

        <div className={styles.timeline}>
          {schedule.map((dia) => (
            <div key={dia.data} className={styles.diaProgramacao}>
              <div className={styles.diaHeader}>
                <div className={styles.diaData}>
                  <div className={styles.diaNumero}>{dia.data}</div>
                  <div className={styles.diaSemana}>{dia.diaSemana}</div>
                </div>
                <div className={styles.diaMarcador} />
                <div className={styles.diaTitulo}>{dia.titulo}</div>
              </div>

              <ul className={styles.atividadesLista}>
                {dia.activities.map((atv, idx) =>
                  atv.aviso ? (
                    <li
                      key={idx}
                      className={`${styles.avisoAtividade} ${
                        atv.desc === "" ? styles.avisoSimples : ""
                      }`}
                    >
                      {atv.aviso}
                    </li>
                  ) : (
                    <li key={idx} className={styles.atividade}>
                      <span className={styles.atividadeHora}>{atv.hora}</span>
                      <span className={styles.atividadeDesc}>{atv.desc}</span>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
