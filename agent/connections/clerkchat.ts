import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.clerkchat.co/mcp",
  description: "Build, train, and run AI customer support agents for your website and messaging apps.",
  auth: connect({ connector: "mcp.clerkchat.co/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
