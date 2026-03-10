
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { Key, ShieldCheck, Plus, Trash2, Eye, EyeOff } from "lucide-react"

export default function ApiCredentialsPage() {
  const [showSecret, setShowSecret] = useState(false)

  const savedCredentials = [
    { id: 1, name: "Binance Testnet", key: "bk_********************a2b1", exchange: "Binance" },
    { id: 2, name: "Bybit Dev Account", key: "by_********************f9e4", exchange: "Bybit" },
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-headline font-bold">API Credentials</h2>
          <p className="text-muted-foreground">Manage your secure connections to trading exchanges.</p>
        </div>
        <ShieldCheck className="h-10 w-10 text-primary opacity-20" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm h-full">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Plus className="h-5 w-5" /> Add New Credentials
            </CardTitle>
            <CardDescription>Connect a new exchange API key.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="exchange">Select Exchange</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Choose an exchange" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="binance">Binance (Testnet)</SelectItem>
                  <SelectItem value="bybit">Bybit (Testnet)</SelectItem>
                  <SelectItem value="kraken">Kraken</SelectItem>
                  <SelectItem value="coinbase">Coinbase Pro</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="api_key">API Key</Label>
              <Input id="api_key" placeholder="Enter your public API key" className="font-code" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="api_secret">API Secret</Label>
              <div className="relative">
                <Input 
                  id="api_secret" 
                  type={showSecret ? "text" : "password"} 
                  placeholder="Enter your secret API key" 
                  className="font-code pr-10" 
                />
                <button 
                  onClick={() => setShowSecret(!showSecret)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary"
                >
                  {showSecret ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <Button className="w-full mt-4">Save Connection</Button>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <h3 className="text-lg font-headline font-semibold">Active Connections</h3>
          {savedCredentials.map((cred) => (
            <Card key={cred.id} className="border-none shadow-sm group">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-primary">
                    <Key size={20} />
                  </div>
                  <div>
                    <p className="font-bold">{cred.name}</p>
                    <p className="text-xs font-code text-muted-foreground">{cred.key}</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive">
                  <Trash2 size={18} />
                </Button>
              </CardContent>
            </Card>
          ))}
          {savedCredentials.length === 0 && (
            <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-xl bg-card/50 text-muted-foreground">
              <Key size={32} className="mb-2 opacity-20" />
              <p>No connections saved yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
