import { FaTicket } from "react-icons/fa6";
import { ImCalendar } from "react-icons/im";
import { MdLocationPin } from "react-icons/md";
import * as styles from "./event-info.css";

interface EventInfoProps {
  when: string | null;
  where: string | null;
  investment: string | null;
}

export const EventInfo = ({ when, where, investment }: EventInfoProps) => {
  return (
    <div className={styles.eventMeta}>
      <div className={styles.metaItem}>
        <div className={styles.metaIcon}>
          <ImCalendar />
        </div>
        <div>
          <strong className={styles.metaTextStrong}>Quando</strong>
          <span className={styles.metaTextSpan}>{when}</span>
        </div>
      </div>
      <div className={styles.metaItem}>
        <div className={styles.metaIcon}>
          <MdLocationPin />
        </div>
        <div>
          <strong className={styles.metaTextStrong}>Onde</strong>
          <span className={styles.metaTextSpan}>{where}</span>
        </div>
      </div>
      <div className={styles.metaItem}>
        <div className={styles.metaIcon}>
          <FaTicket />
        </div>
        <div>
          <strong className={styles.metaTextStrong}>Investimento</strong>
          <span className={styles.metaTextSpan}>{investment}</span>
        </div>
      </div>
    </div>
  );
};
