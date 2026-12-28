import type {
  WorkforceCalendarData,
  WorkforceCalendarEvent,
  WorkforceEventKind,
} from "./calendar-types";

const DAY_MINUTES = 24 * 60;

export function addDays(date: string, amount: number) {
  return new Date(Date.parse(`${date}T00:00:00Z`) + amount * 86400000).toISOString().slice(0, 10);
}

export function datesBetween(from: string, to: string) {
  const dates: string[] = [];
  for (let date = from; date <= to; date = addDays(date, 1)) dates.push(date);
  return dates;
}

export function zonedNow(instant: Date, timeZone: string) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(instant)
      .map((part) => [part.type, part.value]),
  );
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

export function formatMinutes(minutes: number) {
  const hour = Math.floor(minutes / 60) % 24;
  const minute = String(minutes % 60).padStart(2, "0");
  return `${hour % 12 || 12}:${minute} ${hour < 12 ? "AM" : "PM"}`;
}

const clockMinutes = (time: string) => {
  const [hour, minute] = time.split(":").map(Number);
  return (hour ?? 0) * 60 + (minute ?? 0);
};

const titleCase = (value: string) =>
  value.charAt(0) + value.slice(1).toLowerCase().replaceAll("_", " ");

export function buildCalendarEvents(
  data: WorkforceCalendarData,
  dates: string[],
  employeeId: string,
): WorkforceCalendarEvent[] {
  const names = new Map(data.employees.map((employee) => [employee.id, employee.name]));
  const nameOf = (id: string) => names.get(id) ?? "Employee";
  const visible = <T extends { employeeId: string }>(rows: T[]) =>
    rows.filter((row) => !employeeId || row.employeeId === employeeId);
  const leave = visible(data.leave);

  return dates.flatMap((date) => {
    const holidays = data.holidays.filter((row) => row.date.slice(0, 10) === date);
    const onLeave = leave.filter(
      (row) => row.startDate.slice(0, 10) <= date && row.endDate.slice(0, 10) >= date,
    );
    const events: WorkforceCalendarEvent[] = [
      ...holidays.map((row) => ({
        id: `holiday-${row.id}-${date}`,
        kind: "holiday" as WorkforceEventKind,
        date,
        title: row.name,
        subtitle: "Holiday",
      })),
      ...onLeave.map((row) => ({
        id: `leave-${row.id}-${date}`,
        kind: "leave" as WorkforceEventKind,
        date,
        title: nameOf(row.employeeId),
        subtitle: row.status === "APPROVED" ? "Approved leave" : "Pending leave",
      })),
      ...visible(data.overtime)
        .filter((row) => row.workDate.slice(0, 10) === date)
        .map((row) => ({
          id: `overtime-${row.id}`,
          kind: "overtime" as WorkforceEventKind,
          date,
          title: nameOf(row.employeeId),
          subtitle: "Approved overtime",
        })),
      ...visible(data.attendance)
        .filter((row) => row.workDate.slice(0, 10) === date)
        .map((row) => {
          const start = row.checkInAt
            ? zonedNow(new Date(row.checkInAt), data.timezone).minutes
            : undefined;
          const checkOut = row.checkOutAt
            ? zonedNow(new Date(row.checkOutAt), data.timezone).minutes
            : undefined;
          return {
            id: `attendance-${row.id}`,
            kind: "attendance" as WorkforceEventKind,
            date,
            title: nameOf(row.employeeId),
            subtitle: titleCase(row.status),
            start,
            end:
              start === undefined
                ? undefined
                : checkOut === undefined
                  ? Math.min(start + 60, DAY_MINUTES)
                  : checkOut > start
                    ? checkOut
                    : DAY_MINUTES,
          };
        }),
    ];

    if (holidays.some((row) => !row.durationMinutes)) return events;

    const weekday = new Date(`${date}T00:00:00Z`).getUTCDay() || 7;
    const away = new Set(
      onLeave.filter((row) => row.status === "APPROVED").map((row) => row.employeeId),
    );
    const shifts = new Map<
      string,
      { name: string; start: number; end: number; people: string[] }
    >();
    for (const row of visible(data.schedules)) {
      if (
        !row.isActive ||
        away.has(row.employeeId) ||
        row.effectiveFrom.slice(0, 10) > date ||
        (row.effectiveTo && row.effectiveTo.slice(0, 10) < date) ||
        !(JSON.parse(row.workdays) as number[]).includes(weekday)
      )
        continue;
      const start = clockMinutes(row.scheduledStartTime);
      const end = clockMinutes(row.scheduledEndTime);
      const key = `${row.name}-${start}-${end}`;
      const shift = shifts.get(key) ?? {
        name: row.name,
        start,
        end: end > start ? end : DAY_MINUTES,
        people: [],
      };
      shift.people.push(nameOf(row.employeeId));
      shifts.set(key, shift);
    }
    for (const [key, shift] of shifts)
      events.push({
        id: `shift-${key}-${date}`,
        kind: "shift",
        date,
        title: shift.name,
        subtitle: shift.people.length === 1 ? shift.people[0]! : `${shift.people.length} people`,
        start: shift.start,
        end: shift.end,
      });
    return events;
  });
}

export function arrangeLanes<T extends { start: number; end: number }>(events: T[]) {
  const sorted = [...events].sort((a, b) => a.start - b.start || b.end - a.end);
  const arranged: Array<T & { lane: number; lanes: number }> = [];
  let cluster: Array<T & { lane: number; lanes: number }> = [];
  let laneEnds: number[] = [];
  const closeCluster = () => {
    for (const event of cluster) event.lanes = laneEnds.length;
    arranged.push(...cluster);
    cluster = [];
    laneEnds = [];
  };
  for (const event of sorted) {
    if (laneEnds.length && laneEnds.every((end) => end <= event.start)) closeCluster();
    const free = laneEnds.findIndex((end) => end <= event.start);
    const lane = free === -1 ? laneEnds.length : free;
    laneEnds[lane] = event.end;
    cluster.push({ ...event, lane, lanes: 1 });
  }
  closeCluster();
  return arranged;
}
