import { useState } from "react";
import { Code, Copy, Check, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface SqlPanelProps {
  sql: string | null;
  onRun?: () => void;
}

export function SqlPanel({ sql, onRun }: SqlPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!sql) return;
    await navigator.clipboard.writeText(sql);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!sql) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-[#1e1e1e] text-slate-500 h-full">
        <Code className="h-12 w-12 opacity-20 mb-4" />
        <p className="text-sm font-medium">SQL Editor</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-[#1e1e1e] text-slate-300">
      <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between shrink-0 bg-black/20">
        <div className="flex items-center gap-2 text-slate-200">
          <Code className="h-4 w-4 text-blue-400" />
          <h2 className="font-semibold text-sm">Generated SQL</h2>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleCopy}
            className="h-7 text-xs hover:bg-white/10 text-slate-300"
          >
            {copied ? <Check className="h-3.5 w-3.5 mr-1 text-green-400" /> : <Copy className="h-3.5 w-3.5 mr-1" />}
            {copied ? "Copied" : "Copy"}
          </Button>
          {onRun && (
            <Button 
              size="sm" 
              onClick={onRun}
              className="h-7 text-xs bg-blue-600 hover:bg-blue-700 text-white border-0"
            >
              <Play className="h-3.5 w-3.5 mr-1" />
              Run
            </Button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 text-sm font-mono">
        <SyntaxHighlighter
          language="sql"
          style={vscDarkPlus}
          customStyle={{
            margin: 0,
            padding: 0,
            background: 'transparent',
            fontSize: '13px',
            lineHeight: '1.6',
          }}
          wrapLines={true}
        >
          {sql}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}
