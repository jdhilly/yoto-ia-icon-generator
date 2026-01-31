/**
 * Icon generation module using Claude API.
 * Creates 16x16 pixel art PNG icons from icon names.
 */

import Anthropic from "@anthropic-ai/sdk";
import { PNG } from "pngjs";
import * as fs from "fs";

const SYSTEM_PROMPT = `You generate 16x16 pixel art icons for Yoto audio player content.

Given an icon name, create a cute, colorful pixel art icon as a 16x16 grid.

Rules:
- Output ONLY a JSON array of 16 rows, each row is an array of 16 color values
- Each cell is either a hex color string (e.g., "#FF5500") or the string "transparent"
- Use contextual colors that fit the icon meaning (moon=blue/yellow, sun=orange, tree=green, etc.)
- Create bold, simple silhouettes with 2-3 colors maximum
- Make it recognizable at tiny size (16x16 pixels)
- Use cute, playful aesthetic with rounded shapes
- Transparent background (icon sits on transparent)
- Kid-friendly style, like children's book illustrations

Example format:
[
  ["transparent", "transparent", "#FFD700", ...],
  ["transparent", "#4169E1", "#4169E1", ...],
  ...
]`;

/**
 * Generate a 16x16 pixel icon PNG from an icon name.
 * Uses Claude API to create pixel grid, then renders to PNG.
 *
 * @param iconName - Name of icon to generate (e.g., "moon", "star")
 * @param apiKey - Anthropic API key
 * @param outputPath - Path to save PNG file (defaults to <iconName>.png)
 * @returns Path to the created PNG file
 */
export async function generateIcon(
  iconName: string,
  apiKey: string,
  outputPath?: string
): Promise<string> {
  const client = new Anthropic({ apiKey });
  const path = outputPath || `${iconName}.png`;

  try {
    // Call Claude API to get pixel grid
    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2000,
      temperature: 0, // Deterministic output
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: iconName,
        },
      ],
    });

    // Extract text content from response
    const textContent = response.content.find((block) => block.type === "text");
    if (!textContent || textContent.type !== "text") {
      throw new Error("Invalid response: expected 16x16 pixel grid");
    }

    // Parse JSON pixel grid
    let pixelGrid: string[][];
    try {
      pixelGrid = JSON.parse(textContent.text);
    } catch (error) {
      throw new Error("Invalid response: expected 16x16 pixel grid");
    }

    // Validate grid dimensions
    if (!Array.isArray(pixelGrid) || pixelGrid.length !== 16) {
      throw new Error("Invalid response: expected 16x16 pixel grid");
    }
    for (const row of pixelGrid) {
      if (!Array.isArray(row) || row.length !== 16) {
        throw new Error("Invalid response: expected 16x16 pixel grid");
      }
    }

    // Convert pixel grid to PNG
    const png = new PNG({ width: 16, height: 16 });

    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const color = pixelGrid[y][x];
        const idx = (y * 16 + x) * 4;

        if (color === "transparent") {
          // Transparent pixel
          png.data[idx] = 0;
          png.data[idx + 1] = 0;
          png.data[idx + 2] = 0;
          png.data[idx + 3] = 0;
        } else {
          // Parse hex color (#RRGGBB)
          const hex = color.replace("#", "");
          const r = parseInt(hex.substring(0, 2), 16);
          const g = parseInt(hex.substring(2, 4), 16);
          const b = parseInt(hex.substring(4, 6), 16);

          png.data[idx] = r;
          png.data[idx + 1] = g;
          png.data[idx + 2] = b;
          png.data[idx + 3] = 255; // Opaque
        }
      }
    }

    // Write PNG to file
    const buffer = PNG.sync.write(png);
    fs.writeFileSync(path, buffer);

    return path;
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
