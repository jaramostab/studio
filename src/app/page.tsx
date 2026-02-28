"use client"

import { useState } from 'react';
import { Shield, LayoutDashboard, History, Settings, LogOut, Bell, Search, Filter } from 'lucide-react';
import { LiveScanner } from '@/components/terminal/LiveScanner';
import { LiveLog } from '@/components/dashboard/LiveLog';
import { Analytics } from '@/components/dashboard/Analytics';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AccessLog } from '@/lib/types';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';

export default function SecurityDashboard() {
  const [logs, setLogs] = useState<AccessLog[]>([]);
  const { toast } = useToast();

  const handleAccessLogged = (log: AccessLog) => {
    setLogs(prev => [log, ...prev].slice(0, 50));
    
    if (log.status === 'MANUAL_CHECK') {
      toast({
        variant: "destructive",
        title: "Manual Check Required",
        description: `Unverified access attempt at Entry Point ${log.entryPointId}. Security intervention needed for ID ${log.employeeId}.`,
      });
    }
  };

  return (
    <div className="min-h-screen flex bg-background">
      <Toaster />
      
      {/* Sidebar */}
      <aside className="w-64 border-r bg-primary text-white hidden lg:flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
            <Shield className="text-primary font-bold" />
          </div>
          <div>
            <h1 className="font-black text-lg leading-none">AccessID</h1>
            <span className="text-[10px] opacity-60 tracking-widest font-bold">VISION OS v2.4</span>
          </div>
        </div>

        <nav className="flex-1 px-4 py-8 space-y-2">
          {[
            { icon: LayoutDashboard, label: 'Control Center', active: true },
            { icon: History, label: 'Audit Logs' },
            { icon: Bell, label: 'Incidents' },
            { icon: Settings, label: 'Configuration' },
          ].map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium text-sm ${
                item.active ? 'bg-white/10 text-accent' : 'hover:bg-white/5 opacity-70 hover:opacity-100'
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto">
          <div className="p-4 bg-white/5 rounded-xl mb-4">
            <div className="text-[10px] opacity-40 uppercase font-black mb-2">Connected API</div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-xs font-mono">HR_SYNC_SERVICE: 200</span>
            </div>
          </div>
          <Button variant="ghost" className="w-full text-white/60 hover:text-white hover:bg-white/10 justify-start gap-3">
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b bg-white flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                className="pl-10 bg-muted/50 border-none h-9 text-xs" 
                placeholder="Query database for employee ID or biometric hash..." 
              />
            </div>
            <Button variant="outline" size="sm" className="h-9 gap-2">
              <Filter className="w-3.5 h-3.5" />
              Filters
            </Button>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right hidden sm:block">
              <div className="text-xs font-bold text-primary uppercase">Security Desk 04</div>
              <div className="text-[10px] text-muted-foreground">Officer: Johnathan Smith</div>
            </div>
            <div className="w-10 h-10 rounded-full bg-muted border-2 border-primary/10 overflow-hidden">
              <img src="https://picsum.photos/seed/admin/100/100" alt="Admin" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="flex-1 overflow-auto p-8 bg-background/50">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 max-w-[1600px] mx-auto">
            {/* Live Terminal & Feed */}
            <div className="xl:col-span-2 space-y-8">
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-black text-primary flex items-center gap-2">
                    <div className="w-2 h-6 bg-accent rounded-full" />
                    LIVE TERMINAL FEED
                  </h2>
                  <div className="flex gap-2">
                    <Badge className="bg-primary/10 text-primary border-none">4/5 FACES TRACKED</Badge>
                  </div>
                </div>
                <LiveScanner onAccessLogged={handleAccessLogged} />
              </section>

              <section>
                <h2 className="text-xl font-black text-primary mb-4 flex items-center gap-2">
                   <div className="w-2 h-6 bg-accent rounded-full" />
                   TRAFFIC ANALYTICS
                </h2>
                <Analytics />
              </section>
            </div>

            {/* Audit Logs */}
            <div className="space-y-8">
               <section className="h-full">
                <h2 className="text-xl font-black text-primary mb-4 flex items-center gap-2">
                   <div className="w-2 h-6 bg-accent rounded-full" />
                   REAL-TIME AUDIT
                </h2>
                <LiveLog logs={logs} />
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
