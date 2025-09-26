"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.traceStore = exports.TraceStore = void 0;
class TraceStore {
    constructor() {
        this.data = {};
        this.current_workflow = null;
    }
    startWorkflow(workflow_id) {
        const id = workflow_id || crypto.randomUUID();
        this.data[id] = { workflow_id: id, agents: [] };
        this.current_workflow = id;
        return id;
    }
    addAgent(agent_id) {
        if (!this.current_workflow) {
            throw new Error("No active workflow. Call startWorkflow() first.");
        }
        const workflow = this.data[this.current_workflow];
        const id = agent_id || `agent-${workflow.agents.length + 1}`;
        workflow.agents.push({ agent_id: id, steps: [] });
        return id;
    }
    logStep(agent_id, step_type, input_data, output_data, latency = 0, tool_name) {
        if (!this.current_workflow) {
            throw new Error("No active workflow. Call startWorkflow() first.");
        }
        const step = {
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
    getWorkflow(workflow_id) {
        const id = workflow_id || this.current_workflow;
        if (!id)
            return undefined;
        return this.data[id];
    }
    resetCurrentWorkflow(workflow_id) {
        delete this.data[workflow_id];
        if (this.current_workflow === workflow_id) {
            this.current_workflow = null;
        }
    }
    resetStore() {
        this.data = {};
        this.current_workflow = null;
    }
}
exports.TraceStore = TraceStore;
exports.traceStore = new TraceStore();
