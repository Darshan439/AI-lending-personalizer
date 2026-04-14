import { useState } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [adText, setAdText] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!url || !adText) {
      alert("Please enter both URL and Ad Text");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/personalize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url, adText }),
      });

      const data = await res.json();

      setResult(
        data.personalized ||
          "<html><body><h2>No preview available</h2></body></html>"
      );
    } catch (error) {
      console.error("Frontend Error:", error);

      setResult(`
        <html>
          <body style="background:white;color:black;padding:20px;">
            <h2>Error loading preview</h2>
          </body>
        </html>
      `);
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f6f8", // 
        fontFamily: "Arial",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          background: "#111",
          color: "white",
          padding: "15px 30px",
          fontWeight: "bold",
          fontSize: "18px",
        }}
      >
        AI Personalizer
      </div>

      {/* MAIN */}
      <div
        style={{
          maxWidth: "900px",
          margin: "40px auto",
          background: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        }}
      >
        <h1 style={{ marginBottom: 5 }}>
          Landing Page Personalizer 🚀
        </h1>

        <p style={{ color: "#555", marginBottom: 10, fontSize: "14px" }}>
          Enter a URL and ad text to dynamically personalize an existing page.
        </p>

      
        <p
          style={{
            fontSize: "14px",
            color: "#444",
            marginBottom: 20,
            fontWeight: "500",
          }}
        >
          This system applies rule-based personalization aligned with ad intent and CRO principles.
        </p>

        {/* URL INPUT */}
        <label
          style={{
            fontSize: "14px",
            fontWeight: "600",
            color: "#222",
          }}
        >
          Landing Page URL
        </label>

        <input
          type="text"
          placeholder="https://books.toscrape.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          style={inputStyle}
        />

        {/* AD TEXT INPUT */}
        <label
          style={{
            fontSize: "14px",
            fontWeight: "600",
            color: "#222",
          }}
        >
          Ad Creative Text
        </label>

        <input
          type="text"
          placeholder="50% OFF Books Today"
          value={adText}
          onChange={(e) => setAdText(e.target.value)}
          style={inputStyle}
        />

        {/*  FIXED CHIPS */}
        <div style={{ marginBottom: 15 }}>
          <span
            style={{
              fontSize: "13px",
              color: "#444",
              fontWeight: "500",
            }}
          >
            Try:
          </span>

          <button
            onClick={() => setAdText("50% OFF Books Today")}
            style={chipStyle}
          >
            50% OFF
          </button>

          <button
            onClick={() => setAdText("Free books for you")}
            style={chipStyle}
          >
            Free Offer
          </button>

          <button
            onClick={() => setAdText("New arrivals in books")}
            style={chipStyle}
          >
            New Arrivals
          </button>
        </div>

        {/* BUTTON */}
        <button onClick={handleSubmit} disabled={loading} style={buttonStyle}>
          {loading ? "Generating..." : "Generate Personalized Page"}
        </button>

        {/* LOADING */}
        {loading && (
          <p style={{ marginTop: 10, color: "#666" }}>
            🔄 Analyzing page + applying personalization...
          </p>
        )}

        {/* DIVIDER */}
        <hr style={dividerStyle} />

        {/* PREVIEW HEADER */}
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <h3>Preview</h3>
          <span style={{ fontSize: "12px", color: "#666" }}>
            Live personalized output
          </span>
        </div>

        {/* PREVIEW */}
        <iframe
          key={result}
          srcDoc={result || "<h2>Preview will appear here</h2>"}
          style={iframeStyle}
        />
      </div>
    </div>
  );
}


const inputStyle = {
  width: "100%",
  padding: "14px",
  marginTop: "6px",
  marginBottom: "12px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "14px",
  color: "#000",
  backgroundColor: "#fff",
};

const buttonStyle = {
  width: "100%",
  padding: "14px",
  background: "linear-gradient(90deg,#ff4d4d,#ff6a6a)",
  color: "white",
  border: "none",
  borderRadius: "8px",
  fontSize: "16px",
  cursor: "pointer",
};

const dividerStyle = {
  margin: "25px 0",
  border: "none",
  borderTop: "1px solid #eee",
};

const iframeStyle = {
  width: "100%",
  height: "650px",
  border: "1px solid #eee",
  borderRadius: "10px",
  background: "white",
};

const chipStyle = {
  marginLeft: "8px",
  padding: "6px 12px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  background: "#ffffff",
  cursor: "pointer",
  fontSize: "13px",
  fontWeight: "500",
  color: "#333",
};