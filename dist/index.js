"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
const tool_tracing_1 = require("./agent-tracing/tool_tracing");
class Agent {
    runAgentTask(input) {
        console.log("Running agent with", input);
        return `Processed ${input}`;
    }
    callLLM(prompt) {
        return `LLM response to "${prompt}"`;
    }
    useTool(a, b) {
        return a + b;
    }
    writeMemory(key, value) {
        return { key, value };
    }
}
__decorate([
    (0, tool_tracing_1.initializeAgentTracing)("agent1"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], Agent.prototype, "runAgentTask", null);
__decorate([
    (0, tool_tracing_1.llmTracing)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], Agent.prototype, "callLLM", null);
__decorate([
    (0, tool_tracing_1.toolTracing)("Calculator"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], Agent.prototype, "useTool", null);
__decorate([
    (0, tool_tracing_1.memoryTracing)("WRITE"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], Agent.prototype, "writeMemory", null);
const agent = new Agent();
agent.runAgentTask("Hello");
agent.callLLM("What is 2+2?");
agent.useTool(2, 2);
agent.writeMemory("x", 42);
// console.log(JSON.stringify(traceStore.getWorkflow(), null, 2))
