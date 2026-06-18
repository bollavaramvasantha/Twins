"use client";

import React, { useState } from "react";
import { CircleDot, ShieldAlert } from "lucide-react";

type SkillKey = "Python" | "Pandas" | "NumPy" | "SQL" | "Machine Learning" | "Power BI" | "Deep Learning" | "MLOps";

interface SkillNode {
  name: SkillKey;
  desc: string;
  status: "Mastered" | "In Progress" | "Beginner" | "Locked";
  prereqs: string;
}

export default function GraphExplorer() {
  const [selectedSkill, setSelectedSkill] = useState<SkillKey | null>(null);
  const [skills, setSkills] = useState<Record<SkillKey, SkillNode>>({
    "Python": { name: "Python", desc: "Primary logic syntax, foundations", status: "Mastered", prereqs: "None" },
    "Pandas": { name: "Pandas", desc: "Data structures and analytical tables", status: "Mastered", prereqs: "Python" },
    "NumPy": { name: "NumPy", desc: "Mathematical matrices and arrays", status: "Mastered", prereqs: "Python" },
    "SQL": { name: "SQL", desc: "Relational database indexing and queries", status: "Beginner", prereqs: "Python" },
    "Machine Learning": { name: "Machine Learning", desc: "Supervised classification and tree algorithms", status: "In Progress", prereqs: "Python, NumPy" },
    "Power BI": { name: "Power BI", desc: "BI analytics and dashboards", status: "Beginner", prereqs: "SQL" },
    "Deep Learning": { name: "Deep Learning", desc: "Artificial neural networks and transformers", status: "Locked", prereqs: "Machine Learning, SQL" },
    "MLOps": { name: "MLOps", desc: "Triton Deployment, Feast Store, MLflow tracking", status: "Locked", prereqs: "Deep Learning" }
  });

  const handleAcquireSkill = (skill: SkillKey) => {
    setSkills(prev => {
      const updated = { ...prev };
      updated[skill] = { ...updated[skill], status: "Mastered" };
      
      if (skill === "SQL") {
        updated["Deep Learning"] = { ...updated["Deep Learning"], status: "Beginner" };
      } else if (skill === "Deep Learning") {
        updated["MLOps"] = { ...updated["MLOps"], status: "Beginner" };
      }
      return updated;
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Mastered": return "text-emerald-600";
      case "In Progress": return "text-blue-600";
      case "Beginner": return "text-amber-600";
      default: return "text-rose-600";
    }
  };

  const activeNode = selectedSkill ? skills[selectedSkill] : null;

  return (
    <div class="flex flex-col gap-6">
      <div class="flex flex-col gap-1">
        <h2 class="font-heading font-semibold text-lg text-slate-800">Skill Graph Explorer</h2>
        <p class="text-xs text-slate-500">Prerequisite mapping visualizer parsing graph dependencies dynamically.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-[2.2fr_1fr] gap-6">
        
        {/* SVG Canvas */}
        <div class="bg-white border border-slate-200 p-6 rounded-xl flex flex-col gap-4 shadow-sm">
          <div class="flex gap-4 text-[10px] text-slate-500 bg-slate-50 border border-slate-200 p-2.5 rounded self-start">
            <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span> Mastered</span>
            <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block"></span> In Progress</span>
            <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span> Beginner</span>
            <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block"></span> Locked</span>
          </div>

          <div class="relative bg-slate-50/50 border border-slate-100 rounded-lg overflow-hidden h-96 flex items-center justify-center">
            <svg class="w-full h-full" viewBox="0 0 800 400">
              
              {/* Lines */}
              <line x1="100" y1="200" x2="250" y2="80" stroke={skills["Pandas"].status !== "Locked" ? "#cbd5e1" : "#f1f5f9"} strokeWidth="2.5" />
              <line x1="100" y1="200" x2="250" y2="200" stroke={skills["NumPy"].status !== "Locked" ? "#cbd5e1" : "#f1f5f9"} strokeWidth="2.5" />
              <line x1="100" y1="200" x2="250" y2="320" stroke={skills["SQL"].status !== "Locked" ? "#cbd5e1" : "#f1f5f9"} strokeWidth="2.5" />
              
              <line x1="250" y1="80" x2="450" y2="80" stroke={skills["Machine Learning"].status !== "Locked" ? "#cbd5e1" : "#f1f5f9"} strokeWidth="2.5" />
              
              <line x1="450" y1="80" x2="650" y2="140" stroke={skills["Deep Learning"].status !== "Locked" ? "#cbd5e1" : "#f1f5f9"} strokeWidth="2.5" />
              <line x1="250" y1="320" x2="650" y2="140" stroke={skills["Deep Learning"].status === "Mastered" || skills["Deep Learning"].status === "Beginner" ? "#cbd5e1" : "#f1f5f9"} strokeDasharray="5,5" />
              <line x1="650" y1="140" x2="700" y2="260" stroke={skills["MLOps"].status !== "Locked" ? "#cbd5e1" : "#f1f5f9"} strokeWidth="2.5" />

              {/* Node Python */}
              <g onClick={() => setSelectedSkill("Python")} class="cursor-pointer group">
                <circle cx="100" cy="200" r="30" fill="#ffffff" stroke="#059669" strokeWidth="2.5" class="group-hover:r-32 transition-all duration-300" />
                <text x="100" y="204" textAnchor="middle" fill="#111827" class="text-[10px] font-heading font-semibold">Python</text>
              </g>

              {/* Node Pandas */}
              <g onClick={() => setSelectedSkill("Pandas")} class="cursor-pointer group">
                <circle cx="250" cy="80" r="28" fill="#ffffff" stroke="#059669" strokeWidth="2" class="group-hover:r-30 transition-all duration-300" />
                <text x="250" y="84" textAnchor="middle" fill="#111827" class="text-[9px] font-heading">Pandas</text>
              </g>

              {/* Node NumPy */}
              <g onClick={() => setSelectedSkill("NumPy")} class="cursor-pointer group">
                <circle cx="250" cy="200" r="28" fill="#ffffff" stroke="#059669" strokeWidth="2" class="group-hover:r-30 transition-all duration-300" />
                <text x="250" y="204" textAnchor="middle" fill="#111827" class="text-[9px] font-heading">NumPy</text>
              </g>

              {/* Node SQL */}
              <g onClick={() => setSelectedSkill("SQL")} class="cursor-pointer group">
                <circle cx="250" cy="320" r="28" fill="#ffffff" 
                  stroke={skills["SQL"].status === "Mastered" ? "#059669" : "#d97706"} strokeWidth="2" class="group-hover:r-30 transition-all duration-300" />
                <text x="250" y="324" textAnchor="middle" fill="#111827" class="text-[9px] font-heading">SQL</text>
              </g>

              {/* Node ML */}
              <g onClick={() => setSelectedSkill("Machine Learning")} class="cursor-pointer group">
                <circle cx="450" cy="80" r="30" fill="#ffffff" 
                  stroke={skills["Machine Learning"].status === "Mastered" ? "#059669" : "#2563eb"} strokeWidth="2" class="group-hover:r-32 transition-all duration-300" />
                <text x="450" y="84" textAnchor="middle" fill="#111827" class="text-[9px] font-heading">ML Core</text>
              </g>

              {/* Node DL */}
              <g onClick={() => setSelectedSkill("Deep Learning")} class="cursor-pointer group">
                <circle cx="650" cy="140" r="30" fill="#ffffff" 
                  stroke={skills["Deep Learning"].status === "Locked" ? "#9ca3af" : skills["Deep Learning"].status === "Mastered" ? "#059669" : "#d97706"} strokeWidth="2" class="group-hover:r-32 transition-all duration-300" />
                <text x="650" y="144" textAnchor="middle" fill="#111827" class="text-[9px] font-heading">Deep Lrn</text>
              </g>

              {/* Node MLOps */}
              <g onClick={() => setSelectedSkill("MLOps")} class="cursor-pointer group">
                <circle cx="700" cy="260" r="30" fill="#ffffff" 
                  stroke={skills["MLOps"].status === "Locked" ? "#9ca3af" : skills["MLOps"].status === "Mastered" ? "#059669" : "#d97706"} strokeWidth="2" class="group-hover:r-32 transition-all duration-300" />
                <text x="700" y="264" textAnchor="middle" fill="#111827" class="text-[9px] font-heading">MLOps</text>
              </g>

            </svg>
          </div>
        </div>

        {/* Details Inspector */}
        <div class="bg-white border border-slate-200 p-6 rounded-xl flex flex-col justify-start shadow-sm">
          <h3 class="font-heading font-semibold text-sm text-slate-800 mb-4">Node Intelligence</h3>
          
          {!activeNode ? (
            <div class="flex flex-col items-center justify-center py-20 text-slate-400 gap-2">
              <CircleDot size={32} class="opacity-40" />
              <p class="text-xs text-center">Click a node inside the graph to inspect relationship parameters.</p>
            </div>
          ) : (
            <div class="flex flex-col gap-5">
              <div>
                <h4 class="font-heading font-semibold text-base text-slate-800">{activeNode.name}</h4>
                <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">{activeNode.desc}</p>
              </div>

              <div class="grid grid-cols-2 gap-4 bg-slate-50 border border-slate-200 p-3 rounded-lg text-xs">
                <div class="flex flex-col"><span class="text-slate-500 mb-0.5">Status</span><strong class={getStatusColor(activeNode.status)}>{activeNode.status}</strong></div>
                <div class="flex flex-col"><span class="text-slate-500 mb-0.5">Prerequisites</span><strong class="text-slate-700">{activeNode.prereqs}</strong></div>
              </div>

              {activeNode.status === "Locked" && (
                <div class="bg-rose-50 border border-rose-200 text-rose-800 text-xs px-3 py-2.5 rounded flex items-center gap-2">
                  <ShieldAlert size={16} class="text-rose-600 flex-shrink-0" />
                  <span>Prerequisites: <strong>{activeNode.prereqs}</strong> locked. Run course upgrades to unlock.</span>
                </div>
              )}

              {activeNode.status !== "Locked" && activeNode.status !== "Mastered" && (
                <button
                  onClick={() => handleAcquireSkill(activeNode.name)}
                  class="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs py-3 rounded-lg transition-all"
                >
                  Acquire & Practice Skill
                </button>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
