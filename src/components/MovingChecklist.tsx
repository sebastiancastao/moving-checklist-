"use client";

import { useState, useEffect } from "react";

type ChecklistItem = {
  id: string;
  label: string;
  note?: string;
};

type ChecklistSection = {
  id: string;
  title: string;
  emoji: string;
  color: string;
  items: ChecklistItem[];
};

const SECTIONS: ChecklistSection[] = [
  {
    id: "pre-move",
    title: "Pre-Move Preparation",
    emoji: "📋",
    color: "blue",
    items: [
      { id: "pre-1", label: "Confirm job details with dispatcher", note: "Date, time, origin & destination addresses" },
      { id: "pre-2", label: "Review customer inventory list" },
      { id: "pre-3", label: "Identify special/fragile items", note: "Piano, artwork, antiques, electronics" },
      { id: "pre-4", label: "Verify elevator & parking reservations at both locations" },
      { id: "pre-5", label: "Confirm packing materials are stocked", note: "Boxes, tape, bubble wrap, blankets, straps" },
      { id: "pre-6", label: "Review customer contract & insurance coverage" },
      { id: "pre-7", label: "Assign crew roles (driver, packers, loaders)" },
      { id: "pre-8", label: "Inspect truck condition & fuel level" },
      { id: "pre-9", label: "Verify all equipment is loaded", note: "Dollies, hand trucks, straps, tools" },
    ],
  },
  {
    id: "origin-walkthrough",
    title: "Origin Walkthrough",
    emoji: "🏠",
    color: "yellow",
    items: [
      { id: "ow-1", label: "Walk through entire property with customer" },
      { id: "ow-2", label: "Document pre-existing damage on all items", note: "Photo evidence required" },
      { id: "ow-3", label: "Photograph valuables before moving" },
      { id: "ow-4", label: "Confirm items NOT being moved with customer" },
      { id: "ow-5", label: "Protect floors and doorways", note: "Use floor runners and corner guards" },
      { id: "ow-6", label: "Disassemble furniture as needed", note: "Beds, desks, wardrobes" },
      { id: "ow-7", label: "Disconnect appliances safely" },
    ],
  },
  {
    id: "packing",
    title: "Packing",
    emoji: "📦",
    color: "orange",
    items: [
      { id: "pk-1", label: "Label all boxes with destination room" },
      { id: "pk-2", label: "Mark fragile boxes clearly on all sides" },
      { id: "pk-3", label: "Pack heavy items in small boxes" },
      { id: "pk-4", label: "Wrap breakables individually in bubble wrap" },
      { id: "pk-5", label: "Do not overpack boxes — max 50 lbs" },
      { id: "pk-6", label: "Fill empty space in boxes to prevent shifting" },
      { id: "pk-7", label: "Seal all boxes securely with tape" },
      { id: "pk-8", label: "Keep customer's essentials box accessible" },
    ],
  },
  {
    id: "loading",
    title: "Loading",
    emoji: "🚛",
    color: "green",
    items: [
      { id: "ld-1", label: "Load heaviest items first (appliances, furniture)" },
      { id: "ld-2", label: "Place heavy items against truck walls" },
      { id: "ld-3", label: "Wrap furniture with moving blankets" },
      { id: "ld-4", label: "Secure all items with straps" },
      { id: "ld-5", label: "Stack lighter boxes on top of heavier ones" },
      { id: "ld-6", label: "Load fragile items last and mark their position" },
      { id: "ld-7", label: "Load customer's essentials box last" },
      { id: "ld-8", label: "Verify nothing is left behind — check all rooms, closets, garage" },
      { id: "ld-9", label: "Final walkthrough with customer before leaving origin" },
      { id: "ld-10", label: "Customer signs origin completion form" },
    ],
  },
  {
    id: "transport",
    title: "Transport",
    emoji: "🗺️",
    color: "purple",
    items: [
      { id: "tr-1", label: "Confirm destination address in GPS" },
      { id: "tr-2", label: "Check that truck doors are fully secured" },
      { id: "tr-3", label: "Notify customer/dispatcher of departure time" },
      { id: "tr-4", label: "Drive safely — no sudden braking or sharp turns" },
      { id: "tr-5", label: "Notify customer/dispatcher of arrival" },
    ],
  },
  {
    id: "unloading",
    title: "Unloading",
    emoji: "🏡",
    color: "teal",
    items: [
      { id: "ul-1", label: "Protect floors and doorways at destination" },
      { id: "ul-2", label: "Confirm room placement plan with customer" },
      { id: "ul-3", label: "Unload fragile items first" },
      { id: "ul-4", label: "Place furniture according to customer instructions" },
      { id: "ul-5", label: "Reassemble disassembled furniture" },
      { id: "ul-6", label: "Reconnect appliances as needed" },
      { id: "ul-7", label: "Inspect items for damage during move", note: "Report and document immediately" },
      { id: "ul-8", label: "Unpack essentials box if requested" },
    ],
  },
  {
    id: "post-move",
    title: "Post-Move & Wrap-Up",
    emoji: "✅",
    color: "red",
    items: [
      { id: "pm-1", label: "Final walkthrough of destination with customer" },
      { id: "pm-2", label: "Address any customer concerns before sign-off" },
      { id: "pm-3", label: "Customer signs delivery completion form" },
      { id: "pm-4", label: "Collect payment or confirm payment method" },
      { id: "pm-5", label: "Remove all protective coverings and floor runners" },
      { id: "pm-6", label: "Leave both properties clean and tidy" },
      { id: "pm-7", label: "Return all equipment to truck" },
      { id: "pm-8", label: "Submit job completion report to dispatcher" },
      { id: "pm-9", label: "Log any incidents or damage reports" },
    ],
  },
];

