import * as styles from "./org-bar.css";
import type { EventDetails } from "./types";

interface Props {
  organizacao: EventDetails["organizacao"];
}

export function OrgBar({ organizacao }: Props) {
  return (
    <section className={styles.orgBar}>
      <div className={styles.orgBarContainer}>
        <div className={styles.orgItem}>
          <div className={styles.orgLabel}>
            Organização
            <br />e Realização
          </div>
          <div className={styles.orgLogoText}>
            Pedr<span className={styles.orgLogoOn}>on</span> the Road
          </div>
        </div>

        {organizacao.parceiro && (
          <div className={styles.orgItem}>
            <div className={styles.orgLabel}>
              Com a participação
              <br />
              especial de
            </div>
            <div className={styles.orgParceiro}>{organizacao.parceiro}</div>
          </div>
        )}
      </div>
    </section>
  );
}
