const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const mongoose = require('mongoose');

const dbPath = path.join(__dirname, 'foundr_ai.db');

// SQLite Setup
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('❌ SQLite Database error:', err.message);
  } else {
    console.log('✅ Connected to SQLite database at:', dbPath);
    initializeSQLiteDatabase();
  }
});

function initializeSQLiteDatabase() {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS founders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        session_id TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        github_username TEXT,
        primary_expertise TEXT NOT NULL,
        years_experience INTEGER DEFAULT 0,
        location TEXT,
        availability TEXT,
        looking_for TEXT,
        industries_interested TEXT,
        bio TEXT,
        avatar_emoji TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS startups (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        founder_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        problem_statement TEXT,
        description TEXT,
        industry TEXT,
        stage TEXT,
        ai_analysis TEXT,
        required_roles TEXT,
        tech_stack TEXT,
        complexity TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (founder_id) REFERENCES founders(id)
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS matches (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        founder_a_id INTEGER NOT NULL,
        founder_b_id INTEGER NOT NULL,
        startup_id INTEGER NOT NULL,
        match_score REAL,
        reason TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (founder_a_id) REFERENCES founders(id),
        FOREIGN KEY (founder_b_id) REFERENCES founders(id),
        FOREIGN KEY (startup_id) REFERENCES startups(id)
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS interactions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        founder_id INTEGER NOT NULL,
        match_id INTEGER NOT NULL,
        action TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (founder_id) REFERENCES founders(id),
        FOREIGN KEY (match_id) REFERENCES matches(id)
      )
    `);

    console.log('⚡ SQLite database tables initialized');
  });
}

// MongoDB Setup (Optional / Dual DB)
if (process.env.MONGODB_URI) {
  const mongoOptions = {
    serverSelectionTimeoutMS: 5000
  };
  mongoose.connect(process.env.MONGODB_URI, mongoOptions)
    .then(() => console.log('🍃 MongoDB Atlas Connected Successfully for User:', process.env.MONGODB_USER))
    .catch(err => console.warn('⚠️ MongoDB Atlas connection note (SQLite active as primary engine):', err.message));
}

// SQLite Helper Functions returning Promises
const run = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, changes: this.changes });
    });
  });
};

const get = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

const all = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

module.exports = {
  db,
  mongoose,
  run,
  get,
  all
};
