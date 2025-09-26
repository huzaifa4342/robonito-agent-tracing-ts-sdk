# Robonito Agent Tracing SDK

Robonito Agent Tracing SDK is a **TypeScript/JavaScript library** designed to **trace and log the complete workflow of LLM-based agents**.  

It captures every step of an agent's execution, including:

- LLM responses and reasoning steps  
- Agent responses and decisions  
- Tool call inputs and outputs  
- Memory reads and writes  
- Multi-agent interactions and workflow engagement  

This SDK is ideal for **agent testing, evaluation, and debugging** in complex LLM systems.

## Features

- **Multi-Agent Workflow Tracing**: Capture interactions between multiple agents in a single workflow  
- **LLM Response Logging**: Trace prompts, parameters, and outputs from language models  
- **Tool Tracing**: Log external tool calls with input/output and tool name  
- **Memory Tracing**: Track reads and writes to the agent's memory  
- **Error Tracing**: Capture exceptions and errors during execution  
- **In-Memory Storage**: Lightweight, dependency-free, and runtime-safe storage of traces  
- **Export & Integration**: Send traces as JSON to evaluation systems or save to file  
- **Framework Agnostic**: Works seamlessly with TypeScript and JavaScript projects
- **Zero Dependencies**: Lightweight with no external dependencies

## Installation

Install via npm:

```bash
npm install robonito-agent-tracing-sdk
```

## Getting Started

### Step 1: Import the Library

```typescript
import { traceStore } from "robonito-agent-tracing-sdk/database";
import { 
  initializeAgentTracing, 
  llmTracing, 
  toolTracing, 
  memoryTracing 
} from "robonito-agent-tracing-sdk/tool_tracing";
```

### Step 2: Tracing Agents

Use the `@initializeAgentTracing` decorator to automatically trace agent methods:

```typescript
class Agent {
  @initializeAgentTracing("agent1")
  runAgentTask(input: string) {
    console.log("Running agent with", input);
    return `Processed ${input}`;
  }
}
```

**Notes:**
- `"agent1"` is optional. If omitted, an automatic ID is assigned
- All method calls, input, output, latency, and errors are logged automatically

### Step 3: Tracing LLM Calls

Use `@llmTracing()` on methods that interact with language models:

```typescript
class Agent {
  @llmTracing()
  callLLM(prompt: string) {
    return `LLM response to "${prompt}"`;
  }
}
```

**Logs:** prompts, parameters, responses, latency, and exceptions

### Step 4: Tracing Tools / External Systems

Use `@toolTracing(toolName)` for functions that call external tools or APIs:

```typescript
class Agent {
  @toolTracing("Calculator")
  useTool(a: number, b: number) {
    return a + b;
  }
}
```

**Notes:**
- Logs input arguments, output, latency, and exceptions
- `toolName` is optional; defaults to function name

### Step 5: Tracing Memory Operations

Use `@memoryTracing("READ" | "WRITE")` to trace memory reads or writes:

```typescript
class Agent {
  @memoryTracing("WRITE")
  writeMemory(key: string, value: any) {
    return { key, value };
  }

  @memoryTracing("READ")
  readMemory(key: string) {
    return { key, value: "stored_value" };
  }
}
```

**Purpose:** Tracks arguments, results, execution time, and errors to understand agent memory interactions

### Step 6: Inspecting Workflow Traces

All traces are stored in-memory via `traceStore`:

```typescript
import { traceStore } from "robonito-agent-tracing-sdk/database";

const workflow = traceStore.getWorkflow();
console.log(JSON.stringify(workflow, null, 2));
```

Each workflow contains agents and their logged steps. Steps include type, input, output, latency, timestamp, and tool names if applicable.

### Step 7: Sending Workflow Data to Robonito Server

Use the `sendDataToRobonito` function to send captured workflows to a server:

```typescript
import { sendDataToRobonito } from "robonito-agent-tracing-sdk/sendData";

await sendDataToRobonito(); 
await sendDataToRobonito("workflow-id-123");
```

**Environment Configuration:**

Set the `ROBONITO_URL` in environment variable:

```bash
ROBONITO_URL=http://localhost:3001/add-data
```

## Complete Example

```typescript
import { traceStore } from "robonito-agent-tracing-sdk/database";
import { 
  initializeAgentTracing, 
  llmTracing, 
  toolTracing, 
  memoryTracing 
} from "robonito-agent-tracing-sdk/tool_tracing";
import { sendDataToRobonito } from "robonito-agent-tracing-sdk/sendData";

class Agent {
  @initializeAgentTracing("agent1")
  runAgentTask(input: string) {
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

async function main() {
  const agent = new Agent();

  agent.runAgentTask("Hello");
  agent.callLLM("What is 2+2?");
  agent.useTool(2, 2);
  agent.writeMemory("x", 42);

  console.log("Workflow trace:", JSON.stringify(traceStore.getWorkflow(), null, 2));

  // Send workflow to Robonito server
  try {
    await sendDataToRobonito();
    console.log("Workflow sent successfully!");
  } catch (error) {
    console.error("Failed to send workflow:", error);
  }
}

main();
```

## TypeScript Configuration

For TypeScript projects, ensure experimental decorators are enabled in your `tsconfig.json`:

```json
{
  "compilerOptions": {
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true
  }
}
```

## API Reference

### Decorators

- `@initializeAgentTracing(agentId?: string)` - Initializes tracing for the execution of an agent method.
- `@llmTracing()` - Traces LLM interactions  
- `@toolTracing(toolName?: string)` - Traces external tool calls
- `@memoryTracing(operation: "READ" | "WRITE")` - Traces memory operations

### Functions

- `traceStore.getWorkflow()` - Retrieves current workflow traces
- `sendDataToRobonito(workflowId?: string)` - Sends traces to Robonito server
