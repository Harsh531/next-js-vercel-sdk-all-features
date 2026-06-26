import { aiEngine } from "./ai-engine";
import { GenerateResponseSchema } from "./schemas/ai-response";

export const toolExecutor = {
    streaming(messages: any[]) {
        return aiEngine.stream(messages);
    },

    async generate(prompt: string) {
        return await aiEngine.generate(prompt);
    },

    async generateObject(topic: string) {
        return aiEngine.generateStudyPlan(topic);
    },

    async streamTools(messages: any[]) {
        return aiEngine.streamTools(
            messages
        );
    },


    async analyzeImage(
        imageBytes: Uint8Array,
        prompt: string
    ) {
        return aiEngine.analyzeImage(
            imageBytes,
            prompt
        );
    },

    async streamAgent(messages: any[]) {
        return aiEngine.streamAgent(
            messages
        );
    },

    async structuredAgent(
        prompt: string
    ) {
        return aiEngine
            .structuredAgent(
                prompt
            );
    },

    async generateImage(prompt: string) {
        return aiEngine.generateImage(prompt);
      },
};