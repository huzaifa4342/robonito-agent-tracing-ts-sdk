"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initializeAgentTracing = initializeAgentTracing;
exports.toolTracing = toolTracing;
exports.llmTracing = llmTracing;
exports.memoryTracing = memoryTracing;
const database_1 = require("./database");
function initializeAgentTracing(agentId) {
    return function (target, propertyKey, descriptor) {
        const originalMethod = descriptor.value;
        descriptor.value = function (...args) {
            if (!database_1.traceStore.getWorkflow())
                database_1.traceStore.startWorkflow();
            const agent_id_used = database_1.traceStore.addAgent(agentId);
            const startTime = Date.now();
            try {
                const result = originalMethod.apply(this, args);
                const endTime = Date.now();
                database_1.traceStore.logStep(agent_id_used, "AGENT", { args }, result, (endTime - startTime));
                return result;
            }
            catch (e) {
                const endTime = Date.now();
                database_1.traceStore.logStep(agent_id_used, "AGENT_ERROR", { args }, { error: e.message, stack: e.stack }, (endTime - startTime));
                throw e;
            }
        };
        return descriptor;
    };
}
function toolTracing(toolName) {
    return function (target, propertyKey, descriptor) {
        const originalMethod = descriptor.value;
        descriptor.value = function (...args) {
            const workflow = database_1.traceStore.getWorkflow();
            if (!workflow)
                throw new Error("No active workflow");
            const agent_id = workflow.agents[workflow.agents.length - 1].agent_id;
            const startTime = Date.now();
            try {
                const result = originalMethod.apply(this, args);
                const endTime = Date.now();
                database_1.traceStore.logStep(agent_id, "TOOL", { args }, result, (endTime - startTime), toolName || String(propertyKey));
                return result;
            }
            catch (e) {
                const endTime = Date.now();
                database_1.traceStore.logStep(agent_id, "TOOL_ERROR", { args }, { error: e.message, stack: e.stack }, (endTime - startTime), toolName || String(propertyKey));
                throw e;
            }
        };
        return descriptor;
    };
}
function llmTracing() {
    return function (target, propertyKey, descriptor) {
        const originalMethod = descriptor.value;
        descriptor.value = function (...args) {
            const workflow = database_1.traceStore.getWorkflow();
            if (!workflow)
                throw new Error("No active workflow");
            const agent_id = workflow.agents[workflow.agents.length - 1].agent_id;
            const startTime = Date.now();
            try {
                const result = originalMethod.apply(this, args);
                const endTime = Date.now();
                database_1.traceStore.logStep(agent_id, "LLM", { args }, result, (endTime - startTime));
                return result;
            }
            catch (e) {
                const endTime = Date.now();
                database_1.traceStore.logStep(agent_id, "LLM_ERROR", { args }, { error: e.message, stack: e.stack }, (endTime - startTime));
                throw e;
            }
        };
        return descriptor;
    };
}
function memoryTracing(action) {
    return function (target, propertyKey, descriptor) {
        const originalMethod = descriptor.value;
        descriptor.value = function (...args) {
            const workflow = database_1.traceStore.getWorkflow();
            if (!workflow)
                throw new Error("No active workflow");
            const agent_id = workflow.agents[workflow.agents.length - 1].agent_id;
            const startTime = Date.now();
            try {
                const result = originalMethod.apply(this, args);
                const endTime = Date.now();
                database_1.traceStore.logStep(agent_id, `MEMORY_${action}`, { args }, result, (endTime - startTime));
                return result;
            }
            catch (e) {
                const endTime = Date.now();
                database_1.traceStore.logStep(agent_id, `MEMORY_${action}_ERROR`, { args }, { error: e.message, stack: e.stack }, (endTime - startTime));
                throw e;
            }
        };
        return descriptor;
    };
}
