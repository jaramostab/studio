"use client"

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Activity, Users, AlertTriangle, CheckCircle2 } from 'lucide-react';

const data = [
  { name: '08:00', total: 45, delayed: 2 },
  { name: '08:15', total: 120, delayed: 5 },
  { name: '08:30', total: 180, delayed: 12 },
  { name: '08:45', total: 150, delayed: 8 },
  { name: '09:00', total: 80, delayed: 4 },
  { name: '09:15', total: 30, delayed: 1 },
];

export function Analytics() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Active Devices', value: '12', icon: Activity, color: 'text-primary' },
          { label: 'Total Inflow', value: '582', icon: Users, color: 'text-accent' },
          { label: 'Manual Checks', value: '14', icon: AlertTriangle, color: 'text-amber-500' },
          { label: 'System Uptime', value: '99.9%', icon: CheckCircle2, color: 'text-green-500' },
        ].map((stat, i) => (
          <Card key={i} className="border-none shadow-sm bg-white/50 backdrop-blur-sm">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
                <span className="text-2xl font-black">{stat.value}</span>
              </div>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-bold flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" />
            Peak Traffic Distribution
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <Tooltip 
                  cursor={{ fill: 'rgba(51, 102, 153, 0.05)' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="total" radius={[4, 4, 0, 0]} fill="hsl(var(--primary))">
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 2 ? 'hsl(var(--accent))' : 'hsl(var(--primary))'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}