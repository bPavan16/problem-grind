import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import './CalendarView.css';

export default function CalendarView({ data, compact = false }) {
  const [value, setValue] = useState(new Date());
  const solvedMap = {};
  data.forEach((item) => {
    solvedMap[item.solved_date] = item.count;
  });
  
  const tileClassName = ({ date, view }) => {
    if (view === "month") {
      const dateStr = date.toISOString().split("T")[0];
      if (solvedMap[dateStr]) {
        return "solved-day";
      }
    }
    return null;
  };
  
  return (
    <div className={`calendar-container ${compact ? 'compact' : ''}`}>
      <h2 className="calendar-header">
        <span className="calendar-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
        </span>
        <span>Progress Calendar</span>
      </h2>
      {!compact && (
        <p className="calendar-subtitle">
          Track your daily problem-solving streak! 
          <span className="flame-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="orange" stroke="orange" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.1.2-2.2.6-3.3a7 7 0 0 0 2.9 2.8z"></path>
            </svg>
          </span>
        </p>
      )}
      <div className="calendar-wrapper">
        <Calendar
          onChange={setValue}
          value={value}
          tileClassName={tileClassName}
          nextLabel={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          }
          prevLabel={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
          }
          next2Label={null}
          prev2Label={null}
        />
      </div>
      <div className="calendar-legend">
        <div className="legend-item">
          <div className="legend-dot"></div>
          <span className="legend-label">Solved Days</span>
        </div>
      </div>
    </div>
  );
}
