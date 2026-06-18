"use client";

import React, { useState } from "react";
import { Sparkles, Cloud, Database, ArrowRight } from "lucide-react";

type ScenarioKey = "base" | "genai" | "cloud" | "data";

const SCENARIOS = {
  base: {
    title: "Current Pathway",
    desc: "Status quo baseline",
    placement: 82,
    salary: 95000,
    time: 3.4,
    progression: "Junior Backend Developer &rarr; Senior Software Engineer",
    skills: [],
    chart: [95, 115, 135, 160, 195]
  },
  genai: {
    title: "Scenario A: Generative AI",
    desc: "Build LLMs, Agents, RAG, PyTorch",
    placement: 98,
    salary: 125000,
    time: 1.5,
    progression: "Machine Learning Engineer &rarr; Lead AI Architect",
    skills: ["PyTorch Core", "LLM Fine-Tuning", "Vector DBs (RAG)", "LangGraph Workflows"],
    chart: [125, 150, 185, 225, 290]
  },
  cloud: {
    title: "Scenario B: Cloud Architect",
    desc: "Deploy AWS, Kubernetes, Terraform",
    placement: 92,
    salary: 115000,
    time: 2.1,
    progression: "Cloud Infrastructure Specialist &rarr; DevOps Principal",
    skills: ["AWS Solutions Architect", "Kubernetes Clustering", "Terraform IaC", "GitOps Pipelines"],
    chart: [115, 135, 160, 190, 230]
  },
  data: {
    title: "Scenario C: Data Engineering",
    desc: "Scale Spark, Snowflake, Airflow",
    placement: 95,
    salary: 120000,
    time: 1.8,
    progression: "Data Analytics Specialist &rarr; Staff Data Architect",
    skills: ["Apache Spark Stream", "Snowflake Modeling", "Airflow Scheduling", "dbt Orchestrations"],
    chart: [120, 142, 170, 205, 250]
  }
};

