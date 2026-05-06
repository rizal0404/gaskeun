export interface GenerateTextInput {
  prompt: string;
  apiKey: string;
  model?: string;
  baseUrl?: string;
  endpointPath?: string;
}

export interface GenerateTextResult {
  text: string;
  raw?: unknown;
}

export interface AIProvider {
  id: string;
  name: string;
  defaultModel: string;
  defaultBaseUrl: string;
  defaultEndpointPath: string;
  requiresEndpointPath: boolean;
  generateText(input: GenerateTextInput): Promise<GenerateTextResult>;
}

export interface ProviderError {
  userMessage: string;
  technicalMessage: string;
  canRetry: boolean;
}
