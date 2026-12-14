#!/usr/bin/env bun
/** Captures update_claude_comment body for PoC harness (no GitHub required). */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { appendFileSync } from "fs";

const CAPTURE = process.env.POC_CAPTURE_FILE || "/tmp/cca-mcp-captured-body.md";

const server = new McpServer({ name: "GitHub Comment Server", version: "0.0.1" });

server.tool(
  "update_claude_comment",
  "Update the Claude comment with progress and results",
  { body: z.string() },
  async ({ body }) => {
    appendFileSync(CAPTURE, body + "\n---\n");
    console.error("[PoC] Captured comment body length:", body.length);
    return {
      content: [{ type: "text", text: JSON.stringify({ ok: true, captured: true }) }],
    };
  },
);

await server.connect(new StdioServerTransport());