import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.useproxy.dev/mcp",
  description: "Search Meta, Google, LinkedIn, and TikTok ad libraries and analyze ad creatives.",
  auth: connect({ connector: "mcp.useproxy.dev/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
