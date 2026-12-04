import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://agent.kikocreators.com/mcp",
  description: "Find niche Instagram, YouTube, and TikTok creators for a product, with contacts and first emails.",
  auth: connect({ connector: "agent.kikocreators.com/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
