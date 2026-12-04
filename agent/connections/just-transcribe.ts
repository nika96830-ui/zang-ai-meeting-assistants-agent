import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://justtranscribe.ai/api/mcp",
  description: "Transcribe audio and video with timestamps and speakers, translate, and export subtitles.",
  auth: connect({ connector: "justtranscribe.ai/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
