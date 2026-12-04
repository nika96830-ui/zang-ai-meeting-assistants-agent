import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.grape.cool",
  description: "Manage, search, and work with your notes.",
  auth: connect({ connector: "mcp.grape.cool/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
