"use client";

import React, { useState, useEffect } from "react";
import { Award, GraduationCap, Cubes, LineChart, Briefcase, Code, Users, HelpCircle } from "lucide-react";

export default function DigitalTwinCore() {
  const [loading, setLoading] = useState(true);
  const [studentData, setStudentData] = useState({
    name: "Arjun Mehta",
    cgpa: "8.92 / 10.0",
    skills: [
      { name: "Python", val: "Advanced", code: "bg-blue-50 text-blue-700 border-blue-200" },
      { name: "SQL", val: "Beginner", code: "bg-amber-50 text-amber-700 border-amber-200" },
      { name: "React & JS", val: "Intermediate", code: "bg-purple-50 text-purple-700 border-purple-200" }
    ],
    employability: 82,
    cognitiveIndex: 84.5,
    streak: "18 Days",
    velocity: "4.2 units/wk",
    projectRepos: 12,
    codeQuality: "80%",
    careerSalary: "$95,000",
    collabProjects: 4,
    reasoning: "Arjun is highly employable due to solid DSA practices on GitHub and a strong 8.92 CGPA. However, a beginner-level SQL state restricts access to Senior Backend Architect trajectories.",
    intervention: "Recommendation: Upgrading SQL to Intermediate will boost career outcome scores by +14%."
  });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div class="flex items-center justify-center h-64 text-slate-500">
        <span class="pulse-dot mr-2"></span>Loading Twin State Vectors...
      </div>
    );
  }

  return (
    <div class="flex flex-col gap-8">
      {/* Overview Summaries */}
      <div class="grid grid-cols-1 md:grid-cols-[1.2fr_1.8fr] gap-6">
        <div class="bg-white border border-slate-200 p-6 rounded-xl flex items-center gap-6 shadow-sm">
          <div class="relative w-24 h-24 flex items-center justify-center">
            <svg class="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="16" fill="none" stroke="#f3f4f6" strokeWidth="3" />
              <circle cx="18" cy="18" r="16" fill="none" stroke="#059669" strokeWidth="3" 
                strokeDasharray="82, 100" strokeLinecap="round" />
            </svg>
            <span class="absolute font-heading font-bold text-lg text-slate-800">{studentData.employability}%</span>
          </div>
          <div>
            <h3 class="font-semibold text-sm text-slate-800">Current Placement Readiness</h3>
            <p class="text-xs text-slate-600 mt-1">Compiled over 74 telemetry nodes spanning Github, academic transcripts, and interview simulations.</p>
            <div class="flex gap-2 mt-3">
              <span class="text-[10px] bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full flex items-center gap-1"><Award size={12}/> Tier 1 Ready</span>
              <span class="text-[10px] bg-purple-50 text-purple-700 border border-purple-200 px-2 py-0.5 rounded-full">Velocity: High</span>
            </div>
          </div>
        </div>

        <div class="bg-white border border-slate-200 p-6 rounded-xl flex flex-col justify-between shadow-sm">
          <div>
            <h3 class="font-heading font-bold text-xs uppercase text-slate-500 tracking-wider">Twin Reasoning Engine</h3>
            <p class="text-sm text-slate-700 mt-2 leading-relaxed">{studentData.reasoning}</p>
          </div>
          <div class="bg-amber-50 border border-amber-200 text-amber-800 text-xs px-4 py-3 rounded-lg flex items-center gap-2 mt-4">
            <HelpCircle size={16} class="text-amber-600 flex-shrink-0" />
            <span>{studentData.intervention}</span>
          </div>
        </div>
      </div>

      {/* Grid of the 6 Sub-Twins */}
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Academic Twin */}
        <div class="bg-white border border-slate-200 p-5 rounded-xl flex flex-col gap-4 shadow-sm">
          <div class="flex items-center gap-3">
            <span class="p-2 bg-blue-50 text-blue-600 rounded-lg"><GraduationCap size={20} /></span>
            <h4 class="font-heading font-medium text-sm text-slate-800">Academic Twin</h4>
          </div>
          <div class="flex flex-col gap-2.5 text-xs text-slate-700">
            <div class="flex justify-between"><span class="text-slate-500">CGPA</span><span class="font-medium">{studentData.cgpa}</span></div>
            <div class="flex justify-between"><span class="text-slate-500">Subjects Passed</span><span class="font-medium">32</span></div>
            <div class="flex justify-between"><span class="text-slate-500">Certifications</span><span class="font-medium">3</span></div>
          </div>
          <div class="mt-2">
            <div class="flex justify-between text-[10px] text-slate-500 mb-1"><span>Academic Mastery</span><span>89%</span></div>
            <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div class="h-full bg-blue-600 rounded-full" style={{ width: "89%" }}></div>
            </div>
          </div>
        </div>

        {/* Skill Twin */}
        <div class="bg-white border border-slate-200 p-5 rounded-xl flex flex-col justify-between shadow-sm">
          <div class="flex items-center gap-3 mb-2">
            <span class="p-2 bg-pink-50 text-pink-600 rounded-lg"><Cubes size={20} /></span>
            <h4 class="font-heading font-medium text-sm text-slate-800">Skill Twin</h4>
          </div>
          <div class="flex flex-col gap-2">
            {studentData.skills.map((sk) => (
              <div key={sk.name} class={`flex justify-between items-center text-xs p-2 rounded border ${sk.code}`}>
                <span>{sk.name}</span>
                <span class="text-[9px] uppercase font-bold">{sk.val}</span>
              </div>
            ))}
          </div>
          <div class="mt-4">
            <div class="flex justify-between text-[10px] text-slate-500 mb-1"><span>Overall Skill Weight</span><span>76%</span></div>
            <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div class="h-full bg-pink-600 rounded-full" style={{ width: "76%" }}></div>
            </div>
          </div>
        </div>

        {/* Behavioral Twin */}
        <div class="bg-white border border-slate-200 p-5 rounded-xl flex flex-col gap-4 shadow-sm">
          <div class="flex items-center gap-3">
            <span class="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><LineChart size={20} /></span>
            <h4 class="font-heading font-medium text-sm text-slate-800">Behavioral Twin</h4>
          </div>
          <div class="flex flex-col gap-2.5 text-xs text-slate-700">
            <div class="flex justify-between"><span class="text-slate-500">Practice Streak</span><span class="font-medium">{studentData.streak}</span></div>
            <div class="flex justify-between"><span class="text-slate-500">Learning Velocity</span><span class="font-medium">{studentData.velocity}</span></div>
            <div class="flex justify-between"><span class="text-slate-500">Consistency Index</span><span class="font-medium">91%</span></div>
          </div>
          <div class="mt-2">
            <div class="flex justify-between text-[10px] text-slate-500 mb-1"><span>Cognitive Velocity</span><span>85%</span></div>
            <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div class="h-full bg-emerald-600 rounded-full" style={{ width: "85%" }}></div>
            </div>
          </div>
        </div>

        {/* Career Twin */}
        <div class="bg-white border border-slate-200 p-5 rounded-xl flex flex-col gap-4 shadow-sm">
          <div class="flex items-center gap-3">
            <span class="p-2 bg-purple-50 text-purple-600 rounded-lg"><Briefcase size={20} /></span>
            <h4 class="font-heading font-medium text-sm text-slate-800">Career Twin</h4>
          </div>
          <div class="flex flex-col gap-2.5 text-xs text-slate-700">
            <div class="flex justify-between"><span class="text-slate-500">Median Projected Salary</span><span class="font-medium">{studentData.careerSalary}</span></div>
            <div class="flex justify-between"><span class="text-slate-500">Role Alignment</span><span class="font-medium">87%</span></div>
            <div class="flex justify-between"><span class="text-slate-500">Interview Readiness</span><span class="font-medium">78%</span></div>
          </div>
          <div class="mt-2">
            <div class="flex justify-between text-[10px] text-slate-500 mb-1"><span>Market Compatibility</span><span>82%</span></div>
            <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div class="h-full bg-purple-600 rounded-full" style={{ width: "82%" }}></div>
            </div>
          </div>
        </div>

        {/* Project Twin */}
        <div class="bg-white border border-slate-200 p-5 rounded-xl flex flex-col gap-4 shadow-sm">
          <div class="flex items-center gap-3">
            <span class="p-2 bg-amber-50 text-amber-600 rounded-lg"><Code size={20} /></span>
            <h4 class="font-heading font-medium text-sm text-slate-800">Project Twin</h4>
          </div>
          <div class="flex flex-col gap-2.5 text-xs text-slate-700">
            <div class="flex justify-between"><span class="text-slate-500">GitHub Repositories</span><span class="font-medium">{studentData.projectRepos}</span></div>
            <div class="flex justify-between"><span class="text-slate-500">Code Quality Score</span><span class="font-medium">{studentData.codeQuality}</span></div>
            <div class="flex justify-between"><span class="text-slate-500">Monthly Commits</span><span class="font-medium">47</span></div>
          </div>
          <div class="mt-2">
            <div class="flex justify-between text-[10px] text-slate-500 mb-1"><span>Code Architecture Weight</span><span>80%</span></div>
            <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div class="h-full bg-amber-600 rounded-full" style={{ width: "80%" }}></div>
            </div>
          </div>
        </div>

        {/* Social Twin */}
        <div class="bg-white border border-slate-200 p-5 rounded-xl flex flex-col gap-4 shadow-sm">
          <div class="flex items-center gap-3">
            <span class="p-2 bg-cyan-550/10 text-cyan-600 rounded-lg"><Users size={20} /></span>
            <h4 class="font-heading font-medium text-sm text-slate-800">Social Twin</h4>
          </div>
          <div class="flex flex-col gap-2.5 text-xs text-slate-700">
            <div class="flex justify-between"><span class="text-slate-500">Collaborative Projects</span><span class="font-medium">{studentData.collabProjects}</span></div>
            <div class="flex justify-between"><span class="text-slate-500">Peer Rating</span><span class="font-medium">4.8 / 5.0</span></div>
            <div class="flex justify-between"><span class="text-slate-500">Networking Score</span><span class="font-medium">74/100</span></div>
          </div>
          <div class="mt-2">
            <div class="flex justify-between text-[10px] text-slate-500 mb-1"><span>Collaboration Density</span><span>75%</span></div>
            <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div class="h-full bg-cyan-600 rounded-full" style={{ width: "75%" }}></div>
            </div>
          </div>
        </div>

      </div>

      {/* SHAP Explainers */}
      <div class="bg-white border border-slate-200 p-6 rounded-xl flex flex-col gap-4 shadow-sm">
        <h3 class="font-heading font-semibold text-sm text-slate-800">Explainable AI (XAI) Engine: Placement Prediction Drivers</h3>
        <p class="text-xs text-slate-500">Dynamic feature contributions generated via SHAP values based on current profile metrics.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-2">
          
          <div class="flex flex-col gap-3">
            <h4 class="text-xs font-semibold text-emerald-600">Positive Contributors</h4>
            <div class="flex flex-col gap-2 text-xs">
              <div class="space-y-1">
                <span class="text-slate-500 text-[10px]">DSA & GitHub Commit Frequency</span>
                <div class="h-5 bg-emerald-50 border-l-2 border-emerald-600 flex items-center px-2 text-emerald-700 font-bold" style={{ width: "75%" }}>+0.18</div>
              </div>
              <div class="space-y-1">
                <span class="text-slate-500 text-[10px]">High Academic GPA (8.92)</span>
                <div class="h-5 bg-emerald-50 border-l-2 border-emerald-600 flex items-center px-2 text-emerald-700 font-bold" style={{ width: "60%" }}>+0.14</div>
              </div>
            </div>
          </div>

          <div class="flex flex-col gap-3">
            <h4 class="text-xs font-semibold text-rose-600">Negative Suppressors</h4>
            <div class="flex flex-col gap-2 text-xs">
              <div class="space-y-1">
                <span class="text-slate-500 text-[10px]">Database Skills Gap (SQL Beginner)</span>
                <div class="h-5 bg-rose-50 border-l-2 border-rose-600 flex items-center px-2 text-rose-700 font-bold" style={{ width: "80%" }}>-0.22</div>
              </div>
              <div class="space-y-1">
                <span class="text-slate-500 text-[10px]">No Verified Deep Learning Credentials</span>
                <div class="h-5 bg-rose-50 border-l-2 border-rose-600 flex items-center px-2 text-rose-700 font-bold" style={{ width: "30%" }}>-0.06</div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
