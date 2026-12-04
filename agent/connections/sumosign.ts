import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.sumosign.app",
  description: "Send contracts for e-signature and keep the signed record.",
  auth: connect({ connector: "mcp.sumosign.app/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