export default function Simulator() {
  const [activeScenario, setActiveScenario] = useState<ScenarioKey>("base");

  const activeData = SCENARIOS[activeScenario];
  const baseData = SCENARIOS.base;

  const placementDiff = activeData.placement - baseData.placement;
  const salaryDiff = activeData.salary - baseData.salary;
  const timeDiff = (baseData.time - activeData.time).toFixed(1);

  return (
    <div class="flex flex-col gap-6">
      <div class="flex flex-col gap-1">
        <h2 class="font-heading font-semibold text-lg text-slate-800">Future Self Simulator</h2>
        <p class="text-xs text-slate-500">Perform Monte Carlo predictions to simulate the career trajectory impact of acquiring target skills.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-[1fr_1.8fr] gap-6">
        
        {/* Sandbox Parameter Controls */}
        <div class="bg-white border border-slate-200 p-6 rounded-xl flex flex-col gap-6 shadow-sm">
          <div>
            <h3 class="font-heading font-semibold text-sm text-slate-800">Sandbox Parameters</h3>
            <p class="text-[11px] text-slate-500 mt-1">Select a trajectory path below to recalculate outcomes.</p>
          </div>

          <div class="flex flex-col gap-3">
            {(Object.keys(SCENARIOS) as ScenarioKey[]).map((key) => {
              const data = SCENARIOS[key];
              const isActive = activeScenario === key;
              return (
                <button
                  key={key}
                  onClick={() => setActiveScenario(key)}
                  class={`text-left p-4 rounded-lg border transition-all ${
                    isActive 
                      ? "bg-blue-50 border-blue-600 text-white shadow-sm" 
                      : "bg-slate-50 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  <span class={`block font-heading font-semibold text-xs ${isActive ? "text-white" : "text-slate-800"}`}>{data.title}</span>
                  <span class={`block text-[10px] mt-0.5 ${isActive ? "text-slate-200" : "text-slate-500"}`}>{data.desc}</span>
                </button>
              );
            })}
          </div>

          <div class="border-t border-slate-200 pt-4">
            <h4 class="text-[10px] text-slate-500 uppercase tracking-wider font-semibold mb-2">Skills Delta Vector</h4>
            <div class="flex flex-wrap gap-1.5">
              {activeData.skills.length === 0 ? (
                <span class="text-xs text-slate-500">No skill additions injected.</span>
              ) : (
                activeData.skills.map((sk) => (
                  <span key={sk} class="text-[10px] bg-purple-50 text-purple-700 border border-purple-200 px-2 py-0.5 rounded">
                    + {sk}
                  </span>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Output Metrics */}
        <div class="flex flex-col gap-6">
          <div class="grid grid-cols-3 gap-4">
            <div class="bg-white border border-slate-200 p-5 rounded-xl flex flex-col justify-between shadow-sm">
              <span class="text-[10px] text-slate-500 uppercase">Placement Probability</span>
              <h2 class="font-heading font-bold text-2xl my-2 text-slate-800">{activeData.placement}%</h2>
              <span class={`text-[9px] font-bold px-1.5 py-0.5 rounded self-start ${
                activeScenario === "base" ? "bg-slate-100 text-slate-600" : "bg-emerald-50 text-emerald-700 border border-emerald-100"
              }`}>
                {activeScenario === "base" ? "Baseline" : `+${placementDiff}% Impact`}
              </span>
            </div>

            <div class="bg-white border border-slate-200 p-5 rounded-xl flex flex-col justify-between shadow-sm">
              <span class="text-[10px] text-slate-500 uppercase">Projected Salary</span>
              <h2 class="font-heading font-bold text-2xl my-2 text-slate-800">${activeData.salary.toLocaleString()}</h2>
              <span class={`text-[9px] font-bold px-1.5 py-0.5 rounded self-start ${
                activeScenario === "base" ? "bg-slate-100 text-slate-600" : "bg-emerald-50 text-emerald-700 border border-emerald-100"
              }`}>
                {activeScenario === "base" ? "Baseline" : `+$${salaryDiff.toLocaleString()} CAGR`}
              </span>
            </div>

            <div class="bg-white border border-slate-200 p-5 rounded-xl flex flex-col justify-between shadow-sm">
              <span class="text-[10px] text-slate-500 uppercase">Time To Placement</span>
              <h2 class="font-heading font-bold text-2xl my-2 text-slate-800">{activeData.time} Mo</h2>
              <span class={`text-[9px] font-bold px-1.5 py-0.5 rounded self-start ${
                activeScenario === "base" ? "bg-slate-100 text-slate-600" : "bg-emerald-50 text-emerald-700 border border-emerald-100"
              }`}>
                {activeScenario === "base" ? "Baseline" : `-${timeDiff} Mo Faster`}
              </span>
            </div>
          </div>

          <div class="bg-white border border-slate-200 p-6 rounded-xl flex flex-col gap-5 shadow-sm">
            <h3 class="font-heading font-semibold text-sm text-slate-800">5-Year Projected Salary Curve</h3>
            
            <div class="h-44 flex items-end justify-around border-b border-slate-200 pb-3">
              {activeData.chart.map((val, idx) => {
                const heightPercent = Math.round((val / 290) * 100);
                return (
                  <div key={idx} class="flex flex-col items-center gap-1.5 w-16 h-full justify-end">
                    <div class="w-8 bg-blue-600 rounded-t-sm transition-all duration-500" 
                      style={{ height: `${heightPercent}%` }}></div>
                    <span class="font-heading font-bold text-[10px] text-slate-800">${val}K</span>
                    <span class="text-[9px] text-slate-500">Year {idx + 1}</span>
                  </div>
                );
              })}
            </div>

            <div class="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-lg">
              <ArrowRight size={14} class="text-blue-600" />
              <span>Projected Progression Pathway: <strong dangerouslySetInnerHTML={{ __html: activeData.progression }} /></span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
