import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://plagio.dev/mcp",
  description: "Capture components, pages, brand tokens, and animations from live sites as specs.",
  auth: connect({ connector: "plagio.dev/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
