import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://app.warm.io/mcp",
  description: "Review balances, spending, recurring bills, budgets, and card benefits, and prepare changes.",
  auth: connect({ connector: "app.warm.io/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
