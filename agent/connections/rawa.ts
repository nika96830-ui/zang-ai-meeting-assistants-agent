import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.rawa.ai/mcp",
  description: "Plan marketing campaigns with specialised marketing data feeds.",
  auth: connect({ connector: "mcp.rawa.ai/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
