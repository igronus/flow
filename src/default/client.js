import { Connection, Client } from '@temporalio/client';
import { flow } from './workflow.js';

async function run() {
  const connection = await Connection.connect();
  const client = new Client({
    connection,
  });

  // Start the workflow execution
  const handle = await client.workflow.start(flow, {
    workflowId: 'my-business-id',
    workflowId: 'workflow-' + Date.now(),
    taskQueue: 'flow-queue',
    args: [],
  });

  console.log('WorkflowId:', handle.workflowId);
  console.log('RunId:', handle.firstExecutionRunId);

  // Wait for the result if needed
  const result = await handle.result();
  console.log('Result:', result);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
