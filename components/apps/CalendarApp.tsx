"use client";

import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useToday } from "@/hooks/use-today";
import { cn } from "@/lib/cn";
import { useWindowManager } from "@/providers/window-manager";

type CalendarCategoryId = "holidays" | "personal";

interface CalendarEvent {
  id: string;
  title: string;
  time: string;
  category: CalendarCategoryId;
}

interface DayCell {
  key: string;
  year: number;
  month: number;
  day: number;
  inCurrentMonth: boolean;
  isWeekend: boolean;
  shortMonth: string;
}

const WEEKDAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const WEEKDAYS_MINI = ["S", "M", "T", "W", "T", "F", "S"];
const MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const CATEGORIES: Array<{
  id: CalendarCategoryId;
  label: string;
  dotClass: string;
  pillClass: string;
  checkClass: string;
}> = [
  {
    id: "holidays",
    label: "Vietnam Holidays",
    dotClass: "bg-emerald-500",
    pillClass:
      "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300",
    checkClass: "bg-emerald-500 border-emerald-500",
  },
  {
    id: "personal",
    label: "Personal",
    dotClass: "bg-blue-500",
    pillClass:
      "bg-blue-500/15 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
    checkClass: "bg-blue-500 border-blue-500",
  },
];

const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((category) => [category.id, category])
) as Record<CalendarCategoryId, (typeof CATEGORIES)[number]>;

