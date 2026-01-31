#!/usr/bin/env node

/**
 * Entry point for the yoto-icon CLI.
 * Parses command line arguments and delegates to appropriate handlers.
 */

import { program } from "./cli.js";

program.parse(process.argv);
