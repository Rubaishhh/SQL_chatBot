import type { Express } from "express";
import type { Server } from "http";
import { api } from "@shared/routes";
import { z } from "zod";
import { randomUUID } from "crypto";
import type { ChatMessage } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  const history: ChatMessage[] = [];

  app.post(api.chat.send.path, async (req, res) => {
    try {
      const input = api.chat.send.input.parse(req.body);
      
      const userMsg: ChatMessage = {
        id: randomUUID(),
        role: "user",
        content: input.query,
        createdAt: new Date().toISOString()
      };
      history.push(userMsg);

      const aiMsg: ChatMessage = {
        id: randomUUID(),
        role: "ai",
        content: "I generated a SQL query to find the requested data.",
        createdAt: new Date().toISOString()
      };
      history.push(aiMsg);

      res.status(200).json({
        message: aiMsg,
        sql: "-- Example SQL generated for the query\nSELECT id, name, value, category\nFROM mock_table\nWHERE year = 2023\nORDER BY value DESC\nLIMIT 5;",
        results: {
          columns: ["id", "name", "value", "category"],
          rows: [
            { id: 1, name: "Item A", value: 1000, category: "Tech" },
            { id: 2, name: "Item B", value: 850, category: "Health" },
            { id: 3, name: "Item C", value: 720, category: "Tech" },
            { id: 4, name: "Item D", value: 640, category: "Finance" },
            { id: 5, name: "Item E", value: 500, category: "Health" },
          ],
          rowCount: 5,
          executionTimeMs: 42
        }
      });
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.get(api.chat.history.path, async (req, res) => {
    res.json(history);
  });

  return httpServer;
}
