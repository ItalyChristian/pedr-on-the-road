import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#f4efe6",
        padding: "0 24px",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontWeight: 800,
          fontSize: "4rem",
          color: "#2a3f35",
          marginBottom: 8,
        }}
      >
        404
      </h1>
      <p
        style={{
          color: "#6b6b6b",
          fontSize: "1.1rem",
          marginBottom: 32,
          maxWidth: 480,
        }}
      >
        Ops! A página que você procura não existe ou foi movida.
      </p>
      <Link
        href="/"
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "14px 32px",
          borderRadius: 50,
          background: "#9A3412",
          color: "#fff",
          fontFamily: "'Montserrat', sans-serif",
          fontWeight: 600,
          fontSize: ".95rem",
          textDecoration: "none",
        }}
      >
        Voltar para o início
      </Link>
    </main>
  );
}
