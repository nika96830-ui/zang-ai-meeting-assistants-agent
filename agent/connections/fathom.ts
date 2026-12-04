import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://api.fathom.ai/mcp",
  description: "Review meeting notes, transcripts, and summaries.",
  auth: connect({ connector: "api.fathom.ai/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
