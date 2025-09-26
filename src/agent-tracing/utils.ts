
import axios from "axios";
import { traceStore } from "./database";
import dotenv from "dotenv";

dotenv.config();

export async function sendDataToRobonito(workflowId?: string): Promise<void> {

  const data = workflowId
    ? traceStore.getWorkflow(workflowId)
    : traceStore.getWorkflow();

  const url = process.env.ROBONITO_URL || "http://localhost:3001/add-data";

  try {
    const response = await axios.post(url, data);
    console.log("Data sent successfully:", response.status);
  } catch (error: any) {
    console.error("Unable to send the data:", error.message || error);
  }
}
