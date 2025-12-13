import { config } from "../../config/google.config";
import { google } from "@ai-sdk/google";
import { LanguageModelV2 } from "@ai-sdk/provider";
import { convertToModelMessages, ModelMessage, streamText } from "ai";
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
    onToolCall?: () => void,
  ) {
    try {
      const streamConfig = {
        model: this.model,
        messages: messages,
      };

      const result = streamText(streamConfig);

      let fullResponse = "";

      for await (const chunk of result.textStream) {
        fullResponse += chunk;
        if (onChunk) {
          onChunk(chunk);
        }
      }

      const fullResult = result;

      return {
        content: fullResponse,
        finishedResponse: fullResult.finishReason,
        usage: fullResult.usage,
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
}
