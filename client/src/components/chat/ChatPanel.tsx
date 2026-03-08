import { useState, useRef, useEffect } from "react";
import { Send, Bot, User as UserIcon, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { type ChatMessage } from "@shared/schema";
import { cn } from "@/lib/utils";

interface ChatPanelProps {
  messages: ChatMessage[];
  isLoading: boolean;
  onSendMessage: (query: string) => void;
  isSending: boolean;
}

export function ChatPanel({ messages, isLoading, onSendMessage, isSending }: ChatPanelProps) {
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isSending) return;
    onSendMessage(input);
    setInput("");
  };

  return (
    <div className="flex flex-col h-full bg-card/50 backdrop-blur-sm relative">
      <div className="px-4 py-3 border-b flex items-center gap-2 shrink-0 bg-card/80 backdrop-blur z-10">
        <Sparkles className="h-4 w-4 text-primary" />
        <h2 className="font-semibold text-sm">Query Assistant</h2>
      </div>

      <ScrollArea className="flex-1 p-4">
        {isLoading ? (
          <div className="flex flex-col gap-4 items-center justify-center h-40 text-muted-foreground">
            <Loader2 className="h-6 w-6 animate-spin" />
            <p className="text-sm">Loading history...</p>
          </div>
        ) : messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-3 mt-20 opacity-60">
            <Bot className="h-12 w-12 text-muted-foreground" />
            <div>
              <p className="font-medium text-foreground">How can I help you analyze your data?</p>
              <p className="text-sm text-muted-foreground mt-1 max-w-[200px]">
                Ask a question in plain English, and I'll generate the SQL and fetch the results.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 justify-center mt-4">
              {["Show me daily revenue this week", "Top 5 users by purchase count"].map(suggestion => (
                <button
                  key={suggestion}
                  onClick={() => setInput(suggestion)}
                  className="text-xs bg-muted hover:bg-primary/10 hover:text-primary px-3 py-1.5 rounded-full transition-colors border"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6 pb-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex gap-3 text-sm",
                  msg.role === "user" ? "flex-row-reverse" : "flex-row"
                )}
              >
                <div className={cn(
                  "flex items-center justify-center h-8 w-8 rounded-full shrink-0 shadow-sm",
                  msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground border"
                )}>
                  {msg.role === "user" ? <UserIcon className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>
                <div className={cn(
                  "px-4 py-3 rounded-2xl max-w-[85%] shadow-sm",
                  msg.role === "user" 
                    ? "bg-primary text-primary-foreground rounded-tr-sm" 
                    : "bg-card border rounded-tl-sm text-foreground"
                )}>
                  <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                </div>
              </div>
            ))}
            
            {isSending && (
              <div className="flex gap-3 text-sm flex-row">
                <div className="flex items-center justify-center h-8 w-8 rounded-full shrink-0 bg-secondary text-secondary-foreground border">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="px-4 py-3 rounded-2xl bg-card border rounded-tl-sm text-foreground flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary/40 animate-pulse"></span>
                  <span className="w-2 h-2 rounded-full bg-primary/60 animate-pulse delay-150"></span>
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse delay-300"></span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        )}
      </ScrollArea>

      <div className="p-4 bg-card/80 backdrop-blur border-t shrink-0">
        <form onSubmit={handleSubmit} className="relative flex items-center">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about your data..."
            className="pr-12 py-6 rounded-xl border-border bg-background shadow-sm focus-visible:ring-primary/20"
            disabled={isSending}
          />
          <Button 
            type="submit" 
            size="icon" 
            disabled={!input.trim() || isSending}
            className="absolute right-1.5 h-9 w-9 rounded-lg transition-transform active:scale-95"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
        <p className="text-[10px] text-center text-muted-foreground mt-2">
          AI can make mistakes. Always review the generated SQL.
        </p>
      </div>
    </div>
  );
}
