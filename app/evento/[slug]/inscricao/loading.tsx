import { Skeleton } from "@/src/shared/components/Skeleton";
import * as styles from "@/src/shared/components/Skeleton/styles.css";
import { colors } from "@/src/shared/styles/colors.css";

export default function SubscriptionLoading() {
  return (
    <>
      <span className={styles.srOnly}>Carregando formulário de inscrição…</span>

      {/* Header */}
      <header
        style={{
          background: colors.darkGreen,
          padding: "0 1.5rem",
          height: 74,
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Skeleton
            width={160}
            height={24}
            style={{ background: colors.green }}
          />
          <Skeleton
            width={140}
            height={14}
            style={{ background: colors.green }}
          />
        </div>
      </header>

      {/* Container central */}
      <main
        style={{
          background: colors.linen,
          minHeight: "100vh",
          padding: "40px 1.5rem 80px",
        }}
      >
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          {/* Stepper */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 8,
              marginBottom: 40,
            }}
          >
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ display: "flex", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Skeleton
                    width={28}
                    height={28}
                    variant="circle"
                    style={{
                      background: i === 0 ? colors.terracota : colors.quillGrey,
                      opacity: i === 0 ? 0.7 : 1,
                    }}
                  />
                  <Skeleton width={i === 2 ? 80 : 60} height={12} />
                </div>
                {i < 2 && (
                  <div
                    style={{
                      width: 40,
                      height: 2,
                      background: colors.quillGrey,
                      margin: "0 8px",
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Card do formulário */}
          <div
            style={{
              background: "#ffffff",
              borderRadius: 16,
              padding: 36,
              boxShadow: "0 6px 1.5rem rgba(0,0,0,.08)",
            }}
          >
            <Skeleton width={240} height={28} style={{ marginBottom: 8 }} />
            <Skeleton width="75%" height={14} style={{ marginBottom: 28 }} />

            {/* Campo: Nome completo */}
            <div style={{ marginBottom: 20 }}>
              <Skeleton width={110} height={12} style={{ marginBottom: 8 }} />
              <Skeleton width="100%" height={46} radius={10} />
            </div>

            {/* Linha: WhatsApp + E-mail */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
                marginBottom: 20,
              }}
            >
              <div>
                <Skeleton width={80} height={12} style={{ marginBottom: 8 }} />
                <Skeleton width="100%" height={46} radius={10} />
              </div>
              <div>
                <Skeleton width={50} height={12} style={{ marginBottom: 8 }} />
                <Skeleton width="100%" height={46} radius={10} />
              </div>
            </div>

            {/* Linha: Evento + Quantidade */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
                marginBottom: 24,
              }}
            >
              <div>
                <Skeleton width={60} height={12} style={{ marginBottom: 8 }} />
                <Skeleton width="100%" height={46} radius={10} />
              </div>
              <div>
                <Skeleton width={130} height={12} style={{ marginBottom: 8 }} />
                <Skeleton width="100%" height={46} radius={10} />
              </div>
            </div>

            {/* Botão */}
            <Skeleton
              width="100%"
              height={48}
              variant="pill"
              style={{ background: colors.terracota, opacity: 0.55 }}
            />
          </div>
        </div>
      </main>
    </>
  );
}
