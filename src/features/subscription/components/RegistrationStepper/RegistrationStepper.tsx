import { steps } from "../../types";
import * as styles from "./registration-stepper.css";

interface Props {
  currentStep: 1 | 2 | 3;
}

export function RegistrationStepper({ currentStep }: Props) {
  return (
    <div className={styles.steps}>
      {steps.map((step, index) => (
        <div key={step.num} style={{ display: "flex", alignItems: "center" }}>
          <div
            className={`${styles.step} ${
              currentStep === step.num
                ? styles.stepAtivo
                : currentStep > step.num
                  ? styles.stepFeito
                  : ""
            }`}
          >
            <span className={styles.stepNum}>{step.num}</span>
            <span className={styles.stepLabel}>{step.label}</span>
          </div>
          {index < steps.length - 1 && <div className={styles.stepLine} />}
        </div>
      ))}
    </div>
  );
}
