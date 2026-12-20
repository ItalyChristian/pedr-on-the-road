import type { DaySchedule } from "../../types";
import * as styles from "./schedule.css";

interface Props {
  schedule: DaySchedule[];
}

export function Schedule({ schedule }: Props) {
  return (
    <section className={styles.sectionSchedule} id="programacao">
      <div className={styles.container}>
        <div className={styles.sectionTitle}>
          <div className={styles.eyebrow}>Confira os detalhes</div>
          <h2 className={styles.title}>Programação</h2>
          <div className={styles.underline} />
        </div>

        <div className={styles.timeline}>
          {schedule.map((day) => (
            <div key={day.date} className={styles.daySchedule}>
              <div className={styles.dayHeader}>
                <div className={styles.dayDate}>
                  <div className={styles.dayNumber}>{day.date}</div>
                  <div className={styles.dayWeek}>{day.weekDay}</div>
                </div>
                <div className={styles.dayMarker} />
                <div className={styles.dayTitle}>{day.title}</div>
              </div>

              <ul className={styles.activitiesList}>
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
                      <span className={styles.activityHour}>
                        {activity.time}
                      </span>
                      <span className={styles.activityDescription}>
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
