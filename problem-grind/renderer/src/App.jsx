import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import RightSidebar from "./components/RightSidebar";
import ProblemsList from "./components/ProblemsList";
import AddQuestion from "./components/AddQuestion";
import Settings from "./components/Settings";

export default function App() {
  const [questions, setQuestions] = useState([]);
  const [calendarData, setCalendarData] = useState([]);
  const [activeView, setActiveView] = useState("problems");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isRightSidebarOpen, setIsRightSidebarOpen] = useState(false);

  // User Settings State
  const [username, setUsername] = useState("Pavan");
  const [dailyLimit, setDailyLimit] = useState(3);

  useEffect(() => {
    loadQuestions();
    loadCalendarData();
  }, []);

  const loadQuestions = async () => {
    const data = await window.api.getQuestions();
    setQuestions(data);
  };

  const loadCalendarData = async () => {
    const data = await window.api.getCalendarData();
    setCalendarData(data);
  };

  const toggleSolved = async (q) => {
    const newSolved = q.solved ? 0 : 1;
    const result = await window.api.toggleSolved({
      id: q.id,
      solved: newSolved
    });

    if (result.success) {
      setQuestions(prev =>
        prev.map(x => x.id === q.id ? { ...x, solved: newSolved } : x)
      );
      loadCalendarData();
    }
  };

  const addQuestion = async (newQuestion) => {
    const result = await window.api.addQuestion(newQuestion);
    if (result.success) {
      loadQuestions();
    }
  };

  const deleteQuestion = async (id) => {
    const result = await window.api.deleteQuestion({ id });
    if (result.success) {
      setQuestions(prev => prev.filter(q => q.id !== id));
      loadCalendarData();
    }
  };

  // Group questions by topic
  const groupedQuestions = questions.reduce((acc, question) => {
    const topic = question.topic || "Uncategorized";
    if (!acc[topic]) {
      acc[topic] = {
        typeId: Object.keys(acc).length + 1,
        topic: topic,
        problems: []
      };
    }
    acc[topic].problems.push(question);
    return acc;
  }, {});

  const topics = Object.values(groupedQuestions);

  const handleSaveSettings = (newUsername, newLimit) => {
    setUsername(newUsername);
    setDailyLimit(newLimit);
  };

  const getSolvedTodayCount = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;
    
    const entry = calendarData.find(d => d.solved_date === dateStr);
    return entry ? entry.count : 0;
  };

  return (
    <div className="app-container">
      <div className="mobile-header">
        <button className="mobile-menu-btn" onClick={() => setIsSidebarOpen(true)}>☰</button>
        <div className="mobile-logo">
          <span className="mobile-logo-icon">🎯</span>
          <span>LeetGrind</span>
        </div>
        <button className="mobile-menu-btn" onClick={() => setIsRightSidebarOpen(true)}>📅</button>
      </div>

      {(isSidebarOpen || isRightSidebarOpen) && (
        <div className="overlay" onClick={() => {
          setIsSidebarOpen(false);
          setIsRightSidebarOpen(false);
        }} />
      )}

      <Sidebar 
        activeView={activeView} 
        onViewChange={(view) => {
          setActiveView(view);
          setIsSidebarOpen(false);
        }}
        isOpen={isSidebarOpen}
        username={username}
      />
      
      <main className="main-content">
        {activeView === "problems" && (
          <ProblemsList 
            topics={topics}
            onToggle={toggleSolved}
            showHeader={true}
          />
        )}

        {activeView === "manage" && (
          <>
            <div className="section-header" style={{ marginBottom: '32px' }}>
              <div className="header-info">
                <h2 className="section-title">Manage Content</h2>
                <p className="section-subtitle">Add or edit your problem collection</p>
              </div>
            </div>
            
            <AddQuestion onAdd={addQuestion} />
            
            <div style={{ marginTop: '48px', marginBottom: '16px' }}>
              <h3 className="section-title" style={{ fontSize: '20px', marginBottom: '16px' }}>
                Existing Problems
              </h3>
              <ProblemsList 
                topics={topics}
                onToggle={toggleSolved}
                onDelete={deleteQuestion}
                showHeader={false}
              />
            </div>
          </>
        )}

        {activeView === "settings" && (
          <Settings 
            currentUsername={username}
            currentDailyTarget={dailyLimit}
            onSave={handleSaveSettings}
          />
        )}

        {activeView === "stats" && (
          <div className="section-header">
             <div className="header-info">
              <h1 className="section-title">Analytics</h1>
              <p className="section-subtitle">Visualize your learning progress</p>
            </div>
            <div className="coming-soon-badge">Coming Soon</div>
          </div>
        )}
      </main>

      <RightSidebar 
        calendarData={calendarData} 
        isOpen={isRightSidebarOpen} 
        dailyGoal={dailyLimit}
        completedToday={getSolvedTodayCount()}
      />
    </div>
  );
}
