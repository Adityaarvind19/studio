
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Plus, Settings, PlayCircle, BarChart, SlidersHorizontal, Info } from "lucide-react"

export default function StrategiesPage() {
  const strategies = [
    {
      id: 1,
      name: "Trend Follower Pro",
      description: "SMA 50/200 Crossover strategy for high liquidity pairs.",
      status: "Active",
      performance: "+12.4%",
      parameters: "SMA(50), SMA(200), RSI < 30",
    },
    {
      id: 2,
      name: "Scalper Bot v2",
      description: "Quick 1% profit takes on BTC/USDT using Bollinger Bands.",
      status: "Inactive",
      performance: "+5.1%",
      parameters: "Bands(20, 2), TakeProfit(1%)",
    },
    {
      id: 3,
      name: "Altcoin Aggressive",
      description: "Volume-based momentum strategy for top 50 altcoins.",
      status: "Active",
      performance: "-2.3%",
      parameters: "VolIncrease(20%), StopLoss(5%)",
    },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold">Trading Strategies</h2>
          <p className="text-muted-foreground">Design, test, and automate your decision-making logic.</p>
        </div>
        <Button className="shadow-lg">
          <Plus className="mr-2 h-4 w-4" /> Create Strategy
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {strategies.map((strat) => (
          <Card key={strat.id} className="border-none shadow-sm flex flex-col hover:translate-y-[-4px] transition-transform duration-300">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Badge variant={strat.status === 'Active' ? 'default' : 'outline'} className={strat.status === 'Active' ? 'bg-green-500 hover:bg-green-600' : ''}>
                  {strat.status}
                </Badge>
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-bold ${strat.performance.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                    {strat.performance}
                  </span>
                  <BarChart size={16} className="text-muted-foreground" />
                </div>
              </div>
              <CardTitle className="font-headline text-xl">{strat.name}</CardTitle>
              <CardDescription className="line-clamp-2">{strat.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="p-3 rounded-lg bg-secondary/50 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  <SlidersHorizontal size={14} /> Parameters
                </div>
                <p className="text-sm font-code break-all">{strat.parameters}</p>
              </div>
            </CardContent>
            <CardFooter className="border-t bg-muted/20 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Switch checked={strat.status === 'Active'} />
                <span className="text-xs font-medium text-muted-foreground">Toggle State</span>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                  <Info size={18} />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                  <Settings size={18} />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-primary">
                  <PlayCircle size={18} />
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
        
        <button className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-muted rounded-xl hover:border-primary hover:bg-primary/5 transition-all group min-h-[320px]">
          <div className="h-12 w-12 rounded-full bg-muted group-hover:bg-primary/10 flex items-center justify-center text-muted-foreground group-hover:text-primary transition-colors">
            <Plus size={24} />
          </div>
          <span className="mt-4 font-headline font-semibold text-muted-foreground group-hover:text-primary">Add New Strategy</span>
        </button>
      </div>
    </div>
  )
}
