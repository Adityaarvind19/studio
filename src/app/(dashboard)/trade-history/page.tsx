
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download, Filter, Search, MoreHorizontal } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function TradeHistoryPage() {
  const trades = [
    { id: "T-1028", symbol: "BTC/USDT", type: "Buy", qty: "0.045", price: "$64,230.10", strategy: "Trend Follower Pro", date: "Mar 10, 2026 09:15 AM" },
    { id: "T-1027", symbol: "ETH/USDT", type: "Sell", qty: "1.200", price: "$3,450.50", strategy: "Scalper Bot v2", date: "Mar 10, 2026 08:30 AM" },
    { id: "T-1026", symbol: "SOL/USDT", type: "Buy", qty: "15.000", price: "$145.20", strategy: "Altcoin Aggressive", date: "Mar 09, 2026 11:45 PM" },
    { id: "T-1025", symbol: "BTC/USDT", type: "Sell", qty: "0.020", price: "$63,980.00", strategy: "Trend Follower Pro", date: "Mar 09, 2026 04:20 PM" },
    { id: "T-1024", symbol: "LINK/USDT", type: "Buy", qty: "50.000", price: "$18.45", strategy: "Scalper Bot v2", date: "Mar 08, 2026 02:10 PM" },
    { id: "T-1023", symbol: "ETH/USDT", type: "Buy", qty: "0.500", price: "$3,320.10", strategy: "Altcoin Aggressive", date: "Mar 08, 2026 10:05 AM" },
    { id: "T-1022", symbol: "DOT/USDT", type: "Sell", qty: "100.00", price: "$7.45", strategy: "Scalper Bot v2", date: "Mar 07, 2026 08:50 PM" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold">Trade History</h2>
          <p className="text-muted-foreground">Comprehensive record of all executed transactions.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
          <Button>
            <Filter className="mr-2 h-4 w-4" /> Filter History
          </Button>
        </div>
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <CardHeader className="bg-card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <CardTitle className="font-headline text-lg">Transaction Log</CardTitle>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search ID, Symbol..." className="pl-9 h-9" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow>
                <TableHead className="pl-6">Trade ID</TableHead>
                <TableHead>Asset</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Strategy</TableHead>
                <TableHead>Execution Date</TableHead>
                <TableHead className="text-right pr-6">Options</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {trades.map((trade) => (
                <TableRow key={trade.id} className="hover:bg-muted/20">
                  <TableCell className="font-code text-xs pl-6">{trade.id}</TableCell>
                  <TableCell className="font-bold">{trade.symbol}</TableCell>
                  <TableCell>
                    <Badge variant={trade.type === 'Buy' ? 'default' : 'secondary'}>
                      {trade.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-code">{trade.qty}</TableCell>
                  <TableCell className="font-bold">{trade.price}</TableCell>
                  <TableCell>
                    <span className="text-sm font-medium">{trade.strategy}</span>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">{trade.date}</TableCell>
                  <TableCell className="text-right pr-6">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal size={18} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
