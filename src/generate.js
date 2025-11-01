import fs from "fs";
import path from "path";
import crypto from "crypto";

const BASE_DIR = "flows";
// const steps = [
//   "charge_payment",
//   "reserve_inventory",
//   "send_confirmation_email",
//   "ship_order"
// ];
let steps = [
  "Do something",
  "Then something else",
  "After that another",
  "And the final action"
];


// Create random ID for this flow
const randomId = crypto.randomBytes(3).toString("hex");
const folder = path.join(BASE_DIR, `flow-${randomId}`);
fs.mkdirSync(folder, { recursive: true });

// --- Generate activities.js ---
function generateActivity(name) {
  const input = ['Draft investor presentation', 'Investor contact list'];
  const output = ['Scheduled investor calls'];
  const prompt = `
// You're in the function called ${name}.
// Imitate some processing of input data: ${JSON.stringify(input)}.
// If the input is not provided with exact JSON data, imitate it.
// The output should be JSON containing ${JSON.stringify(output)}
`;

  return `
export async function ${name}(input = null) {
  ${prompt}
  return \`{
  "${name}_id": "${name.slice(0, 2)}_12345",
  "status": "succeeded",
  "info": "${name} completed successfully"
}\`;
}
`;
}

function generateActivitiesFile(steps) {
  const header = `// Auto-generated activities for Temporal-like workflow
// Generated: ${new Date().toISOString()}

`;
  return `${header}${steps.map(generateActivity).join("\n")}`;
}

// --- Generate workflow.js ---
function generateWorkflowFile(steps) {
  const header = `// Auto-generated workflow orchestration
// Generated: ${new Date().toISOString()}
import { proxyActivities, sleep } from '@temporalio/workflow';
`;
  const imports = `const { ${steps.join(", ")} } = proxyActivities({
    startToCloseTimeout: '1 minute',
  });\n`;
  
  let result = '';
  for (let [index, step] of steps.entries()) {
    if (index === steps.length - 1) {
      result += `  return await ${step}(input);\n`;
    } else {
      result += `  input = await ${step}(input);\n`;
    }
  }

  return `${header}${imports}
export async function flow(input = null) {
${result}}
`;
}

let newSteps = [];
  steps.forEach(step => {
    console.log(toSnakeCase(step));
    newSteps.push(toSnakeCase(step));
  });
// console.log(newSteps);
steps = newSteps;
// --- Write generated files ---
fs.writeFileSync(path.join(folder, "activities.js"), generateActivitiesFile(steps));
fs.writeFileSync(path.join(folder, "workflow.js"), generateWorkflowFile(steps));

// --- Copy client.js + worker.js into the SAME folder ---
const filesToCopy = ["src/default/client.js", "src/default/worker.js"];

for (const relativePath of filesToCopy) {
  const src = path.join(process.cwd(), relativePath);
  const fileName = path.basename(relativePath); // extract just "client.js" or "worker.js"
  const dest = path.join(folder, fileName);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`📄 Copied ${fileName} → ${folder}`);
  } else {
    console.warn(`⚠️  File not found: ${src} — skipped.`);
  }
}

console.log(`✅ Workflow generated in: ${folder}`);

function toSnakeCase(str) {
  return str
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '_')
    // .replace(/[^w_]/g, '')
    ;
}


