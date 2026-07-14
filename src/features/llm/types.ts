export type LlmProvider = 'openai' | 'anthropic' | 'gemini' | 'azure';

export const PROVIDERS: { id: LlmProvider; label: string; defaultModel: string }[] = [
  { id: 'openai', label: 'OpenAI', defaultModel: 'gpt-4o' },
  { id: 'anthropic', label: 'Anthropic', defaultModel: 'claude-sonnet-5' },
  { id: 'gemini', label: 'Google Gemini', defaultModel: 'gemini-2.0-flash' },
  { id: 'azure', label: 'Azure Foundry', defaultModel: '' },
];

export type LlmConfig = {
  provider: LlmProvider;
  apiKey: string;
  model: string;
  /** Azure Foundry only. */
  azureEndpoint?: string;
  azureDeployment?: string;
  azureApiVersion?: string;
};

export const emptyLlmConfig: LlmConfig = {
  provider: 'openai',
  apiKey: '',
  model: 'gpt-4o',
};
