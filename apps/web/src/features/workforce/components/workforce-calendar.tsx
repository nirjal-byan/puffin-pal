import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Plus, Settings } from "lucide-react";
import { Dropdown } from "@/components/ui/dropdown";
import { buildCalendarEvents, datesBetween, zonedNow } from "../calendar-events";
import type {
  WorkforceCalendarData,
  WorkforceCalendarView,
  WorkforceEventKind,
} from "../calendar-types";
import type { EmployeeOption } from "../types";
import { WorkforceMonthView } from "./workforce-month-view";
import { WorkforceWeekView } from "./workforce-week-view";

const FILTERS: { label: string; kinds: WorkforceEventKind[] }[] = [
  { label: "All events", kinds: ["shift", "attendance", "leave", "holiday", "overtime"] },
  { label: "Shifts", kinds: ["shift"] },
  { label: "Attendance", kinds: ["attendance"] },
  { label: "Time off", kinds: ["leave", "holiday"] },
  { label: "Overtime", kinds: ["overtime"] },
];

const formatDate = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString(undefined, { ...options, timeZone: "UTC" });

export function WorkforceCalendar({
  data,
  month,
  view,
  range,
  employees,
  employeeFilter,
  canConfigure,
  onEmployeeFilter,
  onView,
  onMonth,
  onOpenSettings,
  onAddHoliday,
  management,
}: {
  data: WorkforceCalendarData | null;
  month: Date;
  view: WorkforceCalendarView;
  range: { from: string; to: string };
  employees: EmployeeOption[];
  employeeFilter: string;
  canConfigure: boolean;
  onEmployeeFilter: (value: string) => void;
  onView: (value: WorkforceCalendarView) => void;
  onMonth: (value: Date) => void;
  onOpenSettings: () => void;
  onAddHoliday?: () => void;
  management?: ReactNode;
}) {
  const [filter, setFilter] = useState(FILTERS[0]!);
  const now = zonedNow(new Date(), data?.timezone ?? "UTC");
  const dates = datesBetween(range.from, range.to);
  const events = data
    ? buildCalendarEvents(data, dates, employeeFilter).filter((event) =>
        filter.kinds.includes(event.kind),
      )
    : [];
  const badge = dates.includes(now.date) ? now.date : range.from;
  const short = { month: "short", day: "numeric", year: "numeric" } as const;
  const move = (direction: -1 | 1) =>
    onMonth(
      new Date(
        view === "month"
          ? Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + direction, 1)
          : Date.UTC(
              month.getUTCFullYear(),
              month.getUTCMonth(),
              month.getUTCDate() + direction * 7,
            ),
      ),
    );

  return (
    <>
      <section className="wf-toolbar">
        <div>
          <h3>Workforce calendar</h3>
          <p className="muted">Times shown in {data?.timezone ?? "your organization timezone"}.</p>
        </div>
        <div className="wf-tabs" role="group" aria-label="Event type">
          {FILTERS.map((option) => (
            <button
              type="button"
              key={option.label}
              className={filter.label === option.label ? "active" : ""}
              aria-pressed={filter.label === option.label}
              onClick={() => setFilter(option)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="wf-employee-filter">
          <Dropdown
            name="calendarEmployee"
            label="Employee filter"
            value={employeeFilter}
            onChange={onEmployeeFilter}
            options={[
              { value: "", label: "All authorized employees" },
              ...employees.map((employee) => ({
                value: employee.id,
                label: `${employee.firstName} ${employee.lastName}`,
              })),
            ]}
          />
        </div>
      </section>

      <section className="panel wf-calendar">
        <header className="wf-header">
          <div className="wf-date-badge" aria-hidden="true">
            <span>{formatDate(badge, { month: "short" })}</span>
            <b>{Number(badge.slice(-2))}</b>
          </div>
          <div className="wf-period">
            <h3>
              {formatDate(month.toISOString().slice(0, 10), { month: "long", year: "numeric" })}
            </h3>
            <span>
              {formatDate(range.from, short)} – {formatDate(range.to, short)}
            </span>
          </div>
          <div className="wf-actions">
            <div className="wf-group">
              <button type="button" aria-label={`Previous ${view}`} onClick={() => move(-1)}>
                <ChevronLeft size={16} />
              </button>
              <button type="button" onClick={() => onMonth(new Date())}>
                Today
              </button>
              <button type="button" aria-label={`Next ${view}`} onClick={() => move(1)}>
                <ChevronRight size={16} />
              </button>
            </div>
            <div className="wf-group">
              {(["week", "month"] as const).map((option) => (
                <button
                  type="button"
                  key={option}
                  className={view === option ? "active" : ""}
                  aria-pressed={view === option}
                  onClick={() => onView(option)}
                >
                  {option === "week" ? "Week" : "Month"}
                </button>
              ))}
            </div>
            {canConfigure && (
              <button
                type="button"
                className="wf-icon-action"
                aria-label="Calendar settings"
                title="Calendar settings"
                onClick={onOpenSettings}
              >
                <Settings size={16} />
              </button>
            )}
            {onAddHoliday && (
              <button type="button" className="wf-primary" onClick={onAddHoliday}>
                <Plus size={16} /> Add holiday
              </button>
            )}
          </div>
        </header>
        {view === "week" ? (
          <WorkforceWeekView dates={dates} events={events} now={now} />
        ) : (
          <WorkforceMonthView
            dates={dates}
            events={events}
            today={now.date}
            onSelectDate={(date) => {
              onMonth(new Date(`${date}T00:00:00Z`));
              onView("week");
            }}
          />
        )}
      </section>
      {management}
    </>
  );
}
