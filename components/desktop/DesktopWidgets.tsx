"use client";

import { useClockHands } from "@/hooks/use-clock";
import { useToday } from "@/hooks/use-today";
import { cn } from "@/lib/cn";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

const CLOCK_NUMERALS = Array.from({ length: 12 }, (_, index) => {
  const value = index === 0 ? 12 : index;
  const angle = ((index * 30 - 90) * Math.PI) / 180;
  return {
    value,
    x: Number((70 + 49 * Math.cos(angle)).toFixed(2)),
    y: Number((70 + 49 * Math.sin(angle)).toFixed(2)),
  };
});

const CLOCK_TICKS = Array.from({ length: 60 }, (_, index) => {
  const angle = ((index * 6 - 90) * Math.PI) / 180;
  const isHour = index % 5 === 0;
  const inner = isHour ? 60 : 62;
  const outer = 65;
  return {
    index,
    isHour,
    x1: Number((70 + inner * Math.cos(angle)).toFixed(2)),
    y1: Number((70 + inner * Math.sin(angle)).toFixed(2)),
    x2: Number((70 + outer * Math.cos(angle)).toFixed(2)),
    y2: Number((70 + outer * Math.sin(angle)).toFixed(2)),
  };
});

const WIDGET_SHELL_CLASS =
  "flex h-[168px] w-[168px] flex-col rounded-[24px] border border-white/15 bg-neutral-900/65 p-3.5 text-white shadow-2xl shadow-black/40 backdrop-blur-2xl";

const WIDGET_SHADOW_STYLE = {
  boxShadow:
    "inset 0 1px 0 rgba(255,255,255,0.12), 0 20px 40px rgba(0,0,0,0.4)",
};

function CalendarWidget() {
  const snapshot = useToday();

  const cells: Array<number | null> = snapshot
    ? [
        ...Array.from(
          { length: new Date(snapshot.year, snapshot.month, 1).getDay() },
          () => null
        ),
        ...Array.from(
          { length: new Date(snapshot.year, snapshot.month + 1, 0).getDate() },
          (_, index) => index + 1
        ),
      ]
    : [];

  return (
    <div className={WIDGET_SHELL_CLASS} style={WIDGET_SHADOW_STYLE}>
      <div className="flex items-baseline justify-between px-0.5">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#ff453a]">
          {snapshot?.monthName ?? "---"}
        </span>
        <span className="text-[10px] font-medium tabular-nums text-white/45">
          {snapshot ? snapshot.year : "----"}
        </span>
      </div>

      <div className="mt-2 grid grid-cols-7 text-center">
        {WEEKDAYS.map((day, index) => (
          <span
            key={index}
            className="text-[9px] font-semibold text-white/35"
          >
            {day}
          </span>
        ))}
      </div>

      <div className="mt-1 grid flex-1 grid-cols-7 place-items-center">
        {cells.map((day, index) => {
          const isWeekend = index % 7 === 0 || index % 7 === 6;
          const isToday = day !== null && day === snapshot?.today;
          return (
            <div key={index} className="flex items-center justify-center">
              {day ? (
                <span
                  className={cn(
                    "flex h-[18px] w-[18px] items-center justify-center rounded-full text-[9.5px] tabular-nums",
                    isToday
                      ? "bg-[#ff453a] font-bold text-white shadow-sm"
                      : isWeekend
                        ? "font-medium text-white/40"
                        : "font-medium text-white/85"
                  )}
                >
                  {day}
                </span>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ClockWidget() {
  const hands = useClockHands();

  return (
    <div
      className={cn(WIDGET_SHELL_CLASS, "items-center justify-center p-2.5")}
      style={WIDGET_SHADOW_STYLE}
      aria-label="Clock"
    >
      <svg viewBox="0 0 140 140" className="h-full w-full">
        <circle
          cx="70"
          cy="70"
          r="67"
          fill="#161618"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />

        {CLOCK_TICKS.map((tick) => (
          <line
            key={tick.index}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            stroke={tick.isHour ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.16)"}
            strokeWidth={tick.isHour ? 1.4 : 0.9}
            strokeLinecap="round"
          />
        ))}

        {CLOCK_NUMERALS.map((item) => (
          <text
            key={item.value}
            x={item.x}
            y={item.y}
            textAnchor="middle"
            dominantBaseline="central"
            fill="rgba(255,255,255,0.92)"
            fontSize="12.5"
            fontWeight="600"
          >
            {item.value}
          </text>
        ))}

        {hands && (
          <>
            <g transform={`rotate(${hands.hourAngle} 70 70)`}>
              <line
                x1="70"
                y1="70"
                x2="70"
                y2="56"
                stroke="#ffffff"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <line
                x1="70"
                y1="57"
                x2="70"
                y2="37"
                stroke="#ffffff"
                strokeWidth="4.6"
                strokeLinecap="round"
              />
            </g>

            <g transform={`rotate(${hands.minuteAngle} 70 70)`}>
              <line
                x1="70"
                y1="70"
                x2="70"
                y2="56"
                stroke="#ffffff"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <line
                x1="70"
                y1="57"
                x2="70"
                y2="19"
                stroke="#ffffff"
                strokeWidth="3.8"
                strokeLinecap="round"
              />
            </g>

            <g transform={`rotate(${hands.secondAngle} 70 70)`}>
              <line
                x1="70"
                y1="83"
                x2="70"
                y2="14"
                stroke="#ff9f0a"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </g>
          </>
        )}

        <circle cx="70" cy="70" r="3.8" fill="#ffffff" />
        <circle cx="70" cy="70" r="2.5" fill="#ff9f0a" />
        <circle cx="70" cy="70" r="1.1" fill="#161618" />
      </svg>
    </div>
  );
}

export function DesktopWidgets() {
  return (
    <div
      className="absolute right-6 top-5 z-10 flex gap-3"
      onClick={(event) => event.stopPropagation()}
    >
      <CalendarWidget />
      <ClockWidget />
    </div>
  );
}
