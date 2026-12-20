import type { EventDetails } from "../../types";
import * as styles from "./org-bar.css";

interface Props {
  organization: EventDetails["organization"];
}

export function OrgBar({ organization }: Props) {
  return (
    <section className={styles.orgBar}>
      <div className={styles.orgBarContainer}>
        <div className={styles.orgItem}>
          <div className={styles.orgLabel}>
            Organização
            <br />e Realização
          </div>
          <div className={styles.orgLogoText}>Pedron por aí</div>
        </div>

        {organization.partner && (
          <div className={styles.orgItem}>
            <div className={styles.orgLabel}>
              Com a participação
              <br />
              especial de
            </div>
            <div className={styles.orgPartner}>{organization.partner}</div>
          </div>
        )}
      </div>
    </section>
  );
}
