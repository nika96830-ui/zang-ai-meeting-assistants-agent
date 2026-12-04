import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.nuclearnewsnetwork.com/mcp",
  description: "Search nuclear energy news, operators, regulators, and reactor data.",
  auth: connect({ connector: "mcp.nuclearnewsnetwork.com/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
