/**
 * Icon suggestion module using Claude API.
 * Analyzes text descriptions and suggests relevant icon names.
 */

import Anthropic from "@anthropic-ai/sdk";

const SYSTEM_PROMPT = `You suggest icon names for Yoto audio player content. Icons are 16x16 pixel art, cute and colorful. Given a playlist description, suggest 3-5 simple, concrete icon names that could represent the content visually. Return ONLY the icon names, one per line, no numbers or bullets. Examples: moon, star, rocket, bunny, tree`;

/**
 * Suggest icon names based on a text description.
 * Uses Claude API to analyze the description and suggest relevant icons.
 *
 * @param description - Text description of playlist content
 * @param apiKey - Anthropic API key
 * @returns Array of 3-5 icon name suggestions
 */
export async function suggestIcons(
  description: string,
  apiKey: string
): Promise<string[]> {
  const client = new Anthropic({ apiKey });

  try {
    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 200,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: description,
        },
      ],
    });

    // Extract text content from response
    const textContent = response.content.find((block) => block.type === "text");
    if (!textContent || textContent.type !== "text") {
      return [];
    }

    // Parse response: split by newlines, trim whitespace, filter empty lines
    const suggestions = textContent.text
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    return suggestions;
  } catch (error) {
    if (error instanceof Anthropic.APIError) {
      throw new Error(`Claude API error: ${error.message}`);
    }
    if (error instanceof Error && error.message.includes("fetch")) {
      throw new Error("Network error: Could not reach Claude API");
    }
    throw error;
  }
}
