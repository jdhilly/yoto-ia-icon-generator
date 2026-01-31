/**
 * Configuration handling for the yoto-icon CLI.
 * Manages API key resolution from CLI flags and environment variables.
 */

/**
 * Get the Anthropic API key from CLI flag or environment variable.
 * Priority: CLI flag > ANTHROPIC_API_KEY env var
 *
 * @param cliFlag - Optional API key passed via --api-key flag
 * @returns The API key if found, null otherwise
 */
export function getApiKey(cliFlag?: string): string | null {
  // CLI flag takes priority
  if (cliFlag) {
    return cliFlag;
  }

  // Fall back to environment variable
  const envKey = process.env.ANTHROPIC_API_KEY;
  if (envKey) {
    return envKey;
  }

  return null;
}
