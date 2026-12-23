import { IoWarningOutline } from "react-icons/io5";
import { alertBox } from "./step-payment.css";

export const AlertBox = () => {
  return (
    <div className={alertBox}>
      <strong
        style={{
          display: "flex",
          gap: "0.2rem",
          alignItems: "center",
        }}
      >
        <IoWarningOutline size={17} /> Antes de pagar, confira:
      </strong>
      <p>
        • No app do seu banco, verifique se o nome do beneficiário é{" "}
        <strong>Pedron por aí</strong>. <br />• Se não for, não confirme o
        pagamento.
      </p>
    </div>
  );
};
