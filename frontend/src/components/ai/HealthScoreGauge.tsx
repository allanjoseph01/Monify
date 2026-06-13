'use client';

import { HealthScoreResponse } from "@/types";

interface HealthScoreGaugeProps {
  data: HealthScoreResponse;
}

export default function HealthScoreGauge({ data }: HealthScoreGaugeProps) {
  const score = data.score;
  const grade = data.grade;
  
  // SVG Arc calculations
  const size = 200;
  const strokeWidth = 15;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  // Color mapping
  const getColor = (s: number) => {
    if (s >= 80) return '#2E7D52'; // success
    if (s >= 60) return '#2C5F8A'; // primary
    if (s >= 40) return '#B7791F'; // warning
    return '#C0392B'; // danger
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#EEF1F5"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={getColor(score)}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        
        {/* Center Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-5xl font-extrabold text-text-primary tabular-nums">{score}</span>
          <span 
            className="text-sm font-bold uppercase tracking-widest mt-1"
            style={{ color: getColor(score) }}
          >
            {grade}
          </span>
        </div>
      </div>
    </div>
  );
}
