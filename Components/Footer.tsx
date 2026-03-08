import React from'react';const Footer:React.FC=()=>{return(<footer 
className="py-12 border-t border-steel/20 bg-midnight relative z-10"><div 
className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8"><div><h2 
className="text-2xl font-bold mb-4 font-mono">Let's build a system that stays silent so your business can make some noise.</h2><div 
className="flex gap-6 text-sm text-cloud/40 font-mono"><span className="flex items-center gap-2"><span 
className="w-2 h-2 bg-green-500 rounded-full"></span>GCP Certified</span><span 
className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span>AWS Solutions Architect</span></div></div><div 
className="flex flex-col items-end gap-4"><a href="mailto:contact@architect.io"
className="px-8 py-4 bg-steel hover:bg-glow text-white font-bold rounded-sm transition-all shadow-lg hover:-translate-y-1">
    ENGINEER YOUR SCALE</a><div 
className="text-xs font-mono text-cloud/30">&copy; {new Date().getFullYear()} 
PRINCIPAL_BACKEND_ARCHITECT</div></div></div></footer>)};export default Footer;