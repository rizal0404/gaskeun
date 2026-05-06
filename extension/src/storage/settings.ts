import { getDefaultProvider, getProvider } from "../providers/registry";

export interface ProviderConfig {
  apiKey: string;
  model: string;
  baseUrl: string;
  endpointPath: string;
}

export interface GaskeunSettings {
  providerId: string;
  apiKey: string;
  model: string;
  baseUrl: string;
  endpointPath: string;
  includeContext: boolean;
  providerConfigs: Record<string, ProviderConfig>;
}

const SETTINGS_KEY = "gaskeun.settings";
const defaultProvider = getDefaultProvider();

export const defaultSettings: GaskeunSettings = {
  providerId: defaultProvider.id,
  apiKey: "",
  model: defaultProvider.defaultModel,
  baseUrl: defaultProvider.defaultBaseUrl,
  endpointPath: defaultProvider.defaultEndpointPath,
  includeContext: true,
  providerConfigs: {}
};

function currentProviderConfig(settings: GaskeunSettings): ProviderConfig {
  return {
    apiKey: settings.apiKey,
    model: settings.model,
    baseUrl: settings.baseUrl,
    endpointPath: settings.endpointPath
  };
}

export function settingsForProvider(providerId: string, currentSettings: GaskeunSettings): GaskeunSettings {
  const updatedConfigs: Record<string, ProviderConfig> = {
    ...currentSettings.providerConfigs,
    [currentSettings.providerId]: currentProviderConfig(currentSettings)
  };

  const saved = updatedConfigs[providerId];

  if (saved) {
    return {
      ...currentSettings,
      providerId,
      apiKey: saved.apiKey,
      model: saved.model,
      baseUrl: saved.baseUrl,
      endpointPath: saved.endpointPath,
      includeContext: currentSettings.includeContext,
      providerConfigs: updatedConfigs
    };
  }

  const provider = getProvider(providerId);

  if (!provider) {
    return { ...currentSettings, providerId, providerConfigs: updatedConfigs };
  }

  return {
    ...currentSettings,
    providerId,
    apiKey: "",
    model: provider.defaultModel,
    baseUrl: provider.defaultBaseUrl,
    endpointPath: provider.defaultEndpointPath,
    includeContext: currentSettings.includeContext,
    providerConfigs: updatedConfigs
  };
}

export async function loadSettings(): Promise<GaskeunSettings> {
  const result = await chrome.storage.local.get(SETTINGS_KEY);
  const stored = result[SETTINGS_KEY] as Partial<GaskeunSettings> | undefined;

  if (!stored) {
    return defaultSettings;
  }

  const configs = stored.providerConfigs ?? {};
  const providerId = stored.providerId ?? defaultSettings.providerId;
  const saved = configs[providerId];

  if (saved) {
    return {
      providerId,
      apiKey: saved.apiKey,
      model: saved.model,
      baseUrl: saved.baseUrl,
      endpointPath: saved.endpointPath,
      includeContext: stored.includeContext ?? defaultSettings.includeContext,
      providerConfigs: configs
    };
  }

  const provider = getProvider(providerId);

  return {
    providerId,
    apiKey: stored.apiKey ?? "",
    model: provider?.defaultModel ?? stored.model ?? defaultSettings.model,
    baseUrl: provider?.defaultBaseUrl ?? stored.baseUrl ?? defaultSettings.baseUrl,
    endpointPath: provider?.defaultEndpointPath ?? stored.endpointPath ?? defaultSettings.endpointPath,
    includeContext: stored.includeContext ?? defaultSettings.includeContext,
    providerConfigs: configs
  };
}

export async function saveSettings(settings: GaskeunSettings): Promise<void> {
  const toSave: GaskeunSettings = {
    ...settings,
    providerConfigs: {
      ...settings.providerConfigs,
      [settings.providerId]: currentProviderConfig(settings)
    }
  };
  await chrome.storage.local.set({ [SETTINGS_KEY]: toSave });
}
