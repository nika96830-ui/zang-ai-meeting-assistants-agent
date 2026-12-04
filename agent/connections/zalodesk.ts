import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://app.zalodesk.com/api/mcp",
  description: "Read and send Zalo messages, look up contacts, and label and assign conversations.",
  auth: connect({ connector: "app.zalodesk.com/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
