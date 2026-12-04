import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.ybug.io/mcp",
  description: "Triage website feedback and bug reports with screenshots and console logs.",
  auth: connect({ connector: "mcp.ybug.io/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
