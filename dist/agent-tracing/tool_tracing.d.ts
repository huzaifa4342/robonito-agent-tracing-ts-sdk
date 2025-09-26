export declare function initializeAgentTracing(agentId?: string): (target: Object, propertyKey: string | symbol, descriptor: PropertyDescriptor) => PropertyDescriptor;
export declare function toolTracing(toolName?: string): (target: Object, propertyKey: string | symbol, descriptor: PropertyDescriptor) => PropertyDescriptor;
export declare function llmTracing(): (target: Object, propertyKey: string | symbol, descriptor: PropertyDescriptor) => PropertyDescriptor;
export declare function memoryTracing(action: "READ" | "WRITE"): (target: Object, propertyKey: string | symbol, descriptor: PropertyDescriptor) => PropertyDescriptor;
