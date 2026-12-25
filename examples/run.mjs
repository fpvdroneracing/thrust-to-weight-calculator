// Run after building: npm install && npm run build && node examples/run.mjs
import { report } from "../dist/index.js";

const input = {"thrustPerMotorG":1500,"motors":4,"weightG":650};
for (const locale of ["en", "ro"]) {
  const r = report(input, locale);
  console.log(`\n${r.title}\n  input: ${JSON.stringify(input)}`);
  for (const row of r.rows) console.log(`  ${row.label}: ${row.value}`);
  for (const note of r.notes) console.log(`  Note: ${note}`);
  console.log(`  ${r.disclaimer}`);
}
