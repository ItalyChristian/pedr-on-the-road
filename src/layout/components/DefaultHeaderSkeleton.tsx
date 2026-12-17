import { Skeleton } from "../../shared/components/Skeleton";

export const DefaultHeaderSkeleton = () => {
  return (
    <header
      style={{
        background: "#2a3f35",
        padding: "0 24px",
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
        <Skeleton width={160} height={24} style={{ background: "#3d5a4c" }} />
        <div style={{ display: "flex", gap: 24 }}>
          <Skeleton width={70} height={14} style={{ background: "#3d5a4c" }} />
          <Skeleton width={110} height={14} style={{ background: "#3d5a4c" }} />
          <Skeleton width={80} height={14} style={{ background: "#3d5a4c" }} />
          <Skeleton width={120} height={14} style={{ background: "#3d5a4c" }} />
        </div>
      </div>
    </header>
  );
};
