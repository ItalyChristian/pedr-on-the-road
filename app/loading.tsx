import { DefaultHeaderSkeleton } from "@/src/layout/components/DefaultHeaderSkeleton";
import { Skeleton } from "@/src/shared/components/Skeleton";
import * as styles from "@/src/shared/components/Skeleton/styles.css";
import { colors } from "@/src/shared/styles/colors.css";

export default function HomeLoading() {
  return (
    <>
      <span className={styles.srOnly}>Carregando página inicial…</span>

      <DefaultHeaderSkeleton />

      {/* Hero skeleton */}
      <section
        style={{
          background: colors.darkGreen,
          padding: "110px 1.5rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
        }}
      >
        <Skeleton
          width="min(80%, 700px)"
          height={44}
          style={{ background: colors.green }}
        />
        <Skeleton
          width="min(60%, 520px)"
          height={20}
          style={{ background: colors.green }}
        />
        <Skeleton
          width="min(50%, 420px)"
          height={20}
          style={{ background: colors.green }}
        />
        <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
          <Skeleton
            width={190}
            height={48}
            variant="pill"
            style={{ background: colors.terracota, opacity: 0.6 }}
          />
          <Skeleton
            width={190}
            height={48}
            variant="pill"
            style={{ background: colors.green }}
          />
        </div>
      </section>

      {/* Próximos eventos */}
      <section style={{ padding: "80px 1.5rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <Skeleton
              width={90}
              height={12}
              style={{ margin: "0 auto 10px" }}
            />
            <Skeleton
              width={260}
              height={32}
              style={{ margin: "0 auto 14px" }}
            />
            <Skeleton width={70} height={4} style={{ margin: "0 auto" }} />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 26,
            }}
          >
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  background: "#fff",
                  borderRadius: 14,
                  overflow: "hidden",
                  boxShadow: "0 4px 18px rgba(0,0,0,.08)",
                }}
              >
                <Skeleton height={170} radius={0} />
                <div
                  style={{
                    padding: 22,
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  <Skeleton width="70%" height={20} />
                  <Skeleton width="45%" height={12} />
                  <Skeleton width="100%" height={14} />
                  <Skeleton width="90%" height={14} />
                  <Skeleton
                    width={160}
                    height={42}
                    variant="pill"
                    style={{ marginTop: 8 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Faixa CTA */}
      <section
        style={{
          background: colors.green,
          padding: "64px 1.5rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
        }}
      >
        <Skeleton
          width="min(70%, 480px)"
          height={30}
          style={{ background: colors.darkGreen }}
        />
        <Skeleton
          width="min(60%, 400px)"
          height={16}
          style={{ background: colors.darkGreen }}
        />
        <Skeleton
          width={180}
          height={48}
          variant="pill"
          style={{ background: colors.terracota, opacity: 0.6 }}
        />
      </section>

      {/* Sobre */}
      <section style={{ padding: "80px 1.5rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <Skeleton
              width={90}
              height={12}
              style={{ margin: "0 auto 10px" }}
            />
            <Skeleton
              width={200}
              height={32}
              style={{ margin: "0 auto 14px" }}
            />
            <Skeleton width={70} height={4} style={{ margin: "0 auto" }} />
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 50,
              alignItems: "center",
            }}
          >
            <Skeleton height={320} radius={16} />
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <Skeleton width="80%" height={28} />
              <Skeleton width="100%" height={14} />
              <Skeleton width="95%" height={14} />
              <Skeleton width="90%" height={14} />
              <Skeleton width="85%" height={14} />
            </div>
          </div>
        </div>
      </section>

      {/* Galeria */}
      <section style={{ padding: "80px 1.5rem", background: "#fff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <Skeleton
              width={90}
              height={12}
              style={{ margin: "0 auto 10px" }}
            />
            <Skeleton
              width={240}
              height={32}
              style={{ margin: "0 auto 14px" }}
            />
            <Skeleton width={70} height={4} style={{ margin: "0 auto" }} />
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: 16,
            }}
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton
                key={i}
                height="100%"
                radius={12}
                style={{ aspectRatio: "1" }}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