const ALL_ITEMS = SECTIONS.flatMap((s) => s.items);

const COLOR_CLASSES: Record<string, { header: string; badge: string; progress: string; checkmark: string }> = {
  blue: {
    header: "bg-blue-50 border-blue-200",
    badge: "bg-blue-100 text-blue-700",
    progress: "bg-blue-500",
    checkmark: "text-blue-600",
  },
  yellow: {
    header: "bg-yellow-50 border-yellow-200",
    badge: "bg-yellow-100 text-yellow-700",
    progress: "bg-yellow-500",
    checkmark: "text-yellow-600",
  },
  orange: {
    header: "bg-orange-50 border-orange-200",
    badge: "bg-orange-100 text-orange-700",
    progress: "bg-orange-500",
    checkmark: "text-orange-600",
  },
  green: {
    header: "bg-green-50 border-green-200",
    badge: "bg-green-100 text-green-700",
    progress: "bg-green-500",
    checkmark: "text-green-600",
  },
  purple: {
    header: "bg-purple-50 border-purple-200",
    badge: "bg-purple-100 text-purple-700",
    progress: "bg-purple-500",
    checkmark: "text-purple-600",
  },
  teal: {
    header: "bg-teal-50 border-teal-200",
    badge: "bg-teal-100 text-teal-700",
    progress: "bg-teal-500",
    checkmark: "text-teal-600",
  },
  red: {
    header: "bg-red-50 border-red-200",
    badge: "bg-red-100 text-red-700",
    progress: "bg-red-500",
    checkmark: "text-red-600",
  },
};

