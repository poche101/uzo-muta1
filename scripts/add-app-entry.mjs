// Adds the cPanel "Application startup file" next to the built server in .output/.
import { writeFileSync } from "node:fs";

writeFileSync(
  new URL("../.output/app.mjs", import.meta.url),
  `// Startup file for cPanel → Setup Node.js App. Passenger provides PORT.
import "./server/index.mjs";
`,
);
console.log("Wrote .output/app.mjs");
