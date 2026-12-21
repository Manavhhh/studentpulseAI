import React, { useState } from "react";
import { ProgressSnapshot } from "../types";

interface TrendChartProps {
  data: ProgressSnapshot[];
}

export const TrendChart: React.FC<TrendChartProps> = ({ data }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (!data || data.length === 0) {
    return (
      <div className="text-center py-8 text-sm text-zinc-500">
        No progress history available yet.
      </div>
    );
  }

  const width = 500;
  const height = 180;
  const padding = { top: 18, right: 24, bottom: 32, left: 38 };

  const innerWidth = width - padding.left - padding.right;
  const innerHeight = height - padding.top - padding.bottom;

  const pointsCount = data.length;
  const getX = (idx: number) => padding.left + (idx / Math.max(1, pointsCount - 1)) * innerWidth;
  const getY = (val: number) => padding.top + innerHeight - (val / 100) * innerHeight;

  const readinessPath = data
    .map((d, i) => `${i === 0 ? "M" : "L"} ${getX(i)} ${getY(d.readiness_score)}`)
    .join(" ");

  const coveragePath = data
    .map((d, i) => `${i === 0 ? "M" : "L"} ${getX(i)} ${getY(d.evidence_coverage)}`)
    .join(" ");

  const readinessArea = `${readinessPath} L ${getX(pointsCount - 1)} ${padding.top + innerHeight} L ${getX(0)} ${padding.top + innerHeight} Z`;

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3 text-xs">
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-400 inline-block" />
            <span className="text-zinc-300">Readiness</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-0.5 border-t-2 border-dashed border-zinc-400 inline-block" />
            <span className="text-zinc-400">Coverage</span>
          </div>
        </div>
        {hoveredIdx !== null && (
          <div className="text-xs text-zinc-300 tabular-nums">
            <span className="text-zinc-500 mr-2">{data[hoveredIdx].date}</span>
            <span className="text-teal-400 font-medium mr-2">
              {data[hoveredIdx].readiness_score}%
            </span>
            <span className="text-zinc-400">
              ({data[hoveredIdx].measured_skills_count}/{data[hoveredIdx].total_skills_count} skills)
            </span>
          </div>
        )}
      </div>

      <div className="relative bg-zinc-950/60 p-3 rounded-xl border border-zinc-800/80">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible select-none"
          role="img"
          aria-label="Progress over time chart"
        >
          {[0, 25, 50, 75, 100].map((val) => {
            const y = getY(val);
            return (
              <g key={val}>
                <line
                  x1={padding.left}
                  y1={y}
                  x2={width - padding.right}
                  y2={y}
                  stroke="#27272A"
                  strokeWidth="1"
                  strokeDasharray={val === 0 ? "none" : "3,3"}
                />
                <text
                  x={padding.left - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="text-[10px] fill-zinc-500 font-mono"
                >
                  {val}%
                </text>
              </g>
            );
          })}

          <path d={readinessArea} fill="rgba(20, 184, 166, 0.10)" />

          <path
            d={coveragePath}
            fill="none"
            stroke="#71717A"
            strokeWidth="2"
            strokeDasharray="4,4"
          />

          <path
            d={readinessPath}
            fill="none"
            stroke="#14B8A6"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {data.map((d, i) => {
            const cx = getX(i);
            const cyReadiness = getY(d.readiness_score);
            const cyCoverage = getY(d.evidence_coverage);
            const isHovered = hoveredIdx === i;

            return (
              <g
                key={i}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <circle
                  cx={cx}
                  cy={cyReadiness}
                  r={isHovered ? 6 : 4}
                  fill="#14B8A6"
                  stroke="#09090B"
                  strokeWidth="2"
                />
                <circle
                  cx={cx}
                  cy={cyCoverage}
                  r={isHovered ? 5 : 3.5}
                  fill="#A1A1AA"
                  stroke="#09090B"
                  strokeWidth="2"
                />
                <text
                  x={cx}
                  y={height - 8}
                  textAnchor="middle"
                  className={`text-[10px] font-sans ${
                    isHovered ? "font-semibold fill-zinc-100" : "fill-zinc-500"
                  }`}
                >
                  {d.date.slice(5)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <table className="sr-only">
        <caption>Historical Readiness and Evidence Coverage Progress</caption>
        <thead>
          <tr>
            <th>Date</th>
            <th>Readiness Score</th>
            <th>Evidence Coverage</th>
            <th>Measured Skills</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d, i) => (
            <tr key={i}>
              <td>{d.date}</td>
              <td>{d.readiness_score}%</td>
              <td>{d.evidence_coverage}%</td>
              <td>{d.measured_skills_count} / {d.total_skills_count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
