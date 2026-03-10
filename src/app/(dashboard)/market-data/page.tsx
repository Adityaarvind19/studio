
"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { LineChart, ArrowUp, ArrowDown, Search, Globe, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function MarketDataPage() {
  const markets = [
    { id: 1, symbol: "BTC/USDT", price: 64230.12, change24h: 2.5, volume: "1.2B", exchange: "Binance" },
    { id: 2, symbol: "ETH/USDT", price: 3450.88, change24h: -1.2, volume: "800M", exchange: "Binance" },
    { id: 3, symbol: "SOL/USDT", price: 145.42, change24h: 8.4, volume: "350M", exchange: "Binance" },
    { id: 4, symbol: "BNB/USDT", price: 590.15, change24h: 0.5, volume: "200M", exchange: "Bybit" },
    { id: 5, symbol: "ADA/USDT", price: 0.45, change24h: -3.1, volume: "120M", exchange: "Binance" },
    { id: 6, symbol: "XRP/USDT", price: 0.62, change24h: 1.2, volume: "150M", exchange: "Bybit" },
    { id: 7, symbol: "DOT/USDT", price: 7.25, change24h: -0.8, volume: "80M", exchange: "Kraken" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold">Market Data Viewer</h2>
          <p className="text-muted-foreground">Real-time price streams from multiple integrated exchanges.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search pair..." className="pl-9 bg-card" />
          </div>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" /> Filter
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm md:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="font-headline">Live Market Prices</CardTitle>
                <CardDescription>Updated every 5 seconds</CardDescription>
              </div>
              <Badge variant="outline" className="flex gap-1.5 items-center">
                <Globe size={14} className="text-primary" />
                Global Aggregate
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow>
                  <TableHead className="pl-6">Symbol</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>24h Change</TableHead>
                  <TableHead>Volume</TableHead>
                  <TableHead>Exchange</TableHead>
                  <TableHead className="text-right pr-6">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {markets.map((market) => (
                  <TableRow key={market.id} className="hover:bg-muted/20">
                    <TableCell className="font-bold pl-6">{market.symbol}</TableCell>
                    <TableCell className="font-code">${market.price.toLocaleString()}</TableCell>
                    <TableCell>
                      <div className={`flex items-center font-semibold ${market.change24h > 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {market.change24h > 0 ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
                        {Math.abs(market.change24h)}%
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{market.volume}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="font-normal">{market.exchange}</Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <LineChart className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-none shadow-sm bg-accent/10 border-accent/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-headline">Analysis Tip</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                BTC dominance is currently rising. Consider defensive strategies on altcoin pairs or reducing leverage on volatile assets.
              </p>
              <Button variant="link" className="p-0 mt-2 text-accent h-auto">Learn more about market cycles</Button>
            </CardContent>
          </Card>
          
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-headline">Connected Feeds</CardTitle>
              <CardDescription>Source status</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { name: "Binance WebSocket", status: "Online", ping: "45ms" },
                { name: "Bybit REST API", status: "Online", ping: "120ms" },
                { name: "Kraken WebSocket", status: "Idle", ping: "N/A" },
              ].map((feed) => (
                <div key={feed.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`h-2 w-2 rounded-full ${feed.status === 'Online' ? 'bg-green-500' : 'bg-muted'}`} />
                    <span className="text-sm font-medium">{feed.name}</span>
                  </div>
                  <span className="text-xs text-muted-foreground font-code">{feed.ping}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
