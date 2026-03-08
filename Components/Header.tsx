import React from'react';interface HeaderProps{onChatToggle:()=>void;}const 
Header:React.FC<HeaderProps>=({onChatToggle})=>{return(<header
className="fixed top-0 left-0 right-0 z-50 bg-midnight/80 backdrop-blur
-md border-b border-steel/20"><nav
className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center"><div 
className="flex items-center gap-2"><div 
className="w-8 h-8 bg-steel rounded-sm flex items-center justify-center font-mono font-bold text-xs">BA</div><span 
  className="font-mono text-sm tracking-widest uppercase hidden sm:block">Principal_Architect</span></div><div 
className="flex items-center gap-8 text-sm font-mono text-cloud/70"><a href="#stats" 
className="hover:text-glow transition-colors">.stats()</a><a href="#stack" 
className="hover:text-glow transition-colors">.arsenal()</a><a href="#projects"
 className="hover:text-glow transition-colors">.chronicles()</a><button onClick={onChatToggle}
 className="px-4 py-2 border border-steel text-glow hover:bg-steel/10 transition-all rounded-sm"
>connect();</button></div></nav></header>)};export default Header;