import { traceStore, StepType } from "./database";

type AnyFunction = (...args: any[]) => any;

export function initializeAgentTracing(agentId?: string) {
    return function (
        target: Object,
        propertyKey: string | symbol,
        descriptor: PropertyDescriptor
    ): PropertyDescriptor {
        const originalMethod = descriptor.value as AnyFunction;

        descriptor.value = function (...args: any[]) {
            if (!traceStore.getWorkflow()) traceStore.startWorkflow();
            const agent_id_used = traceStore.addAgent(agentId);

            const startTime = Date.now();
            try {
                const result = originalMethod.apply(this, args);
                const endTime = Date.now();

                traceStore.logStep(agent_id_used, "AGENT" as StepType, { args }, result, (endTime - startTime));
                return result;
            } catch (e: any) {
                const endTime = Date.now();
                traceStore.logStep(
                    agent_id_used,
                    "AGENT_ERROR" as StepType,
                    { args },
                    { error: e.message, stack: e.stack },
                    (endTime - startTime)
                );
                throw e;
            }
        };

        return descriptor;
    };
}

export function toolTracing(toolName?: string) {
    return function (
        target: Object,
        propertyKey: string | symbol,
        descriptor: PropertyDescriptor
    ): PropertyDescriptor {
        const originalMethod = descriptor.value as AnyFunction;

        descriptor.value = function (...args: any[]) {
            const workflow = traceStore.getWorkflow();
            if (!workflow) throw new Error("No active workflow");

            const agent_id = workflow.agents[workflow.agents.length - 1].agent_id;

            const startTime = Date.now();
            try {
                const result = originalMethod.apply(this, args);
                const endTime = Date.now();

                traceStore.logStep(
                    agent_id,
                    "TOOL" as StepType,
                    { args },
                    result,
                    (endTime - startTime),
                    toolName || String(propertyKey)
                );

                return result;
            } catch (e: any) {
                const endTime = Date.now();
                traceStore.logStep(
                    agent_id,
                    "TOOL_ERROR" as StepType,
                    { args },
                    { error: e.message, stack: e.stack },
                    (endTime - startTime),
                    toolName || String(propertyKey)
                );
                throw e;
            }
        };

        return descriptor;
    };
}

export function llmTracing() {
    return function (
        target: Object,
        propertyKey: string | symbol,
        descriptor: PropertyDescriptor
    ): PropertyDescriptor {
        const originalMethod = descriptor.value as AnyFunction;

        descriptor.value = function (...args: any[]) {
            const workflow = traceStore.getWorkflow();
            if (!workflow) throw new Error("No active workflow");

            const agent_id = workflow.agents[workflow.agents.length - 1].agent_id;

            const startTime = Date.now();
            try {
                const result = originalMethod.apply(this, args);
                const endTime = Date.now();

                traceStore.logStep(agent_id, "LLM" as StepType, { args }, result, (endTime - startTime));
                return result;
            } catch (e: any) {
                const endTime = Date.now();
                traceStore.logStep(
                    agent_id,
                    "LLM_ERROR" as StepType,
                    { args },
                    { error: e.message, stack: e.stack },
                    (endTime - startTime)
                );
                throw e;
            }
        };

        return descriptor;
    };
}

export function memoryTracing(action: "READ" | "WRITE") {
    return function (
        target: Object,
        propertyKey: string | symbol,
        descriptor: PropertyDescriptor
    ): PropertyDescriptor {
        const originalMethod = descriptor.value as AnyFunction;

        descriptor.value = function (...args: any[]) {
            const workflow = traceStore.getWorkflow();
            if (!workflow) throw new Error("No active workflow");

            const agent_id = workflow.agents[workflow.agents.length - 1].agent_id;

            const startTime = Date.now();
            try {
                const result = originalMethod.apply(this, args);
                const endTime = Date.now();

                traceStore.logStep(agent_id, `MEMORY_${action}` as StepType, { args }, result, (endTime - startTime));
                return result;
            } catch (e: any) {
                const endTime = Date.now();
                traceStore.logStep(
                    agent_id,
                    `MEMORY_${action}_ERROR` as StepType,
                    { args },
                    { error: e.message, stack: e.stack },
                    (endTime - startTime)
                );
                throw e;
            }
        };

        return descriptor;
    };
}
