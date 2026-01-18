const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dbPath = path.join(__dirname, 'leetcode.db');
const db = new Database(dbPath);

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS questions (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    difficulty TEXT,
    topic TEXT,
    solved INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS solved_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    question_id INTEGER,
    solved_date TEXT,
    FOREIGN KEY (question_id) REFERENCES questions(id)
  );
`);

// Seed initial data if table is empty
const count = db.prepare('SELECT COUNT(*) as count FROM questions').get();
if (count.count === 0) {
  const questionsFile = path.join(__dirname, '../data/questions.json');
  const topicsData = JSON.parse(fs.readFileSync(questionsFile, 'utf-8'));
  
  const insert = db.prepare(
    'INSERT INTO questions (id, title, difficulty, topic) VALUES (?, ?, ?, ?)'
  );
  
  const insertMany = db.transaction((topicsData) => {
    for (const topicGroup of topicsData) {
      for (const problem of topicGroup.problems) {
        insert.run(problem.id, problem.title, 'Medium', topicGroup.topic);
      }
    }
  });
  
  insertMany(topicsData);
  console.log('Database seeded with initial questions');
}

module.exports = db;
