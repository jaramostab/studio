"use client"

import { useState, useEffect, useRef } from 'react';
import { Shield, UserCheck, ShieldAlert, Scan, MapPin } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Detection, AccessLog } from '@/lib/types';
import { MOCK_EMPLOYEES } from '@/lib/db-mock';
import { triggerManualCheck } from '@/ai/flows/trigger-manual-check-flow';
import { cn } from '@/lib/utils';

export function LiveScanner({ onAccessLogged }: { onAccessLogged: (log: AccessLog) => void }) {
  const [detections, setDetections] = useState<Detection[]>([]);
  const [lastAccess, setLastAccess] = useState<AccessLog | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate detection of 1-5 faces
      const count = Math.floor(Math.random() * 4) + 1;
      const newDetections: Detection[] = Array.from({ length: count }).map((_, i) => {
        const x = Math.random() * 60 + 10;
        const y = Math.random() * 60 + 10;
        return {
          id: `face-${i}-${Date.now()}`,
          x,
          y,
          width: 20,
          height: 25,
          isProcessing: true
        };
      });
      setDetections(newDetections);

      // Process one of the detections
      if (newDetections.length > 0) {
        const targetIndex = Math.floor(Math.random() * newDetections.length);
        processDetection(newDetections[targetIndex]);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const processDetection = async (detection: Detection) => {
    const score = 0.85 + Math.random() * 0.15; // Simulate confidence score
    const employee = MOCK_EMPLOYEES[Math.floor(Math.random() * MOCK_EMPLOYEES.length)];
    const timestamp = new Date();
    const entryPoint = 'MAIN_LOBBY_01';

    if (score > 0.92) {
      const log: AccessLog = {
        id: Math.random().toString(36).substr(2, 9),
        employeeId: employee.id,
        employeeName: employee.name,
        timestamp,
        entryPointId: entryPoint,
        status: 'GRANTED',
        confidenceScore: score
      };
      setLastAccess(log);
      onAccessLogged(log);
      setTimeout(() => setLastAccess(null), 2500);
    } else {
      // Trigger AI Flow for manual check
      try {
        await triggerManualCheck({
          confidenceScore: score,
          entryPointId: entryPoint,
          timestamp: timestamp.toISOString(),
          reason: Math.random() > 0.5 ? "Poor lighting" : "Accessory detected"
        });
        
        const log: AccessLog = {
          id: Math.random().toString(36).substr(2, 9),
          employeeId: employee.id,
          employeeName: employee.name,
          timestamp,
          entryPointId: entryPoint,
          status: 'MANUAL_CHECK',
          confidenceScore: score
        };
        onAccessLogged(log);
      } catch (e) {
        console.error("AI Flow failed", e);
      }
    }
  };

  return (
    <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden shadow-2xl border-4 border-primary/20">
      {/* Background Simulation */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-60 grayscale"
        style={{ backgroundImage: `url(https://picsum.photos/seed/lobby/1200/800)` }}
        data-ai-hint="office lobby"
      />
      
      {/* Scanner Overlay */}
      <div className="face-scanner-overlay absolute inset-0 pointer-events-none" />
      <div className="scan-line pointer-events-none" />

      {/* Detections */}
      {detections.map((d) => (
        <div
          key={d.id}
          className="tracking-box"
          style={{
            left: `${d.x}%`,
            top: `${d.y}%`,
            width: `${d.width}%`,
            height: `${d.height}%`,
          }}
        >
          <div className="absolute -top-6 left-0 flex items-center gap-1">
            <Scan className="w-3 h-3 text-accent animate-pulse" />
            <span className="text-[10px] font-mono text-accent bg-black/50 px-1 rounded">
              TRACKING_ID: {d.id.split('-')[1]}
            </span>
          </div>
        </div>
      ))}

      {/* Access Feedback Overlay */}
      {lastAccess && (
        <div className="absolute inset-0 flex items-center justify-center bg-primary/20 backdrop-blur-sm animate-in fade-in zoom-in duration-300">
          <Card className="p-8 border-accent border-2 bg-background/95 shadow-2xl flex flex-col items-center gap-4 text-center">
            <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center">
              <UserCheck className="w-12 h-12 text-accent" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-primary">Access Granted</h3>
              <p className="text-lg text-muted-foreground">Welcome back, {lastAccess.employeeName}</p>
            </div>
            <div className="flex gap-2">
              <Badge variant="outline" className="font-mono">ID: {lastAccess.employeeId}</Badge>
              <Badge className="bg-accent text-accent-foreground">Score: {(lastAccess.confidenceScore * 100).toFixed(1)}%</Badge>
            </div>
          </Card>
        </div>
      )}

      {/* Status Indicators */}
      <div className="absolute bottom-4 left-4 flex flex-col gap-2">
        <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs text-white/90 font-medium">SYSTEM ONLINE</span>
        </div>
        <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
          <MapPin className="w-3 h-3 text-accent" />
          <span className="text-xs text-white/90 font-medium uppercase tracking-wider">EntryPoint: LOBBY_MAIN_01</span>
        </div>
      </div>

      <div className="absolute top-4 right-4 text-right">
        <div className="text-white/60 text-xs font-mono uppercase tracking-widest">Processing Latency</div>
        <div className="text-accent text-xl font-bold font-mono">1.2s</div>
      </div>
    </div>
  );
}