"use client";

import React, { useState } from "react";
import { PatientLayoutShell } from "@/components/patient";
import { AI_SUGGESTIONS, AI_MESSAGES } from "@/lib/patient-data";

export default function AIAssistantPage() {
  const [inputValue, setInputValue] = useState("");

  return (
    <PatientLayoutShell
      mainClassName="flex flex-col h-[calc(100vh-4rem)] relative overflow-hidden"
      topbar={
        <header className="flex justify-between items-center w-full h-16 px-6 bg-white/70 backdrop-blur-lg border-b border-slate-100 shadow-sm text-sm font-medium z-40 shrink-0">
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-m3-primary text-2xl bg-m3-primary/10 p-2 rounded-full">smart_toy</span>
            <div>
              <h2 className="text-[1.5rem] leading-[1.3] font-[600] text-m3-on-surface text-lg">Siryan AI Assistant</h2>
              <p className="text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface-variant text-xs flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-m3-secondary-container inline-block" />
                Online &amp; Ready
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-600 hover:text-teal-500 transition-colors rounded-full hover:bg-m3-surface-variant/50">
              <span className="material-symbols-outlined">history</span>
            </button>
            <button className="p-2 text-slate-600 hover:text-teal-500 transition-colors rounded-full hover:bg-m3-surface-variant/50">
              <span className="material-symbols-outlined">more_vert</span>
            </button>
          </div>
        </header>
      }
    >
      {/* Chat Canvas */}
      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 w-full max-w-4xl mx-auto pb-32">
        {/* Intro */}
        <div className="flex flex-col items-center justify-center text-center mt-12 mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-m3-primary-fixed to-m3-primary-container rounded-2xl flex items-center justify-center shadow-lg mb-6 rotate-3">
            <span className="material-symbols-outlined text-white text-4xl fill-icon" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
          </div>
          <h2 className="text-[2rem] leading-[1.25] font-[600] text-m3-on-surface mb-2">Hello, Dr. Smith</h2>
          <p className="text-[1.125rem] leading-[1.6] font-[400] text-m3-on-surface-variant max-w-md">
            I&apos;m your clinical AI assistant. How can I help you analyze patient data or review medical records today?
          </p>
        </div>

        {/* Suggestions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto w-full mb-8">
          {AI_SUGGESTIONS.map((s) => (
            <button
              key={s.title}
              className={`glass-panel p-4 rounded-xl flex items-start gap-3 hover:bg-white/80 transition-all text-left border-l-4 ${s.borderColor} group`}
            >
              <span className={`material-symbols-outlined ${s.iconColor} mt-0.5 group-hover:scale-110 transition-transform`}>{s.icon}</span>
              <div>
                <span className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] text-m3-on-surface block mb-1">{s.title}</span>
                <span className="text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface-variant line-clamp-2">{s.description}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Chat Messages */}
        <div className="flex flex-col gap-6 w-full max-w-3xl mx-auto">
          {AI_MESSAGES.map((msg) =>
            msg.role === "user" ? (
              <div key={msg.id} className="flex gap-4 self-end flex-row-reverse max-w-[85%]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt="Doctor Profile"
                  className="w-10 h-10 rounded-full border-2 border-white shadow-sm object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBal9ObRO0E4wS3s3oH983fKPRM6PiJVxBDfZC9HBkN1yx96DvbqLSdNuPeehNrGLTzpcXn9tGIa7Psp54iDwH0h-ROpTVD0kfwD_4vtRzbq1i7wnfD3yGQDCWzd9yodHSAe9Pm58gXv5wcXpfYzLe-sZYvLrZWXLsR6Fjk-Ltxdud5BIDgf_MjEurubOlXoRlO5lSCORcDHUbWzvUZhz_9jC2gOHqI09GuxCOM438MseSDaKE6JPmvzqFwxnyk-CZ9hnyOhdLRBsCl"
                />
                <div className="bg-m3-primary text-white p-4 rounded-2xl rounded-tr-sm shadow-md">
                  <p className="text-[1rem] leading-[1.5] font-[400]">{msg.content}</p>
                  <span className="text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] text-white/70 block mt-2 text-right">{msg.timestamp}</span>
                </div>
              </div>
            ) : (
              <div key={msg.id} className="flex gap-4 self-start max-w-[85%]">
                <div className="w-10 h-10 rounded-full bg-m3-primary-container text-m3-on-primary-container flex items-center justify-center shrink-0 shadow-sm">
                  <span className="material-symbols-outlined text-xl">smart_toy</span>
                </div>
                <div className="glass-panel p-5 rounded-2xl rounded-tl-sm">
                  <p className="text-[1rem] leading-[1.5] font-[400] text-m3-on-surface mb-4">{msg.content}</p>

                  {msg.labResults && (
                    <div className="bg-m3-surface-container-low rounded-lg p-4 border border-m3-outline-variant/50 mb-4">
                      <h4 className="text-[0.875rem] leading-[1.4] tracking-[0.02em] font-[600] text-m3-on-surface mb-3 flex items-center gap-2">
                        <span className="material-symbols-outlined text-m3-primary text-sm">science</span>
                        {msg.labResults.title}
                      </h4>
                      <div className="grid grid-cols-2 gap-4">
                        {msg.labResults.metrics.map((m) => (
                          <div key={m.label}>
                            <span className="text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] text-m3-on-surface-variant block">{m.label}</span>
                            <span className={`text-[1.5rem] leading-[1.3] font-[600] ${m.status === "elevated" ? "text-m3-error" : "text-m3-on-surface"}`}>
                              {m.value} <span className="text-[0.875rem] leading-[1.5] font-[400] text-m3-on-surface-variant">{m.unit}</span>
                            </span>
                            {m.status === "elevated" && (
                              <span className="text-m3-error text-xs block mt-1 flex items-center gap-1">
                                <span className="material-symbols-outlined text-[12px]">arrow_upward</span>
                                Slightly Elevated
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <p className="text-[1rem] leading-[1.5] font-[400] text-m3-on-surface">
                    Her LDL remains slightly elevated compared to her previous test in April (115 mg/dL). Would you like me to draft a notification for the patient regarding dietary adjustments?
                  </p>
                  <span className="text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] text-m3-on-surface-variant block mt-3">{msg.timestamp}</span>
                </div>
              </div>
            )
          )}
        </div>
      </div>

      {/* Input Area */}
      <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-m3-background via-m3-background to-transparent z-20">
        <div className="max-w-4xl mx-auto relative">
          <div className="glass-panel rounded-full p-2 pr-4 flex items-center gap-2 shadow-lg bg-white/80">
            <button className="p-3 text-m3-outline hover:text-m3-primary hover:bg-m3-primary-container/10 rounded-full transition-colors shrink-0">
              <span className="material-symbols-outlined">attach_file</span>
            </button>
            <input
              className="flex-1 bg-transparent border-none focus:ring-0 text-[1rem] leading-[1.5] font-[400] text-m3-on-surface placeholder:text-m3-outline-variant h-12 outline-none"
              placeholder="Ask Siryan AI about patients, records, or symptoms..."
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button className="p-3 text-m3-outline hover:text-m3-primary hover:bg-m3-primary-container/10 rounded-full transition-colors shrink-0">
              <span className="material-symbols-outlined">mic</span>
            </button>
            <button className="p-3 bg-m3-primary text-white rounded-full hover:bg-m3-primary-container transition-colors shadow-md flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined">send</span>
            </button>
          </div>
          <p className="text-center text-[0.75rem] leading-[1.4] tracking-[0.05em] font-[700] text-m3-outline-variant mt-3">
            AI assistant may produce inaccurate information. Verify clinical data.
          </p>
        </div>
      </div>
    </PatientLayoutShell>
  );
}
