import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://app.handlepilot.com/mcp",
  description: "Research Instagram accounts and reels, plan content, and write carousels and scripts.",
  auth: connect({ connector: "app.handlepilot.com/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
