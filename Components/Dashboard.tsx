import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { time: '0ms', before: 300, after: 60 },
  { time: '100ms', before: 280, after: 62 },
  { time: '200ms', before: 310, after: 58 },
  { time: '300ms', before: 350, after: 60 },
  { time: '400ms', before: 300, after: 61 },
  { time: '500ms', before: 290, after: 59 },
  { time: '600ms', before: 400, after: 60 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 bg-oxford/40 border border-steel/20 p-8 rounded-xl shadow-inner">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h3 className="text-xl font-bold mb-1">Latency Reduction Benchmark</h3>
            <p className="text-cloud/40 text-sm">Response time (ms) under high-concurrency load</p>
          </div>
          <div className="flex gap-4 font-mono text-xs">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-red-400 opacity-50"></span> Legacy
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-glow"></span> Optimized
            </div>
          </div>
        </div>
        
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorAfter" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#778DA9" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#778DA9" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#415A77" vertical={false} opacity={0.1} />
              <XAxis dataKey="time" stroke="#415A77" fontSize={10} axisLine={false} tickLine={false} />
              <YAxis stroke="#415A77" fontSize={10} axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0D1B2A', border: '1px solid #415A77', fontSize: '12px' }}
                itemStyle={{ color: '#E0E1DD' }}
              />
              <Area type="monotone" dataKey="before" stroke="#ef4444" fill="transparent" strokeWidth={2} strokeDasharray="5 5" opacity={0.4} />
              <Area type="monotone" dataKey="after" stroke="#778DA9" fillOpacity={1} fill="url(#colorAfter)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="space-y-8">
        <div className="bg-oxford/40 border border-steel/20 p-6 rounded-xl">
          <div className="text-cloud/40 text-xs font-mono uppercase mb-2">Stability KPI</div>
          <div className="text-4xl font-bold font-mono text-glow">99.999%</div>
          <p className="text-cloud/60 text-sm mt-2">Uptime maintained across mission-critical deployments.</p>
        </div>
        
        <div className="bg-oxford/40 border border-steel/20 p-6 rounded-xl">
          <div className="text-cloud/40 text-xs font-mono uppercase mb-2">Scale factor</div>
          <div className="text-4xl font-bold font-mono text-glow">10M+</div>
          <p className="text-cloud/60 text-sm mt-2">Requests per second managed through Kubernetes orchestration.</p>
        </div>

        <div className="bg-steel/10 border border-steel/40 p-6 rounded-xl relative overflow-hidden group">
          <div className="relative z-10">
            <div className="text-cloud/40 text-xs font-mono uppercase mb-2">The Result</div>
            <div className="text-2xl font-bold">+22%</div>
            <p className="text-cloud/60 text-sm mt-1">User retention lift after optimization.</p>
          </div>
          <div className="absolute top-0 right-0 w-24 h-24 bg-glow/10 -rotate-45 translate-x-12 -translate-y-12"></div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;