export default function MovingChecklist() {
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  const [jobInfo, setJobInfo] = useState({ employee: "", jobId: "", date: "" });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("moving-checklist-checked");
    const savedJob = localStorage.getItem("moving-checklist-job");
    if (saved) setChecked(new Set(JSON.parse(saved)));
    if (savedJob) setJobInfo(JSON.parse(savedJob));
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("moving-checklist-checked", JSON.stringify([...checked]));
  }, [checked, mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("moving-checklist-job", JSON.stringify(jobInfo));
  }, [jobInfo, mounted]);

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSection = (id: string) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const resetAll = () => {
    if (confirm("Reset the entire checklist? This cannot be undone.")) {
      setChecked(new Set());
    }
  };

  const totalItems = ALL_ITEMS.length;
  const checkedCount = checked.size;
  const overallProgress = Math.round((checkedCount / totalItems) * 100);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Moving Day Checklist</h1>
              <p className="text-sm text-gray-500">Employee field guide</p>
            </div>
            <button
              onClick={resetAll}
              className="text-sm text-red-500 border border-red-200 px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors"
            >
              Reset All
            </button>
          </div>

          {/* Job Info */}
          <div className="grid grid-cols-3 gap-2 mb-3">
            <input
              type="text"
              placeholder="Employee name"
              value={jobInfo.employee}
              onChange={(e) => setJobInfo((j) => ({ ...j, employee: e.target.value }))}
              className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <input
              type="text"
              placeholder="Job ID / Order #"
              value={jobInfo.jobId}
              onChange={(e) => setJobInfo((j) => ({ ...j, jobId: e.target.value }))}
              className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <input
              type="date"
              value={jobInfo.date}
              onChange={(e) => setJobInfo((j) => ({ ...j, date: e.target.value }))}
              className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>

          {/* Overall progress */}
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600 font-medium">Overall Progress</span>
              <span className="font-semibold text-gray-800">{checkedCount}/{totalItems} completed ({overallProgress}%)</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3">
              <div
                className="bg-green-500 h-3 rounded-full transition-all duration-300"
                style={{ width: `${overallProgress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Sections */}
      <div className="max-w-3xl mx-auto px-4 py-6 space-y-4">
        {SECTIONS.map((section) => {
          const colors = COLOR_CLASSES[section.color];
          const sectionChecked = section.items.filter((i) => checked.has(i.id)).length;
          const sectionTotal = section.items.length;
          const sectionDone = sectionChecked === sectionTotal;
          const isCollapsed = collapsed.has(section.id);

          return (
            <div key={section.id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              {/* Section header */}
              <button
                onClick={() => toggleSection(section.id)}
                className={`w-full flex items-center justify-between px-5 py-4 border-b ${colors.header} transition-colors`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{section.emoji}</span>
                  <div className="text-left">
                    <h2 className="font-semibold text-gray-800">{section.title}</h2>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="w-24 bg-gray-200 rounded-full h-1.5">
                        <div
                          className={`h-1.5 rounded-full transition-all duration-300 ${colors.progress}`}
                          style={{ width: `${(sectionChecked / sectionTotal) * 100}%` }}
                        />
                      </div>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${colors.badge}`}>
                        {sectionChecked}/{sectionTotal}
                      </span>
                      {sectionDone && <span className="text-xs font-semibold text-green-600">DONE</span>}
                    </div>
                  </div>
                </div>
                <span className="text-gray-400 text-lg">{isCollapsed ? "▶" : "▼"}</span>
              </button>

              {/* Items */}
              {!isCollapsed && (
                <ul className="divide-y divide-gray-50">
                  {section.items.map((item) => {
                    const isChecked = checked.has(item.id);
                    return (
                      <li
                        key={item.id}
                        onClick={() => toggle(item.id)}
                        className={`flex items-start gap-3 px-5 py-3.5 cursor-pointer transition-colors ${
                          isChecked ? "bg-gray-50" : "hover:bg-gray-50"
                        }`}
                      >
                        {/* Checkbox */}
                        <div
                          className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                            isChecked
                              ? `${colors.progress} border-transparent`
                              : "border-gray-300"
                          }`}
                        >
                          {isChecked && (
                            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>

                        {/* Label */}
                        <div className="flex-1 min-w-0">
                          <span className={`text-sm font-medium ${isChecked ? "line-through text-gray-400" : "text-gray-800"}`}>
                            {item.label}
                          </span>
                          {item.note && (
                            <p className={`text-xs mt-0.5 ${isChecked ? "text-gray-300" : "text-gray-400"}`}>
                              {item.note}
                            </p>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}

        {/* Completion banner */}
        {overallProgress === 100 && (
          <div className="bg-green-500 text-white rounded-xl p-6 text-center shadow-md">
            <div className="text-4xl mb-2">🎉</div>
            <h2 className="text-xl font-bold">Job Complete!</h2>
            <p className="text-green-100 mt-1">All tasks finished. Great work, team!</p>
          </div>
        )}

        <p className="text-center text-xs text-gray-400 pb-4">
          Progress is saved automatically in this browser.
        </p>
      </div>
    </div>
  );
}
