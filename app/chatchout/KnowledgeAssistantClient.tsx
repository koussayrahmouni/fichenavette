// app/chatchout/KnowledgeAssistantClient.tsx
'use client';

export default function KnowledgeAssistantClient() {
  return (
    <div className="overflow-hidden flex flex-col h-screen font-['Inter'] antialiased bg-gradient-to-br from-[#f8f4ff] to-[#f0e6ff] text-[#1a0f2e]">
      {/* TOP NAV - More premium */}
      <nav className="h-16 w-full flex items-center justify-between px-8 bg-white/80 backdrop-blur-xl border-b border-white/60 shadow-sm z-50">
        <div className="flex items-center gap-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[#5c2e96] to-[#7c4dff] text-white shadow-inner">
            <span className="material-symbols-outlined !text-white text-2xl material-symbols-filled">auto_stories</span>
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tighter text-[#1a0f2e]">InsightAI</h1>
          </div>
          <div className="h-6 w-px bg-gray-200" />
          <span className="px-3 py-1 text-xs font-semibold tracking-widest bg-[#5c2e96]/10 text-[#5c2e96] rounded-3xl">KNOWLEDGE</span>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2.5 hover:bg-white/70 rounded-2xl transition-all">
            <span className="material-symbols-outlined text-xl">notifications</span>
          </button>
          <button className="p-2.5 hover:bg-white/70 rounded-2xl transition-all">
            <span className="material-symbols-outlined text-xl">help</span>
          </button>

          <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
            <div className="text-right">
              <p className="text-sm font-semibold text-[#1a0f2e]">Alex Sterling</p>
              <p className="text-[10px] text-gray-500 font-medium">Enterprise</p>
            </div>
            <div className="h-9 w-9 rounded-2xl overflow-hidden ring-2 ring-[#5c2e96]/20">
              <img
                alt="Profile"
                className="h-full w-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmY2adtv6V1phoZcv8nxsT7-1a1W-IXWindJ2Xo6X_w_fZHySOrD0FmPX4dJM6_lCN0SwGmF15dzerZsoCRhMJdpNFfa8j4d_wD4IZwxSuu0BEwQKfshbbJLh7v_M6IYYKvAJl5FmBj59FfXotNsJFepTQ-hVVqHOUa_rAsNu6T6TR4zxGmgzm3DzhzK0s-rsmgnuglKBbnkjyfdzYKjll5LaIM06RVek862LP76RjDLhjpzocQ7ODfeTzXFqI5e3p96AtoVs0wVo"
              />
            </div>
          </div>
        </div>
      </nav>

      <div className="flex flex-1 overflow-hidden">
        {/* LEFT SIDEBAR */}
        <aside className="w-72 bg-white/80 backdrop-blur-xl border-r border-white/60 flex flex-col">
          <div className="flex-1 py-6 px-4">
            <nav className="space-y-1">
              <a href="#" className="flex items-center gap-3 px-5 py-4 text-sm font-medium text-gray-600 hover:bg-white rounded-3xl transition-all">
                <span className="material-symbols-outlined text-xl">grid_view</span>
                Dashboard
              </a>
              <a href="#" className="flex items-center gap-3 px-5 py-4 text-sm font-semibold bg-gradient-to-r from-[#5c2e96]/10 to-[#7c4dff]/10 text-[#5c2e96] rounded-3xl transition-all">
                <span className="material-symbols-outlined text-xl">auto_stories</span>
                Knowledge Assistant
              </a>
              <a href="#" className="flex items-center gap-3 px-5 py-4 text-sm font-medium text-gray-600 hover:bg-white rounded-3xl transition-all">
                <span className="material-symbols-outlined text-xl">monitoring</span>
                Activity
              </a>
              <a href="#" className="flex items-center gap-3 px-5 py-4 text-sm font-medium text-gray-600 hover:bg-white rounded-3xl transition-all">
                <span className="material-symbols-outlined text-xl">report_problem</span>
                Incidents
              </a>
            </nav>
          </div>

          <div className="p-6 border-t border-white/60">
            <a href="#" className="flex items-center gap-3 px-5 py-4 text-sm font-medium text-gray-600 hover:bg-white rounded-3xl transition-all">
              <span className="material-symbols-outlined text-xl">settings</span>
              Settings
            </a>
          </div>
        </aside>

        {/* MAIN AREA */}
        <main className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-10">
            <div className="max-w-3xl mx-auto">
              {/* Hero */}
              <div className="flex flex-col items-center text-center mb-16">
                <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#5c2e96] to-[#7c4dff] text-white shadow-2xl shadow-[#5c2e96]/30">
                  <span className="material-symbols-outlined text-7xl material-symbols-filled">auto_stories</span>
                </div>
                <h1 className="text-5xl font-semibold tracking-tighter text-[#1a0f2e]">Good morning, Alex.</h1>
                <p className="mt-3 text-xl text-gray-600 max-w-md">
                  What would you like to explore or understand today?
                </p>
              </div>

              {/* Dropzone - Upgraded */}
              <div className="group relative mx-auto max-w-xl">
                <div className="glass-panel border-2 border-dashed border-[#5c2e96]/30 hover:border-[#5c2e96]/70 rounded-3xl p-14 text-center transition-all hover:shadow-2xl hover:-translate-y-1">
                  <div className="mx-auto mb-8 h-20 w-20 rounded-2xl bg-white/80 flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                    <span className="material-symbols-outlined text-5xl text-[#5c2e96]">cloud_upload</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-[#1a0f2e]">Drop your documents here</h3>
                  <p className="mt-2 text-gray-500">PDF • DOCX • TXT • PPTX supported</p>
                  <button className="mt-10 px-10 py-4 bg-gradient-to-r from-[#5c2e96] to-[#7c4dff] text-white font-semibold rounded-2xl hover:shadow-xl transition-all active:scale-95">
                    BROWSE FILES
                  </button>
                  <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" multiple />
                </div>
              </div>

              {/* Quick actions */}
              <div className="mt-16 grid grid-cols-3 gap-6 max-w-3xl mx-auto">
                <button className="suggestion-card group flex flex-col items-center gap-4 py-8 rounded-3xl hover:scale-105 transition-all">
                  <span className="material-symbols-outlined text-4xl text-[#5c2e96]">summarize</span>
                  <span className="font-semibold">Summarize</span>
                </button>
                <button className="suggestion-card group flex flex-col items-center gap-4 py-8 rounded-3xl hover:scale-105 transition-all">
                  <span className="material-symbols-outlined text-4xl text-[#5c2e96]">insights</span>
                  <span className="font-semibold">Key Insights</span>
                </button>
                <button className="suggestion-card group flex flex-col items-center gap-4 py-8 rounded-3xl hover:scale-105 transition-all">
                  <span className="material-symbols-outlined text-4xl text-[#5c2e96]">search</span>
                  <span className="font-semibold">Find Information</span>
                </button>
              </div>
            </div>
          </div>

          {/* INPUT BAR - Much better */}
          <div className="p-8 bg-white/70 backdrop-blur-2xl border-t border-white/60">
            <div className="max-w-3xl mx-auto">
              <div className="relative flex items-center bg-white rounded-3xl shadow-lg shadow-[#5c2e96]/10 border border-[#5c2e96]/10 p-2">
                <textarea
                  rows={1}
                  className="flex-1 bg-transparent px-6 py-4 text-base resize-none outline-none placeholder:text-gray-400"
                  placeholder="Ask anything about your documents or research..."
                />
                <div className="flex items-center gap-2 pr-3">
                  <button className="p-3 hover:bg-gray-100 rounded-2xl transition-colors">
                    <span className="material-symbols-outlined">attach_file</span>
                  </button>
                  <button className="p-3 hover:bg-gray-100 rounded-2xl transition-colors">
                    <span className="material-symbols-outlined">mic</span>
                  </button>
                  <button className="ml-2 h-12 w-12 bg-gradient-to-br from-[#5c2e96] to-[#7c4dff] rounded-2xl flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all">
                    <span className="material-symbols-outlined text-2xl">send</span>
                  </button>
                </div>
              </div>
              <p className="text-center text-[10px] text-gray-400 mt-4 tracking-widest">ENTER ↵ • Fully encrypted</p>
            </div>
          </div>
        </main>

        {/* RIGHT PANEL */}
        <aside className="w-80 bg-white/80 backdrop-blur-xl border-l border-white/60 flex flex-col">
          <div className="p-6">
            <button className="w-full py-4 bg-gradient-to-r from-[#5c2e96] to-[#7c4dff] text-white font-semibold rounded-3xl flex items-center justify-center gap-3 hover:shadow-2xl transition-all">
              <span className="material-symbols-outlined">add</span>
              NEW ANALYSIS
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 space-y-10">
            {/* Recent */}
            <div>
              <h3 className="uppercase text-xs font-bold tracking-widest text-gray-400 mb-4">Recent</h3>
              <div className="space-y-3">
                <div className="flex gap-4 items-center px-4 py-3 bg-white rounded-3xl hover:bg-gray-50 cursor-pointer">
                  <span className="material-symbols-outlined text-[#5c2e96]">chat_bubble</span>
                  <div className="font-medium">Q4 Market Analysis</div>
                </div>
                <div className="flex gap-4 items-center px-4 py-3 hover:bg-gray-50 rounded-3xl cursor-pointer">
                  <span className="material-symbols-outlined text-gray-400">chat_bubble</span>
                  <div className="font-medium text-gray-600">SaaS Pricing Model</div>
                </div>
              </div>
            </div>

            {/* Documents */}
            <div>
              <h3 className="uppercase text-xs font-bold tracking-widest text-gray-400 mb-4">Documents</h3>
              <div className="space-y-3">
                <div className="flex gap-4 items-center px-4 py-3 hover:bg-gray-50 rounded-3xl cursor-pointer">
                  <span className="material-symbols-outlined text-[#5c2e96]">description</span>
                  <div className="font-medium text-gray-700">Annual_Report_2023.pdf</div>
                </div>
                <div className="flex gap-4 items-center px-4 py-3 hover:bg-gray-50 rounded-3xl cursor-pointer">
                  <span className="material-symbols-outlined text-[#5c2e96]">description</span>
                  <div className="font-medium text-gray-700">Strategy_Deck_V2.pptx</div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 text-center">
            <div className="text-xs font-mono bg-white/70 px-4 py-2 rounded-3xl inline-block text-gray-400">v2.5.1 • Enterprise</div>
          </div>
        </aside>
      </div>

      {/* Upgraded global styles */}
      <style jsx global>{`
        .glass-panel {
          background: rgba(255,255,255,0.75);
          backdrop-filter: blur(32px);
          box-shadow: 0 25px 50px -12px rgb(92 46 150 / 0.15);
        }
        .suggestion-card {
          background: rgba(255,255,255,0.7);
          border: 1px solid rgb(124 77 255 / 0.2);
          box-shadow: 0 10px 30px -10px rgb(92 46 150 / 0.1);
        }
      `}</style>
    </div>
  );
}