"use client"

import { AccessLog } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { format } from 'date-fns';
import { ShieldCheck, ShieldAlert, UserPlus, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

export function LiveLog({ logs }: { logs: AccessLog[] }) {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-lg font-bold">Real-time System Audit</CardTitle>
        <Badge variant="secondary" className="font-mono">
          {logs.length} EVENTS
        </Badge>
      </CardHeader>
      <CardContent className="flex-1 p-0 overflow-hidden">
        <ScrollArea className="h-[400px]">
          <div className="divide-y divide-border">
            {logs.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground italic">
                Waiting for access events...
              </div>
            ) : (
              logs.map((log) => (
                <div key={log.id} className="p-4 flex items-start gap-4 hover:bg-muted/50 transition-colors">
                  <div className={cn(
                    "p-2 rounded-lg",
                    log.status === 'GRANTED' ? "bg-green-100 text-green-700" : 
                    log.status === 'MANUAL_CHECK' ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"
                  )}>
                    {log.status === 'GRANTED' ? <ShieldCheck className="w-5 h-5" /> : 
                     log.status === 'MANUAL_CHECK' ? <ShieldAlert className="w-5 h-5" /> : <ShieldAlert className="w-5 h-5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-semibold text-sm truncate">{log.employeeName}</p>
                      <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {format(log.timestamp, 'HH:mm:ss')}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">ID: {log.employeeId}</span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs font-mono">Conf: {(log.confidenceScore * 100).toFixed(1)}%</span>
                    </div>
                  </div>
                  <Badge 
                    variant={log.status === 'GRANTED' ? 'default' : 'destructive'}
                    className={cn(
                      "text-[10px] font-bold uppercase tracking-tighter",
                      log.status === 'GRANTED' ? "bg-green-600" : log.status === 'MANUAL_CHECK' ? "bg-amber-500" : ""
                    )}
                  >
                    {log.status === 'GRANTED' ? 'Pass' : 'Review'}
                  </Badge>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}