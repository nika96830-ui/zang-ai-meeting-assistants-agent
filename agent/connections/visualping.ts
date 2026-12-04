import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://visualping.io/mcp",
  description: "Monitor webpages for visual and text changes, and receive alerts.",
  auth: connect({ connector: "visualping.io/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
