// Temporal client that starts a workflow and waits for result
import { Connection, Client } from "@temporalio/client";
import type * as wf from "./workflows/hotelWorkflow";

export async function startHotelWorkflow(input: { city: string }) {
  // Connect to local Temporal
  const connection = new Connection({ address: process.env.TEMPORAL_HOST ? `${process.env.TEMPORAL_HOST}:7233` : "127.0.0.1:7233" });
  const client = new Client({ connection });

  // Start workflow
  const handle = await client.workflow.start<typeof wf.hotelWorkflow>(wf.hotelWorkflow, {
    args: [input],
    taskQueue: "hotel-workflows",
    workflowId: `hotel-${input.city}-${Date.now()}`
  });

  // Wait for result
  return await handle.result();
}
