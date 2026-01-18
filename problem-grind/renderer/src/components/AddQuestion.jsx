import { useState } from "react";
import './AddQuestion.css';

export default function AddQuestion({ onAdd }) {
  const [title, setTitle] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");
  const [topic, setTopic] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() && topic.trim()) {
      onAdd({ title, difficulty, topic });
      setTitle("");
      setTopic("");
      setDifficulty("Easy");
    }
  };

  return (
    <div className="add-question-card">
      <div className="add-question-header">
        <div className="header-text">
          <h2 className="add-section-title">New Problem</h2>
          <p className="add-section-subtitle">Expand your collection</p>
        </div>
        <div className="add-question-hero-icon">
           <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="add-question-form">
        <div className="input-row">
          <div className="input-group main-input">
            <input
              type="text"
              placeholder="Question Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="form-input"
            />
            <div className="input-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
              </svg>
            </div>
          </div>
          
          <div className="difficulty-selector">
            {["Easy", "Medium", "Hard"].map((level) => (
              <button
                key={level}
                type="button"
                className={`difficulty-btn ${difficulty === level ? 'active' : ''} ${level.toLowerCase()}`}
                onClick={() => setDifficulty(level)}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div className="input-row">
          <div className="input-group">
            <input
              type="text"
              placeholder="Topic (e.g., Array, Tree)"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              required
              className="form-input"
            />
             <div className="input-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
                <line x1="7" y1="7" x2="7.01" y2="7"></line>
              </svg>
            </div>
          </div>

          <button 
            type="submit"
            className="form-submit"
          >
            <span className="submit-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </span>
            Add Question
          </button>
        </div>
      </form>
    </div>
  );
}
