# yoto-icon

CLI tool that generates 16x16 pixel icons for Yoto audio player content using Claude AI.

## Overview

`yoto-icon` helps you create small pixel art icons for your Yoto playlists. Given a description of your content (like "a story about a brave knight"), it can suggest fitting icon names and then generate the actual 16x16 PNG icon files.

The tool uses Claude AI to:
1. Analyze your content description and suggest relevant icon names
2. Design and generate pixel art based on the chosen icon name

## Installation

### Prerequisites

- Node.js >= 18.0.0

### Setup

```bash
# Clone the repository
git clone <repo-url>
cd yoto-icon-generator

# Install dependencies
npm install

# Build the project
npm run build

# Optional: Link for global usage
npm link
```

After linking, you can use `yoto-icon` from anywhere in your terminal.

## Configuration

The tool requires an Anthropic API key to communicate with Claude.

### Environment Variable (recommended)

```bash
export ANTHROPIC_API_KEY=your-api-key-here
```

### Command Flag

You can also pass the API key directly:

```bash
yoto-icon --api-key your-api-key-here suggest "..."
```

The `--api-key` flag takes precedence over the environment variable.

## Usage

### Suggest Icon Names

Get 3-5 icon name suggestions based on a content description:

```bash
yoto-icon suggest "<description>"
```

**Example:**

```bash
yoto-icon suggest "a story about a brave knight rescuing a dragon"
```

Output:
```
knight-shield
dragon-friend
castle-tower
sword-heart
brave-hero
```

### Generate Icon

Create a 16x16 PNG icon from an icon name:

```bash
yoto-icon generate <icon-name>
```

**Example:**

```bash
yoto-icon generate knight-shield
```

Output:
```
Created knight-shield.png
```

**Custom output path:**

```bash
yoto-icon generate knight-shield -o icons/my-knight.png
```

### Help

View all available commands and options:

```bash
yoto-icon --help
```

## How It Works

1. **Suggest command**: Sends your description to Claude, which analyzes the content and returns concise, descriptive icon names suitable for 16x16 pixel art.

2. **Generate command**: Sends the icon name to Claude, which designs a 16x16 pixel grid with hex color values. The tool then renders this grid to a PNG file using the pngjs library.

## License

MIT
