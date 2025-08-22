import AuthComponent from "@/components/AuthComponent";

export default function Home() {
  return (
    <main className="main">
      <h1 style={{ fontSize: "3rem", fontWeight: "bold", marginBottom: "2rem" }}>
        Welcome
      </h1>
      <p style={{ fontSize: "1.25rem", color: "#666", marginBottom: "2rem" }}>
        This is a public page that anyone can see
      </p>
      <AuthComponent />
      <div style={{ marginTop: "2rem" }}>
        <a
          href="/dashboard"
          style={{
            display: "inline-block",
            padding: "12px 24px",
            backgroundColor: "#4F46E5",
            color: "white",
            textDecoration: "none",
            borderRadius: "6px",
            fontSize: "1.125rem",
            fontWeight: "500"
          }}
        >
          Go to Protected Dashboard 🔒
        </a>
        <p style={{ fontSize: "0.875rem", color: "#999", marginTop: "0.5rem" }}>
          (requires authentication)
        </p>
      </div>
    </main>
  );
}