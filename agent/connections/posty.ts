import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://api.posty.hu/mcp-oauth",
  description: "Write, schedule, and publish social media posts across 12 networks.",
  auth: connect({ connector: "api.posty.hu/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
