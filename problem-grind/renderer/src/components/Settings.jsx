import { useState } from 'react';
import './Settings.css';

export default function Settings({ currentUsername, currentDailyTarget, onSave }) {
  const [username, setUsername] = useState(currentUsername);
  const [dailyTarget, setDailyTarget] = useState(currentDailyTarget);
  const [isSaved, setIsSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(username, parseInt(dailyTarget, 10));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="settings-container">
      <div className="settings-header">
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">Customize your experience</p>
      </div>

      <div className="settings-card">
        <form onSubmit={handleSubmit} className="settings-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <div className="input-field-wrapper">
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your name"
                className="settings-input"
              />
              <div className="input-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </div>
            </div>
            <span className="input-hint">Display name shown in the sidebar.</span>
          </div>

          <div className="form-group">
            <label htmlFor="dailyTarget">Daily Problem Goal</label>
            <div className="input-field-wrapper">
              <input
                type="number"
                id="dailyTarget"
                min="1"
                max="50"
                value={dailyTarget}
                onChange={(e) => setDailyTarget(e.target.value)}
                className="settings-input"
              />
               <div className="input-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="16" x2="12" y2="12"></line>
                  <line x1="12" y1="8" x2="12.01" y2="8"></line>
                </svg>
              </div>
            </div>
            <span className="input-hint">The number of problems you aim to solve each day.</span>
          </div>

          <button type="submit" className={`save-button ${isSaved ? 'success' : ''}`}>
            {isSaved ? (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                Saved!
              </>
            ) : (
              <>
                Save Changes
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
