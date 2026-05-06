import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { SettingsPanel } from "../sidebar/components/SettingsPanel";
import {
  defaultSettings,
  loadSettings,
  saveSettings,
  settingsForProvider,
  type GaskeunSettings
} from "../storage/settings";
import "../sidebar/styles.css";

function PopupApp() {
  const [settings, setSettings] = useState<GaskeunSettings>(defaultSettings);
  const [isSettingsSaved, setIsSettingsSaved] = useState(false);

  useEffect(() => {
    loadSettings().then(setSettings).catch(() => undefined);
  }, []);

  const handleSaveSettings = async () => {
    await saveSettings(settings);
    setIsSettingsSaved(true);
    window.setTimeout(() => setIsSettingsSaved(false), 1800);
  };

  const handleProviderChange = (providerId: string) => {
    setSettings((currentSettings) => settingsForProvider(providerId, currentSettings));
  };

  return (
    <main className="gaskeun-popup-shell">
      <header className="gaskeun-popup-header">
        <strong>GASKEUN</strong>
        <span>Configuration</span>
      </header>
      <SettingsPanel
        settings={settings}
        isSaved={isSettingsSaved}
        onSettingsChange={setSettings}
        onProviderChange={handleProviderChange}
        onSave={handleSaveSettings}
      />
    </main>
  );
}

const root = document.getElementById("root");

if (!root) {
  throw new Error("GASKEUN popup root element not found");
}

createRoot(root).render(
  <StrictMode>
    <PopupApp />
  </StrictMode>
);
