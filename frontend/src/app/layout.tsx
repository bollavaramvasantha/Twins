import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Student Digital Twin Intelligence Platform",
  description: "Advanced AI-powered Virtual Representation modeling student career outcomes and skills gaps.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body class="bg-[#f9f9f8] text-[#111827]">
        <div class="grid grid-cols-[280px_1fr] h-screen overflow-hidden">
          
          {/* Sidebar */}
          <aside class="bg-[#ffffff] border-r border-slate-200 p-6 flex flex-col justify-between">
            <div>
              <div class="flex items-center gap-3 mb-10">
                <span class="text-blue-600 text-xl font-bold font-mono tracking-widest">DT</span>
                <div>
                  <h2 class="font-heading font-bold text-sm tracking-wider uppercase text-slate-800">Twin-Intelligence</h2>
                  <span class="inline-flex items-center gap-1.5 text-[10px] bg-emerald-550/10 text-emerald-600 px-2 py-0.5 rounded-full mt-1 border border-emerald-200">
                    <span class="pulse-dot bg-emerald-600"></span>Evolution Active
                  </span>
                </div>
              </div>

              <nav class="flex flex-col gap-2">
                <Link href="/" class="flex items-center gap-3.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-4 py-3 rounded-lg text-sm font-medium transition-all">
                  <span>Digital Twin Core</span>
                </Link>
                <Link href="/simulator" class="flex items-center gap-3.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-4 py-3 rounded-lg text-sm font-medium transition-all">
                  <span>Future Self Simulator</span>
                </Link>
                <Link href="/graph" class="flex items-center gap-3.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-4 py-3 rounded-lg text-sm font-medium transition-all">
                  <span>Skill Graph Explorer</span>
                </Link>
                <Link href="/mentor" class="flex items-center gap-3.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-4 py-3 rounded-lg text-sm font-medium transition-all">
                  <span>AI Mentor & Agents</span>
                </Link>
              </nav>
            </div>

            <div class="bg-slate-50 border border-slate-200 p-3 rounded-lg">
              <label class="block text-[10px] text-slate-500 uppercase mb-1">Active Profile</label>
              <select class="w-full bg-[#ffffff] text-slate-800 border border-slate-200 p-2 rounded text-xs outline-none cursor-pointer">
                <option value="arjun">Arjun Mehta (CSE)</option>
                <option value="sarah">Sarah Jenkins (Data Sci)</option>
                <option value="vikram">Vikram Sen (MCA)</option>
              </select>
            </div>
          </aside>

          {/* Main Workspace */}
          <main class="overflow-y-auto p-8 flex flex-col gap-8">
            <header class="flex justify-between items-center pb-5 border-b border-slate-200">
              <h1 class="font-heading font-semibold text-xl text-slate-800">Student Digital Twin Dashboard <span class="text-[10px] bg-slate-100 border border-slate-200 px-2 py-0.5 rounded ml-2 text-slate-500 font-mono">v1.2-Next</span></h1>
              <div class="flex gap-4">
                <div class="bg-[#ffffff] border border-slate-200 px-4 py-2 rounded-lg flex flex-col items-end text-xs shadow-sm">
                  <span class="text-[10px] text-slate-500 uppercase">Cognitive Index</span>
                  <span class="font-heading font-bold text-sm text-slate-800">84.50</span>
                </div>
                <div class="bg-[#ffffff] border border-slate-200 px-4 py-2 rounded-lg flex flex-col items-end text-xs shadow-sm">
                  <span class="text-[10px] text-slate-500 uppercase">Placement Readiness</span>
                  <span class="font-heading font-bold text-sm text-emerald-600">82%</span>
                </div>
              </div>
            </header>
            
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
