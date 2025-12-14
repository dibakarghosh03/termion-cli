import { config } from "../../config/google.config";
import { google } from "@ai-sdk/google";
import { LanguageModelV2 } from "@ai-sdk/provider";
import {
  convertToModelMessages,
  generateObject,
  ModelMessage,
  streamText,
} from "ai";
import chalk from "chalk";

export class AIService {
  model: LanguageModelV2;
  constructor() {
    if (!config.googleApiKey) {
      throw new Error("Google API Key is missing");
    }

    this.model = google(config.model);
  }

  /**
   * Send a message and get streaming response
   * @param messages - Array of message objects {role, content}
   * @param onChunk - Callback for each text chunk
   * @param tools - Optional tools object
   * @param onToolCall - Callback for tool calls
   * @returns Full response with content, tool calls, and usage
   */
  async sendMessage(
    messages: Array<any>,
    onChunk?: (chunk: string) => void,
    tools?: any,
    onToolCall?: (toolCall: any) => void,
  ) {
    try {
      const streamConfig = {
        model: this.model,
        messages: messages,
        tools: undefined,
        steps: 0,
      };

      if (tools && Object.keys(tools).length > 0) {
        streamConfig.tools = tools;
        streamConfig.steps = 5;

        console.log(
          chalk.gray(`[DEBUG] Tools enabled: ${Object.keys(tools).join(", ")}`),
        );
      }

      const result = streamText(streamConfig);

      let fullResponse = "";

      for await (const chunk of result.textStream) {
        fullResponse += chunk;
        if (onChunk) {
          onChunk(chunk);
        }
      }

      const fullResult = result;

      const toolCalls = [];
      const toolResults = [];

      if (fullResult.steps && Array.isArray(fullResult.steps)) {
        for (const step of fullResult.steps) {
          if (step.toolCalls && step.toolCalls.length > 0) {
            for (const toolCall of step.toolCalls) {
              toolCalls.push(toolCall);

              if (onToolCall) {
                onToolCall(toolCall);
              }
            }
          }

          if (step.toolResults && step.toolResults.length > 0) {
            toolResults.push(...step.toolResults);
          }
        }
      }

      return {
        content: fullResponse,
        finishedResponse: fullResult.finishReason,
        usage: fullResult.usage,
        toolCalls,
        toolResults,
        steps: fullResult.steps,
      };
    } catch (error: any) {
      console.error(chalk.red("AI Service Error: "), error.message);
      throw error;
    }
  }

  /**
   * Get a non-streaming response
   * @param messages - Array of message objects
   * @param tools - Optional tools
   * @returns Response text
   */
  async getMessage(messages: Array<any>, tools?: any) {
    let fullResponse = "";
    const result = await this.sendMessage(
      messages,
      (chunk) => {
        fullResponse += chunk;
      },
      tools,
    );
    return result.content;
  }

  /**
   * Generate structured output using a Zod schema
   * @param {Object} schema - Zod schema
   * @param {string} prompt - Prompt for generation
   * @returns {Promise<Object>} Parsed object matching the schema
   */
  async generateStructure(schema: any, prompt: string) {
    try {
      const result = await generateObject({
        model: this.model,
        schema: schema,
        prompt: prompt,
      });
      return result.object;
    } catch (error: any) {
      console.error(
        chalk.red("AI Structured Generation Error:"),
        error.message,
      );
      throw error;
    }
  }
}
