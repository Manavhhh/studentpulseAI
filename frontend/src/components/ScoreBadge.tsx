import React from "react";

interface ScoreBadgeProps {
  status: "INSUFFICIENT_EVIDENCE" | "SPARSE_EVIDENCE" | "SUFFICIENT_EVIDENCE" | string;
  label?: string;
}

export const ScoreBadge: React.FC<ScoreBadgeProps> = ({ status, label }) => {
  if (status === "INSUFFICIENT_EVIDENCE") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-zinc-800 text-zinc-300 border border-zinc-700 whitespace-nowrap">
        <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
        {label || "Not enough evidence"}
      </span>
    );
  }

  if (status === "SPARSE_EVIDENCE") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-300 border border-amber-500/25 whitespace-nowrap">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
        {label || "Sparse evidence"}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-teal-500/10 text-teal-300 border border-teal-500/25 whitespace-nowrap">
      <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
      {label || "Sufficient evidence"}
    </span>
  );
};
