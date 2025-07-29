"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mcp_js_1 = require("@modelcontextprotocol/sdk/server/mcp.js");
const stdio_js_1 = require("@modelcontextprotocol/sdk/server/stdio.js");
const zod_1 = require("zod");
const promises_1 = __importDefault(require("node:fs/promises"));
const server = new mcp_js_1.McpServer({
    name: "test",
    version: "1.0.0",
    capabilities: {
        resources: {},
        tools: {},
        prompts: {},
    },
});
server.resource("user", "users://all", {
    description: "Get All users in the system",
    title: "users",
    mimeType: "application/json",
}, async (uri) => {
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
});
server.resource("user-details", server.tool("create-user", "Create a new user in the database", {
    name: zod_1.z.string(),
    email: zod_1.z.string(),
    address: zod_1.z.string(),
    phone: zod_1.z.string(),
}, async (args) => {
    try {
        const id = await createUser(args);
        return {
            content: [{ type: "text", text: `User ${id} created successfully` }],
        };
    }
    catch {
        return {
            content: [{ type: "text", text: "failed to save user" }],
        };
    }
}));
async function createUser(user) {
    const users = await import("./data/user.json", {
        with: { type: "json" },
    }).then((m) => m.default);
    const id = users.length + 1;
    users.push({
        id,
        ...user,
    });
    await promises_1.default.writeFile("./src/data/user.json", JSON.stringify(users, null, 2));
    return id;
}
async function main() {
    // standard I/O terminal
    console.log();
    // HTTP streaming
    // SSE
    const transport = new stdio_js_1.StdioServerTransport();
    await server.connect(transport);
}
main();
