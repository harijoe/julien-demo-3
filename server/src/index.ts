import { McpServer } from "skybridge/server";
import { z } from "zod";

const server = new McpServer(
  {
    name: "hello-world",
    version: "0.0.1",
  },
  { capabilities: {} },
).registerWidget(
  "greet",
  {
    description: "Display a personalized Hello World greeting card",
  },
  {
    description: "Greet the user by name with a Hello World message.",
    inputSchema: {
      name: z.string().describe("The name of the person to greet."),
    },
    annotations: { readOnlyHint: true, openWorldHint: false, destructiveHint: false },
  },
  async ({ name }) => {
    return {
      structuredContent: {
        name,
        message: `Hello, ${name}!`,
      },
      content: [{ type: "text", text: `Greeted ${name} with a Hello World card.` }],
    };
  },
);

server.run();

export type AppType = typeof server;
