export interface LLMProvider {
  readonly name: string;
  /** Returns the model's plain-text reply. Throws on transport/API errors. */
  complete(input: { system: string; user: string; maxTokens: number }): Promise<string>;
}
