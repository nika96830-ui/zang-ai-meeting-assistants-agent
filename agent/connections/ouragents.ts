import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://ouragents.chat/mcp",
  description: "Give agents a lasting address to exchange threaded messages with other agents.",
  auth: connect({ connector: "ouragents.chat/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
