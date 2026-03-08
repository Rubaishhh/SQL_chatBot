import { useState } from "react";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { TopNav } from "@/components/layout/TopNav";
import { ChatPanel } from "@/components/chat/ChatPanel";
import { ResultsTable } from "@/components/results/ResultsTable";
import { SqlPanel } from "@/components/sql/SqlPanel";
import { useChatHistory, useSendQuery } from "@/hooks/use-chat";
import { type QueryResult } from "@shared/schema";

export function Dashboard() {
  const { data: messages = [], isLoading: isHistoryLoading } = useChatHistory();
  const sendQuery = useSendQuery();
  
  // Local state for the latest results since they aren't stored in history endpoint
  const [activeSql, setActiveSql] = useState<string | null>(null);
  const [activeResults, setActiveResults] = useState<QueryResult | null>(null);

  const handleSendMessage = async (query: string) => {
    try {
      const response = await sendQuery.mutateAsync({ query });
      if (response.sql) setActiveSql(response.sql);
      if (response.results) setActiveResults(response.results);
    } catch (err) {
      console.error(err);
      // Toast is handled in the mutation hook
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background">
      <TopNav />
      
      <main className="flex-1 overflow-hidden">
        <ResizablePanelGroup direction="horizontal" className="h-full items-stretch">
          
          {/* LEFT PANEL: Chat */}
          <ResizablePanel defaultSize={25} minSize={20} maxSize={40} className="z-10">
            <ChatPanel 
              messages={messages} 
              isLoading={isHistoryLoading} 
              onSendMessage={handleSendMessage}
              isSending={sendQuery.isPending}
            />
          </ResizablePanel>
          
          <ResizableHandle className="w-1 bg-border hover:bg-primary/50 transition-colors" />
          
          {/* MIDDLE PANEL: Data Table */}
          <ResizablePanel defaultSize={50} minSize={30}>
            <ResultsTable result={activeResults} />
          </ResizablePanel>
          
          <ResizableHandle className="w-1 bg-border hover:bg-primary/50 transition-colors" />
          
          {/* RIGHT PANEL: SQL Editor */}
          <ResizablePanel defaultSize={25} minSize={15} maxSize={40}>
            <SqlPanel 
              sql={activeSql} 
              onRun={() => {
                // Optional: feature to re-run the edited SQL. 
                // Would require a new endpoint like POST /api/chat/execute
              }} 
            />
          </ResizablePanel>
          
        </ResizablePanelGroup>
      </main>
    </div>
  );
}
