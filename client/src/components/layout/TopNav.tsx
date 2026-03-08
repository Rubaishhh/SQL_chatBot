import { Database, Settings, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function TopNav() {
  return (
    <header className="h-16 border-b bg-card px-4 flex items-center justify-between shrink-0 z-10 shadow-sm relative">
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 bg-primary rounded-xl flex items-center justify-center shadow-md shadow-primary/20">
          <Database className="h-4 w-4 text-primary-foreground" />
        </div>
        <div>
          <h1 className="font-bold text-foreground text-lg leading-none tracking-tight">
            DataChat
          </h1>
          <p className="text-xs text-muted-foreground font-medium">SQL Assistant</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-muted/50 rounded-full border">
          <div className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
          <span className="text-sm font-medium text-muted-foreground">production_db_v2</span>
        </div>

        <div className="h-6 w-px bg-border hidden md:block"></div>

        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground transition-colors">
          <Settings className="h-5 w-5" />
        </Button>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full overflow-hidden border border-border/50 shadow-sm">
              <div className="h-full w-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white">
                <User className="h-4 w-4" />
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 rounded-xl">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Billing</DropdownMenuItem>
            <DropdownMenuItem>Team Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive">Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
