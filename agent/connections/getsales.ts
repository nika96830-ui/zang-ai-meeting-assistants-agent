import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp2.getsales.io/mcp/public",
  description: "Manage outreach contacts and companies, enrichment, workflows, inbox, tasks, and signals.",
  auth: connect({ connector: "mcp2.getsales.io/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
