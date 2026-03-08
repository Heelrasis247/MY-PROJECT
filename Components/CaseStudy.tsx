import React from'react';const CaseStudy:React.FC=()=>{return(<div 
    className="bg-oxford border border-steel/30 rounded-2xl overflow-hidden shadow-2xl"><div 
    className="grid lg:grid-cols-2"><div className="p-12"><div className="text-glow font-mono text-sm mb-4 uppercase tracking-wider">// Impact Chronicles</div><h3 
    // className="text-3xl font-bold mb-6">The Recovery & Optimization Project</h3><div className="space-y-8"><div><h4 
    // className="font-mono text-sm text-cloud/40 mb-2 uppercase">The Challenge</h4><p 
    // className="text-cloud/80 leading-relaxed">A mission-critical system was experiencing recurring crashes under peak load due to unoptimized database interactions. API latency was averaging 300ms, driving high bounce rates in a high-stakes FinTech environment.</p></div><div><h4 
    // className="font-mono text-sm text-cloud/40 mb-2 uppercase">The Solution</h4><p 
    // className="text-cloud/80 leading-relaxed">Conducted a deep-dive audit using AWS monitoring tools. Optimized the database layer through strategic indexing and implemented a multi-layer caching strategy using Redis and CloudFront.</p></div><div 
    // className="flex flex-wrap gap-8 pt-4"><div><div className="text-glow text-3xl font-bold">100%</div><div 
    // className="text-xs font-mono uppercase text-cloud/40">Stability Restored</div></div><div><div 
    // className="text-glow text-3xl font-bold">80%</div><div className="text-xs font-mono uppercase text-cloud/40">Latency Drop</div></div></div></div></div><div 
    // className="bg-midnight relative min-h-[400px] flex items-center justify-center border-l border-steel/30"><div 
    // className="absolute inset-0 grid-pattern opacity-20"></div><div className="relative z-10 p-12 w-full"><div 
    // className="bg-oxford p-6 border border-steel/20 rounded-lg font-mono text-xs text-cloud/40"><div 
    // className="flex items-center gap-2 mb-4"><div className="w-2 h-2 rounded-full bg-green-500"></div><span 
    // className="text-green-500/80">AWS_CLOUDWATCH_LOGS</span></div><p className="mb-1 text-cloud/60">[SYSTEM] High database lock detected...</p><p 
    // className="mb-1 text-glow">[ACTION] Applied non-blocking indexes.</p><p 
    // className="mb-1 text-glow">[ACTION] Enabled connection pooling.</p><p className="mb-1 text-green-400">[SUCCESS] TP99 Latency: 58ms</p><p 
    // c+lassName="mb-1 text-green-400">[SUCCESS] Memory utilization stable at 42%</p><div className="mt-8 pt-4 border-t border-steel/20 text-cloud/20">... awaiting next ingestion cycle ...</div></div></div><div 
// className="absolute bottom-0 right-0 w-64 h-64 bg-steel/20 blur-3xl rounded-full"></div></div></div></div>)};export default CaseStudy;