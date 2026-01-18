import './RightSidebar.css';
import CalendarView from "./CalendarView";

export default function RightSidebar({ calendarData, isOpen, dailyGoal = 3, completedToday = 0 }) {
  const percent = Math.min(100, Math.round((completedToday / dailyGoal) * 100));
  const isGoalMet = completedToday >= dailyGoal;

  return (
    <div className={`right-sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="right-sidebar-content">

        <CalendarView data={calendarData} compact={true} />
        
        <div className={`goal-card ${isGoalMet ? 'goal-met' : ''}`}>
          <div className="goal-header-wrapper">
            <h3 className="goal-header">
              <span className="goal-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <circle cx="12" cy="12" r="6"></circle>
                  <circle cx="12" cy="12" r="2"></circle>
                </svg>
              </span>
              <span>Daily Goal</span>
            </h3>
            <br />
          
          </div>

          <div className='goal-badge-row'>
              <span className={`goal-badge ${isGoalMet ? 'completed' : ''}`}>
              {isGoalMet ? 'Completed' : 'In Progress'}
            </span>
          </div>

          <div className="goal-stats">
            <div className="goal-row">
              <span className="goal-label">Target</span>
              <span className="goal-value">{dailyGoal} problems</span>
            </div>
            <div className="goal-row">
              <span className="goal-label">Completed</span>
              <span className="goal-value highlight">{completedToday} / {dailyGoal}</span>
            </div>
          </div>
          
          <div className="goal-progress-container">
            <div className="goal-progress">
              <div 
                className="goal-progress-bar" 
                style={{ width: `${Math.max(5, percent)}%` }} /* Min width for visibility */
              >
                <div className="progress-glow"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
