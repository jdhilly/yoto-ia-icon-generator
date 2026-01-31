/**
 * CLI setup using Commander.
 * Defines commands, options, and help output for yoto-icon.
 */

import { Command } from "commander";
import { getApiKey } from "./config.js";
import { suggestIcons } from "./suggest.js";
import { generateIcon } from "./generate.js";

export const program = new Command();

program
  .name("yoto-icon")
  .description(
    "Generate 16x16 pixel icons for Yoto audio player content using Claude AI"
  )
  .version("0.1.0")
  .option(
    "--api-key <key>",
    "Override ANTHROPIC_API_KEY environment variable"
  );

/**
 * Validate that an API key is available.
 * Exits with error if no API key is found.
 */
function requireApiKey(): string {
  const apiKey = getApiKey(program.opts().apiKey);
  if (!apiKey) {
    console.error(
      "Error: Missing API key. Set ANTHROPIC_API_KEY environment variable or use --api-key flag."
    );
    process.exit(1);
  }
  return apiKey;
}

program
  .command("suggest <description>")
  .description("Analyze a text description and suggest fitting icon names")
  .action(async (description: string) => {
    try {
      const apiKey = requireApiKey();
      const suggestions = await suggestIcons(description, apiKey);
      suggestions.forEach((s) => console.log(s));
    } catch (error) {
      console.error(`Error: ${error instanceof Error ? error.message : error}`);
      process.exit(1);
    }
  });

program
  .command("generate <icon-name>")
  .description("Generate a 16x16 pixel art PNG from an icon name")
  .option("-o, --output <path>", "Output file path (defaults to <icon-name>.png)")
  .action(async (iconName: string, options: { output?: string }) => {
    try {
      const apiKey = requireApiKey();
      const outputPath = options.output || `${iconName}.png`;
      const createdPath = await generateIcon(iconName, apiKey, outputPath);
      console.log(`Created ${createdPath}`);
    } catch (error) {
      console.error(`Error: ${error instanceof Error ? error.message : error}`);
      process.exit(1);
    }
  });

// Handle unknown commands
program.on("command:*", (operands) => {
  console.error(`Error: Unknown command '${operands[0]}'.`);
  console.error("");
  console.error("Run 'yoto-icon --help' to see available commands.");
  process.exit(1);
});
