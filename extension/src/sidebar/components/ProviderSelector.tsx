import { getProviders } from "../../providers/registry";

interface ProviderSelectorProps {
  providerId: string;
  onProviderChange: (providerId: string) => void;
}

export function ProviderSelector({ providerId, onProviderChange }: ProviderSelectorProps) {
  return (
    <label className="gaskeun-field">
      <span>Provider</span>
      <select value={providerId} onChange={(event) => onProviderChange(event.target.value)}>
        {getProviders().map((provider) => (
          <option key={provider.id} value={provider.id}>
            {provider.name}
          </option>
        ))}
      </select>
    </label>
  );
}

