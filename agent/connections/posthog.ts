import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.posthog.com/mcp",
  description: "Analyze product usage, experiments, and insights.",
  auth: connect({ connector: "mcp.posthog.com/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
