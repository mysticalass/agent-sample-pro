import React, { useEffect } from 'react';
import { MessageSquare } from 'lucide-react';

export const DisqusForum: React.FC = () => {
  useEffect(() => {
    // 1. Embed Disqus main script
    const embedScriptId = 'disqus-embed-script';
    if (!document.getElementById(embedScriptId)) {
      const d = document;
      const s = d.createElement('script');
      s.id = embedScriptId;
      s.src = 'https://agent-ai.disqus.com/embed.js';
      s.setAttribute('data-timestamp', (+new Date()).toString());
      (d.head || d.body).appendChild(s);
    } else if ((window as any).DISQUS) {
      (window as any).DISQUS.reset({
        reload: true,
      });
    }

    // 2. Embed Disqus count script
    const countScriptId = 'dsq-count-scr';
    if (!document.getElementById(countScriptId)) {
      const s = document.createElement('script');
      s.id = countScriptId;
      s.src = '//agent-ai.disqus.com/count.js';
      s.async = true;
      (document.head || document.body).appendChild(s);
    }
  }, []);

  return (
    <section className="bg-[#131722] border border-[#2A2E39] rounded-2xl p-6 md:p-8 my-12 shadow-2xl">
      <div className="flex items-center gap-3 mb-6 border-b border-[#2A2E39] pb-4">
        <div className="p-2.5 bg-[#2962ff]/10 border border-[#2962ff]/30 rounded-lg text-[#2962ff]">
          <MessageSquare className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">Community Discussion Forum</h2>
          <p className="text-xs text-[#B2B5BE] font-mono">Join the conversation powered by Disqus</p>
        </div>
      </div>

      {/* Disqus Thread Element */}
      <div id="disqus_thread" className="min-h-[200px]" />

      <noscript>
        Please enable JavaScript to view the{' '}
        <a href="https://disqus.com/?ref_noscript" className="text-[#2962ff] underline" target="_blank" rel="noopener noreferrer">
          comments powered by Disqus.
        </a>
      </noscript>
    </section>
  );
};
