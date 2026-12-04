import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://www.foundrole.com/mcp",
  description: "Search job openings, analyze roles, and track applications.",
  auth: connect({ connector: "www.foundrole.com/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
