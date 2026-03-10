
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Play, 
  Pause, 
  Zap, 
  Activity, 
  BarChart3, 
  Clock 
} from "lucide-react"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"

export default function DashboardPage() {
  const stats = [
    { label: "Active Strategies", value: "4", icon: BarChart3, color: "text-primary" },
    { label: "Total Profit/Loss", value: "+$1,240.50", icon: Zap, color: "text-green-500", trend: "up" },
    { label: "Executed Trades", value: "128", icon: Activity, color: "text-accent" },
    { label: "Bot Status", value: "Running", icon: Play, color: "text-green-500" },
  ]

  const recentTrades = [
    { id: "T-1028", symbol: "BTC/USDT", type: "Buy", qty: "0.045", price: "$64,230.10", status: "Success", time: "2 mins ago" },
    { id: "T-1027", symbol: "ETH/USDT", type: "Sell", qty: "1.2", price: "$3,450.50", status: "Success", time: "15 mins ago" },
    { id: "T-1026", symbol: "SOL/USDT", type: "Buy", qty: "15.0", price: "$145.20", status: "Failed", time: "45 mins ago" },
    { id: "T-1025", symbol: "BTC/USDT", type: "Sell", qty: "0.020", price: "$63,980.00", status: "Success", time: "1 hr ago" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold">Good morning, Aditya!</h2>
          <p className="text-muted-foreground">Your trading bots are performing optimally.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="bg-card">
            <Clock className="mr-2 h-4 w-4" /> View Logs
          </Button>
          <Button size="sm">
            <Play className="mr-2 h-4 w-4" /> Start All Bots
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-none shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <h3 className="text-2xl font-headline font-bold mt-1">{stat.value}</h3>
                  {stat.trend && (
                    <div className={`flex items-center text-xs mt-1 ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                      {stat.trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                      <span>12% from last week</span>
                    </div>
                  )}
                </div>
                <div className={`p-3 rounded-xl bg-secondary ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-none shadow-sm overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="font-headline">Recent Executed Trades</CardTitle>
              <CardDescription>Real-time updates of your bot activity.</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-primary font-medium">View All</Button>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow>
                  <TableHead className="pl-6">Symbol</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Qty</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right pr-6">Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentTrades.map((trade) => (
                  <TableRow key={trade.id} className="hover:bg-muted/20">
                    <TableCell className="font-medium pl-6">{trade.symbol}</TableCell>
                    <TableCell>
                      <Badge variant={trade.type === 'Buy' ? 'default' : 'secondary'} className="rounded-md">
                        {trade.type}
                      </Badge>
                    </TableCell>
                    <TableCell>{trade.qty}</TableCell>
                    <TableCell className="font-code">{trade.price}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <span className={`h-2 w-2 rounded-full ${trade.status === 'Success' ? 'bg-green-500' : 'bg-red-500'}`} />
                        <span className="text-sm">{trade.status}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground pr-6">{trade.time}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-primary text-primary-foreground">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Zap className="fill-current" /> Market Pulse
            </CardTitle>
            <CardDescription className="text-primary-foreground/70">Top performing pairs today</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { pair: "BTC/USDT", price: "$64,230.12", change: "+4.2%" },
              { pair: "ETH/USDT", price: "$3,450.88", change: "+2.1%" },
              { pair: "SOL/USDT", price: "$145.42", change: "+8.4%" },
              { pair: "BNB/USDT", price: "$590.15", change: "-0.5%" },
            ].map((market) => (
              <div key={market.pair} className="flex items-center justify-between p-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/5">
                <div>
                  <p className="font-bold">{market.pair}</p>
                  <p className="text-xs text-primary-foreground/60 font-code">{market.price}</p>
                </div>
                <div className={`flex items-center text-sm font-bold ${market.change.startsWith('+') ? 'text-green-300' : 'text-red-300'}`}>
                  {market.change.startsWith('+') ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                  {market.change}
                </div>
              </div>
            ))}
            <Button variant="secondary" className="w-full mt-4 bg-white text-primary hover:bg-white/90">
              Explore Market
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
