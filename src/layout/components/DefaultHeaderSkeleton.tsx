import { colors } from "@/src/shared/styles/colors.css";
import { Skeleton } from "../../shared/components/Skeleton";

export const DefaultHeaderSkeleton = () => {
  return (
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
        <div style={{ display: "flex", gap: 24 }}>
          <Skeleton
            width={70}
            height={14}
            style={{ background: colors.green }}
          />
          <Skeleton
            width={110}
            height={14}
            style={{ background: colors.green }}
          />
          <Skeleton
            width={80}
            height={14}
            style={{ background: colors.green }}
          />
          <Skeleton
            width={120}
            height={14}
            style={{ background: colors.green }}
          />
        </div>
      </div>
    </header>
  );
};
