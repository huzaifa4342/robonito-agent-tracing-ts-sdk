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
export declare class TraceStore {
    private data;
    private current_workflow;
    constructor();
    startWorkflow(workflow_id?: string): string;
    addAgent(agent_id?: string): string;
    logStep(agent_id: string, step_type: StepType, input_data: any, output_data: any, latency?: number, tool_name?: string): void;
    getWorkflow(workflow_id?: string): Workflow | undefined;
    resetCurrentWorkflow(workflow_id: string): void;
    resetStore(): void;
}
export declare const traceStore: TraceStore;
