import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.datadoghq.com/v1/mcp",
  description: "Datadog: query metrics, monitors, logs, and incidents.",
  auth: connect({ connector: "mcp.datadoghq.com/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
