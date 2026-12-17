import * as styles from "./schedule.css";
import type { DaySchedule } from "./types";

interface Props {
  schedule: DaySchedule[];
}

export function Schedule({ schedule }: Props) {
  return (
    <section className={styles.sectionProgramacao} id="programacao">
      <div className={styles.container}>
        <div className={styles.tituloSecao}>
          <div className={styles.eyebrow}>Confira os detalhes</div>
          <h2 className={styles.titulo}>Programação</h2>
          <div className={styles.linha} />
        </div>

        <div className={styles.timeline}>
          {schedule.map((day) => (
            <div key={day.date} className={styles.diaProgramacao}>
              <div className={styles.diaHeader}>
                <div className={styles.diaData}>
                  <div className={styles.diaNumero}>{day.date}</div>
                  <div className={styles.diaSemana}>{day.weekDay}</div>
                </div>
                <div className={styles.diaMarcador} />
                <div className={styles.diaTitulo}>{day.title}</div>
              </div>

              <ul className={styles.atividadesLista}>
                {day.activities.map((activity, idx) =>
                  activity.notice ? (
                    <li
                      key={idx}
                      className={`${styles.avisoAtividade} ${
                        activity.description === "" ? styles.avisoSimples : ""
                      }`}
                    >
                      {activity.notice}
                    </li>
                  ) : (
                    <li key={idx} className={styles.atividade}>
                      <span className={styles.atividadeHora}>{activity.time}</span>
                      <span className={styles.atividadeDesc}>
                        {activity.description}
                      </span>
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
