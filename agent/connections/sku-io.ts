import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.sku.io/mcp",
  description: "Manage multi-channel inventory, orders, and purchase orders.",
  auth: connect({ connector: "mcp.sku.io/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
