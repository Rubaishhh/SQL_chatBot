## Packages
@tanstack/react-table | Complex data table with sorting, filtering, and pagination
react-syntax-highlighter | SQL syntax highlighting
@types/react-syntax-highlighter | TypeScript definitions for syntax highlighter
papaparse | For robust CSV generation/download

## Notes
- Using react-resizable-panels (already in package.json as dependency of shadcn ui) for the 3-column layout
- The frontend maintains local state for the *latest* SQL and Query Results, as the history endpoint only returns messages
