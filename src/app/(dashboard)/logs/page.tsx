
"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Terminal, RefreshCw, Download, Filter, Trash2, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function LogsPage() {
  const [logs, setLogs] = useState([
    { id: 1, type: "INFO", message: "Bot system initialized successfully.", time: "2026-03-10 09:00:01" },
    { id: 2, type: "SUCCESS", message: "Market data stream connected for BTC/USDT.", time: "2026-03-10 09:00:05" },
    { id: 3, type: "INFO", message: "Executing 'Trend Follower Pro' strategy evaluation...", time: "2026-03-10 09:15:30" },
    { id: 4, type: "SUCCESS", message: "Buy order executed for 0.045 BTC at $64,230.10.", time: "2026-03-10 09:15:45" },
    { id: 5, type: "ERROR", message: "API connection timeout on Bybit dev endpoint.", time: "2026-03-10 09:30:12" },
    { id: 6, type: "WARNING", message: "Slippage detected > 0.5% on ETH/USDT sell order.", time: "2026-03-10 09:45:00" },
    { id: 7, type: "INFO", message: "System maintenance check complete. All systems nominal.", time: "2026-03-10 10:00:00" },
  ])

  const getTypeColor = (type: string) => {
    switch (type) {
      case "ERROR": return "text-red-500 bg-red-500/10 border-red-500/20";
      case "SUCCESS": return "text-green-500 bg-green-500/10 border-green-500/20";
      case "WARNING": return "text-amber-500 bg-amber-500/10 border-amber-500/20";
      default: return "text-blue-500 bg-blue-500/10 border-blue-500/20";
    }
  }

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold">System Logs</h2>
          <p className="text-muted-foreground">Monitor real-time bot activities and system events.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" /> Export CSV
          </Button>
          <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10">
            <Trash2 className="mr-2 h-4 w-4" /> Clear
          </Button>
          <Button size="sm">
            <RefreshCw className="mr-2 h-4 w-4" /> Refresh
          </Button>
        </div>
      </div>

      <Card className="flex-1 flex flex-col border-none shadow-sm overflow-hidden bg-zinc-950 text-zinc-300">
        <CardHeader className="bg-zinc-900/50 border-b border-zinc-800 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Terminal className="h-4 w-4 text-primary" />
              <span>QuantLink Console</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3 w-3 text-zinc-500" />
                <input 
                  type="text" 
                  placeholder="Filter logs..." 
                  className="bg-zinc-800 border-none rounded-md py-1 pl-8 pr-3 text-xs focus:ring-1 focus:ring-primary outline-none text-zinc-200"
                />
              </div>
              <Badge variant="outline" className="text-zinc-500 border-zinc-700">7 Entries</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-1 p-0 overflow-auto font-code text-xs">
          <div className="p-4 space-y-2">
            {logs.map((log) => (
              <div key={log.id} className="flex gap-4 group hover:bg-zinc-900/40 p-1 rounded transition-colors">
                <span className="text-zinc-600 shrink-0 select-none">[{log.time}]</span>
                <span className={`font-bold px-1.5 py-0.5 rounded border ${getTypeColor(log.type)} shrink-0`}>
                  {log.type}
                </span>
                <span className="text-zinc-300 break-all">{log.message}</span>
              </div>
            ))}
            <div className="animate-pulse flex items-center gap-2 pt-2 text-primary">
              <span className="h-1.5 w-1.5 bg-primary rounded-full" />
              <span>Listening for incoming events...</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
