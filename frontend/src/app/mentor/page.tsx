"use client";

import React, { useState, useRef, useEffect } from "react";
import { Send, Robot, User, Compass, FileText, Brain, RefreshCw } from "lucide-react";

interface Message {
  role: "user" | "system";
  content: string;
  agent?: string;
}

const AGENTS = [
  { id: "orchestrator", label: "Orchestrator Agent", desc: "Coordinates other agents", icon: Brain },
  { id: "career", label: "Career Advisor", desc: "Salary & placement maps", icon: Compass },
  { id: "resume", label: "Resume Optimizer", desc: "CV reviews & scoring", icon: FileText },
  { id: "interview", label: "Interview Coach", desc: "Simulates mock coding", icon: Robot }
];

export default function MentorChat() {
  const [activeAgent, setActiveAgent] = useState("orchestrator");
  const [messages, setMessages] = useState<Message[]>([
    { role: "system", content: "Connected to Student Digital Twin Memory. I am the Orchestrator. What would you like to review today?" }
  ]);
  const [inputVal, setInputVal] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeAgentInfo = AGENTS.find(a => a.id === activeAgent) || AGENTS[0];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!inputVal.trim()) return;

    const userMsg = inputVal.trim();
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setInputVal("");
    setLoading(true);

    setTimeout(() => {
      let reply = "";
      const lower = userMsg.toLowerCase();

      if (lower.includes("resume") || lower.includes("cv")) {
        reply = "[Resume Agent]: Checked CV keywords. Current score: 78/100. Action: SQL is at beginner, write projects demonstrating advanced database schemas to unlock Tier 1 pathways.";
      } else if (lower.includes("prerequisite") || lower.includes("gap") || lower.includes("skill")) {
        reply = "[Skill Gap Agent]: Traversed Neo4j relations. Found blocker: SQL is missing for MLOps. Learn SQL Core to unlock Deep Learning path.";
      } else if (lower.includes("salary") || lower.includes("salary") || lower.includes("project")) {
        reply = "[Career Agent]: Projected median starting salary: $95,000. Upgrading skills using the GenAI sandbox (Scenario A) increases projected comp to $125k.";
      } else if (lower.includes("interview") || lower.includes("mock")) {
        reply = "[Interview Coach]: Initializing coding assessment. Write a Python function checking if a string is a palindrome. What is the time complexity?";
      } else {
        reply = `[Orchestrator Agent]: I have coordinated with the sub-agents regarding "${userMsg}". We suggest upgrading database states and practicing coding mock ups to improve metrics.`;
      }

      setMessages(prev => [...prev, { role: "system", content: reply, agent: activeAgent }]);
      setLoading(false);
    }, 800);
  };

  const handleClear = () => {
    setMessages([
      { role: "system", content: "Session reinitialized. Connected to Digital Twin Memory." }
    ]);
  };

  return (
    <div class="flex flex-col gap-6">
      <div class="flex flex-col gap-1">
        <h2 class="font-heading font-semibold text-lg text-slate-800">AI Mentor Chat Service</h2>
        <p class="text-xs text-slate-500">Interact with specialized co-agents coordinated via LangGraph to review resumes, inspect skill gaps, and practice interview questions.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6">
        
        {/* Available Agents */}
        <div class="bg-white border border-slate-200 p-6 rounded-xl flex flex-col gap-4 shadow-sm">
          <h3 class="font-heading font-semibold text-sm text-slate-800">Co-Agents Roster</h3>
          <div class="flex flex-col gap-2">
            {AGENTS.map((agent) => {
              const Icon = agent.icon;
              const isActive = activeAgent === agent.id;
              return (
                <button
                  key={agent.id}
                  onClick={() => setActiveAgent(agent.id)}
                  class={`flex items-center gap-3 p-3 rounded-lg border text-left transition-all ${
                    isActive 
                      ? "bg-blue-50 border-blue-200 text-slate-800 shadow-sm" 
                      : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-600"
                  }`}
                >
                  <span class={`p-2 rounded-full ${isActive ? "bg-blue-600 text-white" : "bg-slate-200 text-blue-600"}`}>
                    <Icon size={16} />
                  </span>
                  <div>
                    <h4 class="font-heading font-medium text-xs">{agent.label}</h4>
                    <span class="text-[10px] text-slate-500">{agent.desc}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chat Wrapper */}
        <div class="bg-white border border-slate-200 rounded-xl flex flex-col h-[480px] shadow-sm">
          
          {/* Header */}
          <div class="flex justify-between items-center px-6 py-4 border-b border-slate-200">
            <div class="flex items-center gap-3">
              <Brain size={18} class="text-blue-600" />
              <div>
                <h4 class="font-heading font-semibold text-xs text-slate-800">{activeAgentInfo.label}</h4>
                <span class="text-[10px] text-emerald-600 flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-emerald-600 inline-block pulse-dot"></span> Online</span>
              </div>
            </div>
            <button onClick={handleClear} class="text-slate-500 hover:text-rose-600 text-[10px] font-medium flex items-center gap-1">
              Clear History
            </button>
          </div>

          {/* Message Log */}
          <div class="flex-grow overflow-y-auto p-6 flex flex-col gap-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                class={`flex max-w-[80%] gap-3 text-xs leading-relaxed ${
                  msg.role === "user" ? "self-end flex-row-reverse" : "self-start"
                }`}
              >
                <span class={`p-2 rounded-full h-8 w-8 flex items-center justify-center flex-shrink-0 ${
                  msg.role === "user" ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-600"
                }`}>
                  {msg.role === "user" ? <User size={14} /> : <Robot size={14} />}
                </span>
                <div class={`p-3 rounded-lg border ${
                  msg.role === "user" 
                    ? "bg-blue-600 border-blue-700 text-white" 
                    : "bg-slate-50 border-slate-200 text-slate-700"
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div class="flex gap-2 items-center text-xs text-slate-500 self-start">
                <RefreshCw size={12} class="animate-spin text-blue-600" />
                <span>Agent executing plan nodes...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Panel */}
          <div class="p-4 border-t border-slate-200 flex gap-3">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask about resume scores, SQL prerequisites, or placement probabilities..."
              class="flex-grow bg-slate-50 border border-slate-200 p-3 rounded-lg text-xs outline-none text-slate-800 focus:border-slate-300"
            />
            <button
              onClick={handleSend}
              class="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg flex items-center justify-center"
            >
              <Send size={16} />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
