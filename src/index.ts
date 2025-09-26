import { traceStore } from "./agent-tracing/database";
import { initializeAgentTracing, llmTracing, toolTracing, memoryTracing } from "./agent-tracing/tool_tracing";

class Agent {
  @initializeAgentTracing("agent1")
  runAgentTask(input: string) {
    console.log("Running agent with", input);
    return `Processed ${input}`;
  }

  @llmTracing()
  callLLM(prompt: string) {
    return `LLM response to "${prompt}"`;
  }

  @toolTracing("Calculator")
  useTool(a: number, b: number) {
    return a + b;
  }

  @memoryTracing("WRITE")
  writeMemory(key: string, value: any) {
    return { key, value };
  }
}

const agent = new Agent();
agent.runAgentTask("Hello");
agent.callLLM("What is 2+2?");
agent.useTool(2, 2);
agent.writeMemory("x", 42);

// console.log(JSON.stringify(traceStore.getWorkflow(), null, 2))
