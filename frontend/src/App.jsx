import { useMemo, useState } from "react";
import "./App.css";

function analyzeMock(text) {
  // Backend puuttuu -> mockataan tulos (satunnaistettu, mutta "tekstin pituus" vaikuttaa vähän)
  const base = Math.random();
  const lenBoost = Math.min(text.trim().length / 200, 1) * 0.1;
  const r = Math.min(base + lenBoost, 1);

  if (r > 0.66) return { label: "Positive", emoji: "😊", score: r };
  if (r > 0.33) return { label: "Neutral", emoji: "😐", score: r };
  return { label: "Negative", emoji: "😡", score: r };
}

export default function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);

  const disabled = useMemo(() => text.trim().length === 0, [text]);

  const tone = result?.label?.toLowerCase(); // "positive" | "neutral" | "negative"

  return (
    <div className="page">
      <div className="app">
        <header className="header">
          <div className="badge">Module 3 - Frontend Deployment</div>
          <h1>Sentiment Analyzer Testing</h1>
          <p>
            Type a message and see the predicted mood. :) 
          </p>
        </header>

        <section className="card">
          <label className="label" htmlFor="input">
            Enter text
          </label>

          <textarea
            id="input"
            className="textarea"
            rows={6}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type a sentence or two..."
          />

          <div className="actions">
            <button
              className="btn primary"
              disabled={disabled}
              
              onClick={async () => {
                  const response = await fetch("http://localhost:8000/analyze", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
            },
                  body: JSON.stringify({ text }),
      });

                  const data = await response.json();

                  setResult({
                  label: data.sentiment.charAt(0).toUpperCase() + data.sentiment.slice(1),
                  emoji:
                    data.sentiment === "positive"
                        ? "😊"
                        : data.sentiment === "negative"
                        ? "😡"
                        : "😐",
                      score: Math.abs(data.polarity),
     });
}}
            >
              Analyze
            </button>

            <button
              className="btn ghost"
              onClick={() => {
                setText("");
                setResult(null);
              }}
            >
              Clear
            </button>
          </div>
        </section>

        {result && (
          <section className={`resultCard ${tone}`}>
            <div className="resultTop">
              <div className="emoji" aria-hidden="true">
                {result.emoji}
              </div>
              <div>
                <div className="resultLabel">{result.label}</div>
                <div className="resultMeta">
                  Confidence: {(result.score * 100).toFixed(0)}%
                </div>
              </div>
            </div>

            <div className="barWrap" aria-label="confidence bar">
              <div className="bar" style={{ width: `${result.score * 100}%` }} />
            </div>

            <div className="hint">
              Tip: Later you can replace the mock with an API call to your backend.
            </div>
          </section>
        )}

        <footer className="footer">
          <span>Build: Vite + React</span>
          <span>Deploy target: Render.com</span>
        </footer>
      </div>
    </div>
  );
}