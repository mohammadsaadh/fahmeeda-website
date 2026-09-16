import { useMemo, useState } from 'react';
import { CALENDLY_URL } from '../data/siteConfig';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const DAY_HEADERS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function startOfDay(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

/**
 * CustomCalendar
 *
 * A month-grid date picker that does NOT know Calendly's real availability.
 * It never shows fake time slots or fake "spots remaining" — it simply lets
 * the visitor pick a date using normal calendar UX (past dates disabled,
 * weekends visually distinguished but still selectable) and then opens
 * Calendly in a new tab, where actual availability is determined.
 */
export default function CustomCalendar() {
  const today = useMemo(() => startOfDay(new Date()), []);
  const [viewedDate, setViewedDate] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selected, setSelected] = useState(null);

  const year = viewedDate.getFullYear();
  const month = viewedDate.getMonth();

  const cells = useMemo(() => {
    const firstDayOffset = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const list = [];

    for (let i = 0; i < firstDayOffset; i++) {
      list.push({ key: `empty-${i}`, empty: true });
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(year, month, d);
      const isPast = date < today;
      const isToday = date.getTime() === today.getTime();
      const isWeekend = date.getDay() === 0 || date.getDay() === 6;
      list.push({
        key: `day-${d}`,
        day: d,
        date,
        isPast,
        isToday,
        isWeekend,
      });
    }

    return list;
  }, [year, month, today]);

  const goPrevMonth = () => {
    setViewedDate(new Date(year, month - 1, 1));
  };

  const goNextMonth = () => {
    setViewedDate(new Date(year, month + 1, 1));
  };

  // Don't let people navigate to months entirely in the past.
  const isPrevDisabled = year === today.getFullYear() && month === today.getMonth();

  const handleSelectDate = (cell) => {
    if (cell.empty || cell.isPast) return;
    setSelected(cell.date.getTime());
    window.open(CALENDLY_URL, '_blank', 'noopener,noreferrer');
  };

  const formattedSelected = selected
    ? new Date(selected).toLocaleDateString(undefined, {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : null;

  return (
    <div className="calendar-placeholder">
      <div className="cal-header">
        <span className="cal-month" aria-live="polite">
          {MONTHS[month]} {year}
        </span>
        <div className="cal-nav">
          <button
            type="button"
            className="cal-prev"
            aria-label="Previous month"
            onClick={goPrevMonth}
            disabled={isPrevDisabled}
          >
            ‹
          </button>
          <button type="button" className="cal-next" aria-label="Next month" onClick={goNextMonth}>
            ›
          </button>
        </div>
      </div>

      <div className="cal-grid" role="grid" aria-label={`Calendar for ${MONTHS[month]} ${year}`}>
        {DAY_HEADERS.map((d) => (
          <div className="cal-day-header" key={d} role="columnheader">
            {d}
          </div>
        ))}

        {cells.map((cell) => {
          if (cell.empty) {
            return <div className="cal-day empty" key={cell.key} aria-hidden="true" />;
          }

          const classes = ['cal-day'];
          if (cell.isPast) classes.push('disabled');
          if (cell.isToday) classes.push('today');
          if (cell.isWeekend) classes.push('weekend');
          if (selected === cell.date.getTime()) classes.push('selected');

          const label = cell.date.toLocaleDateString(undefined, {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
          });

          return (
            <button
              type="button"
              key={cell.key}
              className={classes.join(' ')}
              disabled={cell.isPast}
              aria-label={cell.isPast ? `${label}, unavailable` : `Select ${label} and continue to booking`}
              aria-pressed={selected === cell.date.getTime()}
              onClick={() => handleSelectDate(cell)}
            >
              {cell.day}
            </button>
          );
        })}
      </div>

      <p className="cal-helper-text" role="status">
        {formattedSelected
          ? `You selected ${formattedSelected}. Opening Calendly in a new tab to confirm a time…`
          : 'Select a date to continue to booking. You\u2019ll choose your exact time on Calendly, where real-time availability is shown.'}
      </p>
    </div>
  );
}
