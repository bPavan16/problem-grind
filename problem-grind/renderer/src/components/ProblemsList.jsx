import { useState } from "react";
import "./ProblemsList.css";

export default function ProblemsList({ topics, onToggle, onDelete, showHeader = true }) {
  const [expandedTopics, setExpandedTopics] = useState(new Set());

  // Calculate global stats
  const totalProblems = topics.reduce((acc, topic) => acc + topic.problems.length, 0);
  const totalSolved = topics.reduce((acc, topic) => acc + topic.problems.filter(p => p.solved).length, 0);
  const globalProgress = totalProblems > 0 ? (totalSolved / totalProblems) * 100 : 0;

  const toggleTopic = (typeId) => {
    const newExpanded = new Set(expandedTopics);
    if (newExpanded.has(typeId)) {
      newExpanded.delete(typeId);
    } else {
      newExpanded.add(typeId);
    }
    setExpandedTopics(newExpanded);
  };

  return (
    <div className="problems-list">
      {showHeader && (
        <div className="section-header">
          <div className="header-info">
            <h2 className="section-title">Study Plan</h2>
            <p className="section-subtitle">Master these patterns to ace your interviews</p>
          </div>
          
          <div className="header-stats-card">
            <div className="circular-progress">
              <svg viewBox="0 0 36 36" className="circular-chart">
                <path className="circle-bg"
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path className="circle"
                  strokeDasharray={`${globalProgress}, 100`}
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="percentage-text">
                {Math.round(globalProgress)}%
              </div>
            </div>
            <div className="stats-text">
              <span className="stats-big">{totalSolved}</span>
              <span className="stats-small">of {totalProblems} Solved</span>
            </div>
          </div>
        </div>
      )}

      {topics.map((topic) => {
        const isExpanded = expandedTopics.has(topic.typeId);
        const solvedCount = topic.problems.filter((p) => p.solved).length;
        const totalCount = topic.problems.length;
        const progress = totalCount > 0 ? (solvedCount / totalCount) * 100 : 0;

        return (
          <div key={topic.typeId} className="topic-card">
            <div
              className="topic-header"
              onClick={() => toggleTopic(topic.typeId)}
            >
              <div className="topic-header-content">
                <span className={`topic-icon ${isExpanded ? "expanded" : ""}`}>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9 18L15 12L9 6"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div className="topic-info-wrapper">
                   <h3 className="topic-title">{topic.topic}</h3>
                   <div className="topic-meta">
                      <span>{solvedCount} / {totalCount} completed</span>
                   </div>
                </div>
              </div>
              <div className="topic-progress-wrapper">
                <div className="topic-progress">
                  <div
                    className="topic-progress-bar"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <span className="topic-percentage">{Math.round(progress)}%</span>
              </div>
            </div>

            {isExpanded && (
              <div className="problems-container">
                {topic.problems.map((problem) => (
                  <div
                    key={problem.id}
                    className={`problem-item ${problem.solved ? "solved" : ""}`}
                  >
                    <div className="problem-left">
                      <div className="checkbox-wrapper">
                        <input
                          type="checkbox"
                          checked={!!problem.solved}
                          onChange={() => onToggle(problem)}
                          className="problem-checkbox"
                          id={`checkbox-${problem.id}`}
                        />
                        <label
                          htmlFor={`checkbox-${problem.id}`}
                          className="checkbox-custom"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                        </label>
                      </div>
                      <div className="problem-details">
                        <a
                          href={
                            problem.href
                              ? `https://leetcode.com/problems/${problem.href}`
                              : "#"
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="problem-title-link"
                          onClick={(e) => !problem.href && e.preventDefault()}
                        >
                          {problem.title}
                          {problem.href && (
                            <svg
                              className="external-link-icon"
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                              <polyline points="15 3 21 3 21 9"></polyline>
                              <line x1="10" y1="14" x2="21" y2="3"></line>
                            </svg>
                          )}
                        </a>
                      </div>
                    </div>
                    {onDelete && (
                      <button
                        className="problem-delete"
                        onClick={() => onDelete(problem.id)}
                        title="Delete problem"
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M3 6h18"></path>
                          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                        </svg>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
