import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.workast.com/mcp",
  description: "Manage tasks, projects, and documents with your team.",
  auth: connect({ connector: "mcp.workast.com/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
