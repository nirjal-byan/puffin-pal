import type { WorkforceCalendarEvent } from "../calendar-types";

const VISIBLE_EVENTS = 3;

export function WorkforceMonthView({
  dates,
  events,
  today,
  onSelectDate,
}: {
  dates: string[];
  events: WorkforceCalendarEvent[];
  today: string;
  onSelectDate: (date: string) => void;
}) {
  const leading = new Date(`${dates[0]}T00:00:00Z`).getUTCDay();
  return (
    <div className="wf-month">
      {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
        <span className="wf-month-weekday" key={day}>
          {day}
        </span>
      ))}
      {Array.from({ length: leading }, (_, index) => (
        <div className="wf-month-day" key={`empty-${index}`} />
      ))}
      {dates.map((date) => {
        const dayEvents = events.filter((event) => event.date === date);
        return (
          <div className={`wf-month-day ${date === today ? "is-today" : ""}`} key={date}>
            <button
              type="button"
              aria-label={`Open week of ${date}`}
              onClick={() => onSelectDate(date)}
            >
              {Number(date.slice(-2))}
            </button>
            {dayEvents.slice(0, VISIBLE_EVENTS).map((event) => (
              <article
                className={`wf-event ${event.kind}`}
                key={event.id}
                title={`${event.title} · ${event.subtitle}`}
              >
                <strong>{event.title}</strong>
              </article>
            ))}
            {dayEvents.length > VISIBLE_EVENTS && (
              <button type="button" className="wf-month-more" onClick={() => onSelectDate(date)}>
                +{dayEvents.length - VISIBLE_EVENTS} more
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
