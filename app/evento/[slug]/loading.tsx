import { Skeleton } from "@/src/shared/components/Skeleton";
import * as styles from "@/src/shared/components/Skeleton/styles.css";
import { colors } from "@/src/shared/styles/colors.css";

export default function EventLoading() {
  return (
    <>
      <span className={styles.srOnly}>Carregando página do evento…</span>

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

      {/* Hero editorial */}
      <section style={{ background: colors.linen, padding: "60px 1.5rem 0" }}>
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 48,
            alignItems: "center",
          }}
        >
          <div
            style={{
              paddingBottom: 60,
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <Skeleton
              width={150}
              height={28}
              variant="pill"
              style={{ background: colors.terracota, opacity: 0.6 }}
            />
            <Skeleton width="90%" height={52} />
            <Skeleton width="70%" height={52} />
            <Skeleton width="100%" height={18} style={{ marginTop: 8 }} />
            <Skeleton width="85%" height={18} />

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 14,
                marginTop: 16,
              }}
            >
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={{ display: "flex", alignItems: "center", gap: 12 }}
                >
                  <Skeleton width={40} height={40} variant="circle" />
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 6,
                      flex: 1,
                    }}
                  >
                    <Skeleton width={80} height={12} />
                    <Skeleton width="60%" height={14} />
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 16, marginTop: 16 }}>
              <Skeleton
                width={190}
                height={48}
                variant="pill"
                style={{ background: colors.accentGreen, opacity: 0.5 }}
              />
              <Skeleton width={170} height={48} variant="pill" />
            </div>
          </div>

          <Skeleton height={420} radius={24} />
        </div>
      </section>

      {/* Barra de organização */}
      <section
        style={{
          background: "#fff",
          padding: 24,
          borderBottom: "1px solid #e6ddcf",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Skeleton width={110} height={28} />
            <Skeleton width={150} height={22} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Skeleton width={120} height={28} />
            <Skeleton width={120} height={24} />
          </div>
        </div>
      </section>

      {/* Programação */}
      <section style={{ padding: "80px 1.5rem", background: "#fff" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <Skeleton
              width={120}
              height={12}
              style={{ margin: "0 auto 10px" }}
            />
            <Skeleton
              width={220}
              height={36}
              style={{ margin: "0 auto 16px" }}
            />
            <Skeleton width={70} height={4} style={{ margin: "0 auto" }} />
          </div>

          <div style={{ position: "relative" }}>
            {[0, 1, 2].map((dia) => (
              <div key={dia} style={{ marginBottom: 48 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 24,
                    marginBottom: 24,
                  }}
                >
                  <div
                    style={{
                      width: 90,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-end",
                      gap: 6,
                    }}
                  >
                    <Skeleton width={70} height={28} />
                    <Skeleton width={60} height={12} />
                  </div>
                  <Skeleton
                    width={16}
                    height={16}
                    variant="circle"
                    style={{ background: colors.terracota, opacity: 0.6 }}
                  />
                  <Skeleton width="45%" height={22} />
                </div>

                <div
                  style={{
                    paddingLeft: 144,
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                  }}
                >
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} style={{ display: "flex", gap: 16 }}>
                      <Skeleton width={50} height={16} />
                      <Skeleton
                        width={`${60 + ((i * 13) % 30)}%`}
                        height={16}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
