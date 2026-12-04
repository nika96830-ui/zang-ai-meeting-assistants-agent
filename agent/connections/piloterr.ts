import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.piloterr.com/",
  description: "Extract web data through scraping APIs.",
  auth: connect({ connector: "mcp.piloterr.com/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