function dateKey(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function buildMonthGrid(year: number, month: number): DayCell[] {
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDate = new Date(year, month, 0);
  const prevYear = prevMonthDate.getFullYear();
  const prevMonth = prevMonthDate.getMonth();
  const prevMonthDays = prevMonthDate.getDate();

  const nextMonthDate = new Date(year, month + 1, 1);
  const nextYear = nextMonthDate.getFullYear();
  const nextMonth = nextMonthDate.getMonth();

  const cells: DayCell[] = [];

  for (let i = firstDayOfWeek - 1; i >= 0; i -= 1) {
    const day = prevMonthDays - i;
    const col = cells.length % 7;
    cells.push({
      key: dateKey(prevYear, prevMonth, day),
      year: prevYear,
      month: prevMonth,
      day,
      inCurrentMonth: false,
      isWeekend: col === 0 || col === 6,
      shortMonth: MONTHS_SHORT[prevMonth],
    });
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const col = cells.length % 7;
    cells.push({
      key: dateKey(year, month, day),
      year,
      month,
      day,
      inCurrentMonth: true,
      isWeekend: col === 0 || col === 6,
      shortMonth: MONTHS_SHORT[month],
    });
  }

  let nextDay = 1;
  while (cells.length < 42) {
    const col = cells.length % 7;
    cells.push({
      key: dateKey(nextYear, nextMonth, nextDay),
      year: nextYear,
      month: nextMonth,
      day: nextDay,
      inCurrentMonth: false,
      isWeekend: col === 0 || col === 6,
      shortMonth: MONTHS_SHORT[nextMonth],
    });
    nextDay += 1;
  }

  return cells;
}

const FIXED_HOLIDAYS: Record<string, string> = {
  "01-01": "New Year's Day",
  "04-30": "Reunification Day",
  "05-01": "International Labor Day",
  "09-02": "National Day",
  "12-25": "Christmas Day",
};

function getEventsForDate(year: number, month: number, day: number): CalendarEvent[] {
  const mmdd = `${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const holiday = FIXED_HOLIDAYS[mmdd];
  if (!holiday) return [];

  return [
    {
      id: `${year}-${mmdd}`,
      title: holiday,
      time: "All day",
      category: "holidays",
    },
  ];
}

export function CalendarApp() {
  const today = useToday();
  const { openWindow } = useWindowManager();
  const [viewOffset, setViewOffset] = useState<{ year: number; month: number } | null>(
    null
  );
  const [selectedDate, setSelectedDate] = useState<{
    year: number;
    month: number;
    day: number;
  } | null>(null);
  const [visibleCategories, setVisibleCategories] = useState<
    Record<CalendarCategoryId, boolean>
  >({
    holidays: true,
    personal: true,
  });

  const activeYear = viewOffset?.year ?? today?.year ?? 2026;
  const activeMonth = viewOffset?.month ?? today?.month ?? 0;

  const activeSelected = selectedDate ?? {
    year: today?.year ?? activeYear,
    month: today?.month ?? activeMonth,
    day: today?.today ?? 1,
  };

  const todayKey = today ? dateKey(today.year, today.month, today.today) : "";
  const selectedKey = dateKey(
    activeSelected.year,
    activeSelected.month,
    activeSelected.day
  );

  const cells = useMemo(
    () => buildMonthGrid(activeYear, activeMonth),
    [activeYear, activeMonth]
  );

  const monthLabel = useMemo(
    () =>
      new Date(activeYear, activeMonth, 1).toLocaleDateString("en-US", {
        month: "long",
      }),
    [activeYear, activeMonth]
  );

  const selectedDateLabel = useMemo(
    () =>
      new Date(
        activeSelected.year,
        activeSelected.month,
        activeSelected.day
      ).toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      }),
    [activeSelected.year, activeSelected.month, activeSelected.day]
  );

  const selectedEvents = useMemo(
    () =>
      getEventsForDate(
        activeSelected.year,
        activeSelected.month,
        activeSelected.day
      ).filter((event) => visibleCategories[event.category]),
    [
      activeSelected.year,
      activeSelected.month,
      activeSelected.day,
      visibleCategories,
    ]
  );

  const shiftMonth = (delta: number) => {
    const next = new Date(activeYear, activeMonth + delta, 1);
    setViewOffset({ year: next.getFullYear(), month: next.getMonth() });
  };

  const jumpToToday = () => {
    if (!today) return;
    setViewOffset({ year: today.year, month: today.month });
    setSelectedDate({ year: today.year, month: today.month, day: today.today });
  };

  const handleSelectCell = (cell: DayCell) => {
    setSelectedDate({ year: cell.year, month: cell.month, day: cell.day });
    if (!cell.inCurrentMonth) {
      setViewOffset({ year: cell.year, month: cell.month });
    }
  };

  const toggleCategory = (id: CalendarCategoryId) => {
    setVisibleCategories((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex h-full bg-white text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100">
      <aside className="hidden w-56 shrink-0 flex-col border-r border-black/5 bg-black/[0.02] p-3.5 md:flex dark:border-white/10 dark:bg-white/[0.02]">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-semibold text-neutral-800 dark:text-neutral-100">
            {MONTHS_SHORT[activeMonth]} {activeYear}
          </span>
          <div className="flex items-center gap-0.5">
            <button
              type="button"
              aria-label="Previous month"
              onClick={() => shiftMonth(-1)}
              className="rounded p-0.5 text-neutral-500 transition hover:bg-black/5 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => shiftMonth(1)}
              className="rounded p-0.5 text-neutral-500 transition hover:bg-black/5 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-2 grid grid-cols-7 text-center text-[10px] font-medium text-neutral-400">
          {WEEKDAYS_MINI.map((day, index) => (
            <span key={index} className="py-0.5">
              {day}
            </span>
          ))}
        </div>

        <div className="mt-0.5 grid grid-cols-7 gap-y-0.5 text-center">
          {cells.map((cell) => {
            const isToday = cell.key === todayKey;
            const isSelected = cell.key === selectedKey;
            return (
              <button
                key={cell.key}
                type="button"
                onClick={() => handleSelectCell(cell)}
                className="flex items-center justify-center py-0.5"
              >
                <span
                  className={cn(
                    "flex h-5 w-5 items-center justify-center rounded-full text-[10.5px] tabular-nums transition",
                    isToday
                      ? "bg-[#ff3b30] font-semibold text-white dark:bg-[#ff453a]"
                      : isSelected
                        ? "bg-neutral-900 font-semibold text-white dark:bg-white dark:text-neutral-900"
                        : cell.inCurrentMonth
                          ? "text-neutral-700 hover:bg-black/5 dark:text-neutral-200 dark:hover:bg-white/10"
                          : "text-neutral-300 dark:text-neutral-600"
                  )}
                >
                  {cell.day}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 border-t border-black/5 pt-3.5 dark:border-white/10">
          <p className="px-1 text-[10.5px] font-semibold uppercase tracking-wider text-neutral-400">
            Calendars
          </p>
          <div className="mt-2 space-y-1">
            {CATEGORIES.map((category) => {
              const checked = visibleCategories[category.id];
              return (
                <button
                  key={category.id}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => toggleCategory(category.id)}
                  className="flex w-full items-center gap-2 rounded-md px-1.5 py-1 text-left text-xs text-neutral-700 transition hover:bg-black/5 dark:text-neutral-300 dark:hover:bg-white/5"
                >
                  <span
                    className={cn(
                      "flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[4px] border transition",
                      checked
                        ? category.checkClass
                        : "border-neutral-300 bg-transparent dark:border-neutral-600"
                    )}
                  >
                    {checked && (
                      <Check
                        className="h-2.5 w-2.5 text-white"
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                    )}
                  </span>
                  <span className="truncate">{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-auto border-t border-black/5 pt-3 dark:border-white/10">
          <p className="text-[10.5px] font-semibold uppercase tracking-wider text-neutral-400">
            {selectedDateLabel}
          </p>
          {selectedEvents.length === 0 ? (
            <p className="mt-1.5 text-xs text-neutral-400">No events scheduled</p>
          ) : (
            <ul className="mt-1.5 space-y-1.5">
              {selectedEvents.map((event) => (
                <li key={event.id} className="flex items-start gap-2 text-xs">
                  <span
                    className={cn(
                      "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full",
                      CATEGORY_MAP[event.category].dotClass
                    )}
                  />
                  <div className="min-w-0">
                    <p className="truncate font-medium text-neutral-800 dark:text-neutral-100">
                      {event.title}
                    </p>
                    <p className="text-[11px] text-neutral-400">{event.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <button
            type="button"
            onClick={() => openWindow("contact")}
            className="mt-3 flex w-full items-center justify-between rounded-lg border border-black/10 bg-white px-2.5 py-1.5 text-xs font-medium text-neutral-700 transition hover:bg-neutral-50 dark:border-white/10 dark:bg-white/[0.06] dark:text-neutral-200 dark:hover:bg-white/10"
          >
            <span>Book a chat</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" />
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex shrink-0 items-center justify-between gap-3 px-4 py-3 sm:px-5">
          <h1 className="text-lg tracking-tight text-neutral-900 sm:text-xl dark:text-neutral-50">
            <span className="font-bold">{monthLabel}</span>{" "}
            <span className="font-normal text-neutral-400">{activeYear}</span>
          </h1>

          <div className="inline-flex items-center divide-x divide-black/10 overflow-hidden rounded-lg border border-black/10 bg-black/[0.02] text-xs dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.04]">
            <button
              type="button"
              aria-label="Previous month"
              onClick={() => shiftMonth(-1)}
              className="px-2 py-1 text-neutral-600 transition hover:bg-black/5 dark:text-neutral-300 dark:hover:bg-white/10"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={jumpToToday}
              className="px-2.5 py-1 font-medium text-neutral-700 transition hover:bg-black/5 dark:text-neutral-200 dark:hover:bg-white/10"
            >
              Today
            </button>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => shiftMonth(1)}
              className="px-2 py-1 text-neutral-600 transition hover:bg-black/5 dark:text-neutral-300 dark:hover:bg-white/10"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="grid shrink-0 grid-cols-7 border-b border-black/10 px-0 text-right text-[11px] font-medium dark:border-white/10">
          {WEEKDAYS_SHORT.map((day, index) => (
            <div
              key={day}
              className={cn(
                "px-2 pb-1.5",
                index === 0 || index === 6
                  ? "text-neutral-400 dark:text-neutral-500"
                  : "text-neutral-600 dark:text-neutral-300"
              )}
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-7 grid-rows-6">
          {cells.map((cell) => {
            const isToday = cell.key === todayKey;
            const isSelected = cell.key === selectedKey;
            const dayEvents = getEventsForDate(
              cell.year,
              cell.month,
              cell.day
            ).filter((event) => visibleCategories[event.category]);

            return (
              <button
                key={cell.key}
                type="button"
                onClick={() => handleSelectCell(cell)}
                className={cn(
                  "flex min-w-0 flex-col border-b border-r border-black/[0.06] p-1 text-left transition last:border-r-0 sm:p-1.5 dark:border-white/[0.07]",
                  cell.isWeekend && "bg-black/[0.015] dark:bg-white/[0.018]",
                  isSelected && "bg-blue-500/[0.06] dark:bg-blue-500/[0.1]"
                )}
              >
                <div className="flex w-full items-center justify-end gap-1">
                  {cell.day === 1 && !isToday && (
                    <span className="hidden text-[10px] font-medium text-neutral-400 sm:inline">
                      {cell.shortMonth}
                    </span>
                  )}
                  <span
                    className={cn(
                      "flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] tabular-nums",
                      isToday
                        ? "bg-[#ff3b30] font-semibold text-white dark:bg-[#ff453a]"
                        : isSelected
                          ? "bg-neutral-900 font-semibold text-white dark:bg-white dark:text-neutral-900"
                          : cell.inCurrentMonth
                            ? cell.isWeekend
                              ? "text-neutral-400 dark:text-neutral-500"
                              : "text-neutral-800 dark:text-neutral-200"
                            : "text-neutral-300 dark:text-neutral-600"
                    )}
                  >
                    {cell.day}
                  </span>
                </div>

                {dayEvents.length > 0 && (
                  <div className="mt-1 hidden w-full space-y-0.5 sm:block">
                    {dayEvents.slice(0, 2).map((event) => (
                      <div
                        key={event.id}
                        className={cn(
                          "truncate rounded px-1.5 py-0.5 text-[10px] font-medium leading-tight",
                          CATEGORY_MAP[event.category].pillClass
                        )}
                      >
                        {event.title}
                      </div>
                    ))}
                  </div>
                )}

                {dayEvents.length > 0 && (
                  <div className="mt-auto flex justify-center gap-1 pb-0.5 sm:hidden">
                    {dayEvents.slice(0, 3).map((event) => (
                      <span
                        key={event.id}
                        className={cn(
                          "h-1.5 w-1.5 rounded-full",
                          CATEGORY_MAP[event.category].dotClass
                        )}
                      />
                    ))}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="shrink-0 border-t border-black/10 bg-black/[0.02] px-4 py-3 md:hidden dark:border-white/10 dark:bg-white/[0.02]">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-100">
              {selectedDateLabel}
            </p>
            <button
              type="button"
              onClick={() => openWindow("contact")}
              className="text-xs font-medium text-blue-500"
            >
              Book a chat
            </button>
          </div>
          {selectedEvents.length === 0 ? (
            <p className="mt-1 text-xs text-neutral-400">No events scheduled</p>
          ) : (
            <div className="mt-1.5 space-y-1">
              {selectedEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex items-center justify-between gap-2 text-xs"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span
                      className={cn(
                        "h-1.5 w-1.5 shrink-0 rounded-full",
                        CATEGORY_MAP[event.category].dotClass
                      )}
                    />
                    <span className="truncate text-neutral-700 dark:text-neutral-200">
                      {event.title}
                    </span>
                  </span>
                  <span className="shrink-0 text-[11px] text-neutral-400">
                    {event.time}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
