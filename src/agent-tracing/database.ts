
export type StepType = "LLM" | "TOOL" | "AGENT" | "MEMORY" | "ERROR" | "AGENT_ERROR" | "TOOL_ERROR" | "MEMORY_READ_ERROR" | "MEMORY_WRITE_ERROR" | "MEMORY_READ" | "MEMORY_WRITE" | "LLM_ERROR";

export interface Step {
  step_id: string;
  type: StepType;
  input: any;
  output: any;
  timestamp: number;
  latency?: number;
  tool_name?: string;
}

export interface Agent {
  agent_id: string;
  steps: Step[];
}

export interface Workflow {
  workflow_id: string;
  agents: Agent[];
}

export class TraceStore {
  private data: Record<string, Workflow> = {};
  private current_workflow: string | null = null;

  constructor() {}

  startWorkflow(workflow_id?: string): string {
    const id = workflow_id || crypto.randomUUID();
    this.data[id] = { workflow_id: id, agents: [] };
    this.current_workflow = id;
    return id;
  }

  addAgent(agent_id?: string): string {
    if (!this.current_workflow) {
      throw new Error("No active workflow. Call startWorkflow() first.");
    }

    const workflow = this.data[this.current_workflow];
    const id = agent_id || `agent-${workflow.agents.length + 1}`;
    workflow.agents.push({ agent_id: id, steps: [] });
    return id;
  }

  logStep(
    agent_id: string,
    step_type: StepType,
    input_data: any,
    output_data: any,
    latency = 0,
    tool_name?: string
  ): void {
    if (!this.current_workflow) {
      throw new Error("No active workflow. Call startWorkflow() first.");
    }

    const step: Step = {
      step_id: crypto.randomUUID(),
      type: step_type,
      input: input_data,
      output: output_data,
      timestamp: Date.now() / 1000,
      latency,
      ...(tool_name && { tool_name }),
    };

    const workflow = this.data[this.current_workflow];
    const agent = workflow.agents.find((a) => a.agent_id === agent_id);

    if (!agent) {
      throw new Error(`Agent ${agent_id} not found in current workflow ${this.current_workflow}`);
    }

    agent.steps.push(step);
  }

  getWorkflow(workflow_id?: string): Workflow | undefined {
    const id = workflow_id || this.current_workflow;
    if (!id) return undefined;
    return this.data[id];
  }

  resetCurrentWorkflow(workflow_id: string): void {
    delete this.data[workflow_id];
    if (this.current_workflow === workflow_id) {
      this.current_workflow = null;
    }
  }

  resetStore(): void {
    this.data = {};
    this.current_workflow = null;
  }
}
export const traceStore = new TraceStore();
