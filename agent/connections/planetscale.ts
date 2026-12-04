import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.pscale.dev/mcp/planetscale",
  description: "Query and manage Postgres and MySQL databases.",
  auth: connect({ connector: "mcp.pscale.dev/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
