import { arrangeLanes, formatMinutes } from "../calendar-events";
import type { WorkforceCalendarEvent } from "../calendar-types";

const HOUR_HEIGHT = 56;
const MIN_EVENT_MINUTES = 40;

export function WorkforceWeekView({
  dates,
  events,
  now,
}: {
  dates: string[];
  events: WorkforceCalendarEvent[];
  now: { date: string; minutes: number };
}) {
  const timed = events.flatMap((event) =>
    event.start === undefined || event.end === undefined
      ? []
      : [
          {
            ...event,
            start: event.start,
            end: Math.max(event.end, event.start + MIN_EVENT_MINUTES),
          },
        ],
  );
  const firstHour = Math.min(8, ...timed.map((event) => Math.floor(event.start / 60)));
  const lastHour = Math.min(24, Math.max(18, ...timed.map((event) => Math.ceil(event.end / 60))));
  const hours = Array.from({ length: lastHour - firstHour }, (_, index) => firstHour + index);
  const offset = (minutes: number) => ((minutes - firstHour * 60) / 60) * HOUR_HEIGHT;
  const showNow =
    dates.includes(now.date) && now.minutes >= firstHour * 60 && now.minutes <= lastHour * 60;

  return (
    <div className="wf-week">
      <div className="wf-week-row wf-week-days">
        <span />
        {dates.map((date) => {
          const day = new Date(`${date}T00:00:00Z`);
          return (
            <span key={date} className={date === now.date ? "is-today" : undefined}>
              {day.toLocaleDateString(undefined, { weekday: "short", timeZone: "UTC" })}
              <b>{day.getUTCDate()}</b>
            </span>
          );
        })}
      </div>
      <div className="wf-week-row wf-week-all-day">
        <span>All day</span>
        {dates.map((date) => (
          <div key={date}>
            {events
              .filter((event) => event.date === date && event.start === undefined)
              .map((event) => (
                <article className={`wf-event ${event.kind}`} key={event.id}>
                  <strong>{event.title}</strong>
                  <small>{event.subtitle}</small>
                </article>
              ))}
          </div>
        ))}
      </div>
      <div className="wf-week-scroll">
        <div className="wf-week-row" style={{ height: hours.length * HOUR_HEIGHT }}>
          <div className="wf-week-hours">
            {hours.map((hour) => (
              <span key={hour} style={{ height: HOUR_HEIGHT }}>
                {formatMinutes(hour * 60).replace(":00", "")}
              </span>
            ))}
          </div>
          {dates.map((date) => (
            <div
              className="wf-week-column"
              key={date}
              style={{ backgroundSize: `100% ${HOUR_HEIGHT}px` }}
            >
              {arrangeLanes(timed.filter((event) => event.date === date)).map((event) => (
                <article
                  className={`wf-event wf-event-timed ${event.kind}`}
                  key={event.id}
                  title={`${event.title} · ${event.subtitle} · ${formatMinutes(event.start)}`}
                  style={{
                    top: offset(event.start) + 2,
                    height: offset(event.end) - offset(event.start) - 4,
                    left: `calc(${(event.lane / event.lanes) * 100}% + 3px)`,
                    width: `calc(${100 / event.lanes}% - 6px)`,
                  }}
                >
                  <strong>{event.title}</strong>
                  <small>{formatMinutes(event.start)}</small>
                  <small>{event.subtitle}</small>
                </article>
              ))}
            </div>
          ))}
          {showNow && (
            <div className="wf-now" style={{ top: offset(now.minutes) }}>
              <span>{formatMinutes(now.minutes)}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
