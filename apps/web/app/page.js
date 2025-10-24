"use client";
import { useSession, signOut } from "next-auth/react";

export default function HomePage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading...</p>;
  }

  if (!session) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h2>You are not signed in ❌</h2>
        <a
          href="/api/auth/signin"
          style={{
            display: "inline-block",
            marginTop: "20px",
            padding: "10px 20px",
            backgroundColor: "#4285F4",
            color: "white",
            borderRadius: "5px",
            textDecoration: "none",
          }}
        >
          Sign in with Google
        </a>
      </div>
    );
  }

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Welcome, {session.user.name}! 🎉</h2>
      <p>Email: {session.user.email}</p>
      {session.user.image && (
        <img
          src={session.user.image}
          alt="Profile picture"
          style={{
            width: "100px",
            height: "100px",
            borderRadius: "50%",
            marginTop: "20px",
          }}
        />
      )}
      <br />
      <button
        onClick={() => signOut({ callbackUrl: "/" })}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: "red",
          color: "white",
          borderRadius: "5px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </div>
  );
}
