import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type ChatInput, type ChatResponseOutput } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

export function useChatHistory() {
  return useQuery({
    queryKey: [api.chat.history.path],
    queryFn: async () => {
      const res = await fetch(api.chat.history.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch chat history");
      const data = await res.json();
      return api.chat.history.responses[200].parse(data);
    },
  });
}

export function useSendQuery() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: ChatInput) => {
      const validated = api.chat.send.input.parse(data);
      const res = await fetch(api.chat.send.path, {
        method: api.chat.send.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.chat.send.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        if (res.status === 500) {
          const error = api.chat.send.responses[500].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to send query");
      }

      return api.chat.send.responses[200].parse(await res.json());
    },
    onSuccess: (data) => {
      // Invalidate history to fetch the new messages
      queryClient.invalidateQueries({ queryKey: [api.chat.history.path] });
      
      if (data.error) {
        toast({
          title: "Query Error",
          description: data.error,
          variant: "destructive",
        });
      }
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  });
}
