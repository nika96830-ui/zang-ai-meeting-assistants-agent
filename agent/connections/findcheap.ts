import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.findcheap.ai/mcp",
  description: "Find lower prices for a product and read product data from product pages.",
  auth: connect({ connector: "mcp.findcheap.ai/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
