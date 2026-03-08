import { z } from "zod";
import { chatMessageSchema, chatResponseSchema } from "./schema";

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  chat: {
    send: {
      method: "POST" as const,
      path: "/api/chat" as const,
      input: z.object({ query: z.string() }),
      responses: {
        200: chatResponseSchema,
        400: errorSchemas.validation,
        500: errorSchemas.internal,
      },
    },
    history: {
      method: "GET" as const,
      path: "/api/chat/history" as const,
      responses: {
        200: z.array(chatMessageSchema),
      },
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type ChatInput = z.infer<typeof api.chat.send.input>;
export type ChatResponseOutput = z.infer<typeof api.chat.send.responses[200]>;
