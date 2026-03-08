import { z } from "zod";

export const chatMessageSchema = z.object({
  id: z.string(),
  role: z.enum(["user", "ai"]),
  content: z.string(),
  createdAt: z.string(),
});

export const queryResultSchema = z.object({
  columns: z.array(z.string()),
  rows: z.array(z.record(z.any())),
  rowCount: z.number(),
  executionTimeMs: z.number(),
});

export const chatResponseSchema = z.object({
  message: chatMessageSchema,
  sql: z.string().optional(),
  results: queryResultSchema.optional(),
  error: z.string().optional(),
});

export type ChatMessage = z.infer<typeof chatMessageSchema>;
export type QueryResult = z.infer<typeof queryResultSchema>;
export type ChatResponse = z.infer<typeof chatResponseSchema>;
