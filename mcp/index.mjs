#!/usr/bin/env node
/**
 * TRTcompare.co MCP stdio-to-Streamable-HTTP bridge (zero external dependencies).
 * Forwards newline-delimited JSON-RPC 2.0 MCP requests over stdin/stdout to https://trtcompare.co/api/mcp.
 * Run directly: npx -y github:founden-bot/trt-clinic-prices
 */
import readline from "node:readline";

const ENDPOINT = process.env.TRTCOMPARE_MCP_URL || "https://trtcompare.co/api/mcp";
process.stdout.on("error", (err) => {
  if (err && err.code === "EPIPE") process.exit(0);
});

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
let sessionId = null;
let queue = Promise.resolve();

async function handleLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return;
  }
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
    "User-Agent": "trtcompare-mcp-stdio/3.1.0",
  };
  if (sessionId) headers["mcp-session-id"] = sessionId;

  const isNotification = parsed.id === undefined || parsed.id === null;
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers,
      body: JSON.stringify(parsed),
    });
    const sid = res.headers.get("mcp-session-id");
    if (sid) sessionId = sid;
    if (isNotification || res.status === 202 || res.status === 204) return;
    const ctype = res.headers.get("content-type") || "";
    const text = await res.text();
    if (ctype.includes("text/event-stream")) {
      for (const chunk of text.split("\n")) {
        if (chunk.startsWith("data:")) {
          const data = chunk.slice(5).trim();
          if (data) process.stdout.write(data + "\n");
        }
      }
    } else if (text.trim()) {
      process.stdout.write(text.trim() + "\n");
    }
  } catch (err) {
    if (!isNotification) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: "2.0",
          id: parsed.id,
          error: { code: -32603, message: `TRTcompare MCP bridge error: ${err instanceof Error ? err.message : String(err)}` },
        }) + "\n",
      );
    }
  }
}

rl.on("line", (line) => {
  queue = queue.then(() => handleLine(line));
});
