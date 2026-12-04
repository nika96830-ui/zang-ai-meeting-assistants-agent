import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://www.firefolio.com/mcp",
  description: "Calculate financial independence targets and simulate retirement outcomes.",
  auth: connect({ connector: "www.firefolio.com/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
