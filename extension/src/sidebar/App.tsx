import { useState } from "react";
import type { GaskeunMessageResponse } from "../shared/messages";
import "./styles.css";

export function App() {
  const [backgroundStatus, setBackgroundStatus] = useState("Belum dicek");

  const checkBackground = () => {
    chrome.runtime.sendMessage(
      { type: "GASKEUN_PING", source: "sidebar" },
      (response: GaskeunMessageResponse) => {
        setBackgroundStatus(response.ok ? "Terhubung" : "Tidak terhubung");
      }
    );
  };

  return (
    <main className="gaskeun-shell">
      <header className="gaskeun-header">
        <div>
          <p className="gaskeun-kicker">Apps Script AI Assistant</p>
          <h1>GASKEUN</h1>
        </div>
        <span className="gaskeun-badge">MVP Shell</span>
      </header>

      <section className="gaskeun-card">
        <h2>Sidebar siap</h2>
        <p>
          Extension berhasil dimuat di editor Google Apps Script. Fase berikutnya akan menambahkan chat AI,
          provider selector, dan local storage.
        </p>
      </section>

      <section className="gaskeun-card gaskeun-status-card">
        <div>
          <h2>Status background</h2>
          <p>{backgroundStatus}</p>
        </div>
        <button type="button" onClick={checkBackground}>
          Cek
        </button>
      </section>
    </main>
  );
}

