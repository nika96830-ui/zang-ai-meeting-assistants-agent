import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://squadcard.app/api/mcp",
  description: "Organize football groups: schedule games, track attendance, pick teams, and record results.",
  auth: connect({ connector: "squadcard.app/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
