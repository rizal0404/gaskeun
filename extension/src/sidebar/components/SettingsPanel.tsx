import type { GaskeunSettings } from "../../storage/settings";
import { getProvider } from "../../providers/registry";
import { ProviderSelector } from "./ProviderSelector";

interface SettingsPanelProps {
  settings: GaskeunSettings;
  isSaved: boolean;
  onSettingsChange: (settings: GaskeunSettings) => void;
  onProviderChange: (providerId: string) => void;
  onSave: () => void;
}

export function SettingsPanel({ settings, isSaved, onSettingsChange, onProviderChange, onSave }: SettingsPanelProps) {
  const provider = getProvider(settings.providerId);

  return (
    <section className="gaskeun-card gaskeun-settings">
      <div className="gaskeun-section-heading">
        <div>
          <h2>Settings</h2>
          <p>API key disimpan lokal di Chrome storage.</p>
        </div>
        <button type="button" onClick={onSave}>
          Save
        </button>
      </div>

      <ProviderSelector
        providerId={settings.providerId}
        onProviderChange={onProviderChange}
      />

      {provider ? (
        <div className="gaskeun-provider-hint">
          <strong>{provider.name}</strong>
          <span>Default: {provider.defaultBaseUrl}{provider.requiresEndpointPath ? provider.defaultEndpointPath : ""}</span>
        </div>
      ) : null}

      <label className="gaskeun-field">
        <span>Base URL</span>
        <input
          type="url"
          value={settings.baseUrl}
          onChange={(event) => onSettingsChange({ ...settings, baseUrl: event.target.value })}
          placeholder="https://api.openai.com/v1"
        />
      </label>

      <label className="gaskeun-field">
        <span>Endpoint Path</span>
        <input
          value={settings.endpointPath}
          disabled={provider?.requiresEndpointPath === false}
          onChange={(event) => onSettingsChange({ ...settings, endpointPath: event.target.value })}
          placeholder="/chat/completions"
        />
      </label>

      <label className="gaskeun-field">
        <span>Model</span>
        <input
          value={settings.model}
          onChange={(event) => onSettingsChange({ ...settings, model: event.target.value })}
          placeholder="gpt-4o-mini"
        />
      </label>

      <label className="gaskeun-field">
        <span>API Key</span>
        <input
          type="password"
          value={settings.apiKey}
          onChange={(event) => onSettingsChange({ ...settings, apiKey: event.target.value })}
          placeholder="sk-..."
        />
      </label>

      <label className="gaskeun-check-field">
        <input
          type="checkbox"
          checked={settings.includeContext}
          onChange={(event) => onSettingsChange({ ...settings, includeContext: event.target.checked })}
        />
        <span>Include active Apps Script file as context</span>
      </label>

      {isSaved ? <p className="gaskeun-save-status">Settings tersimpan.</p> : null}
    </section>
  );
}
