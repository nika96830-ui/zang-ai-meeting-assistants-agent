import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.postman.com/minimal",
  description: "Give coding agents context about your APIs.",
  auth: connect({ connector: "mcp.postman.com/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
