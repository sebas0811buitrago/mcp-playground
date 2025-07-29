import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import fs from "node:fs/promises";

const server = new McpServer({
  name: "test",
  version: "1.0.0",
  capabilities: {
    resources: {},
    tools: {},
    prompts: {},
  },
});

server.resource(
  "user",
  "users://all",
  {
    description: "Get All users in the system",
    title: "users",
    mimeType: "application/json",
  },
  async (uri) => {
    const users = await import("./data/user.json", {
      with: { type: "json" },
    }).then((m) => m.default);

    return {
      contents: [
        {
          uri: uri.href,
          text: JSON.stringify(users),
          mimeType: "application/json",
        },
      ],
    };
  }
);

server.resource(
  "user-details",

server.tool(
  "create-user",
  "Create a new user in the database",
  {
    name: z.string(),
    email: z.string(),
    address: z.string(),
    phone: z.string(),
  },
  async (args) => {
    try {
      const id = await createUser(args);

      return {
        content: [{ type: "text", text: `User ${id} created successfully` }],
      };
    } catch {
      return {
        content: [{ type: "text", text: "failed to save user" }],
      };
    }
  }
);

interface User {
  name: string;
  email: string;
  address: string;
  phone: string;
}

async function createUser(user: User) {
  const users = await import("./data/user.json", {
    with: { type: "json" },
  }).then((m) => m.default);

  const id = users.length + 1;

  users.push({
    id,
    ...user,
  });

  await fs.writeFile("./src/data/user.json", JSON.stringify(users, null, 2));

  return id;
}

async function main() {
  // standard I/O terminal
  console.log();
  // HTTP streaming
  // SSE

  const transport = new StdioServerTransport();

  await server.connect(transport);
}

main();
