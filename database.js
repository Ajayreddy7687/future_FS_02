const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const bcrypt = require('bcrypt');

const DB_PATH = './crm.sqlite';

let db;

async function setupDatabase() {
    db = await open({
        filename: DB_PATH,
        driver: sqlite3.Database
    });

    await db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE,
            password TEXT
        );

        CREATE TABLE IF NOT EXISTS leads (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            source TEXT DEFAULT 'Website Form',
            status TEXT DEFAULT 'New',
            notes TEXT DEFAULT '',
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    `);

    // Create default admin if not exists
    const admin = await db.get('SELECT * FROM users WHERE email = ?', 'admin@crm.com');
    if (!admin) {
        const hashedPassword = await bcrypt.hash('password123', 10);
        await db.run('INSERT INTO users (email, password) VALUES (?, ?)', ['admin@crm.com', hashedPassword]);
        console.log('Default admin created: admin@crm.com / password123');
    }
    
    console.log('Database initialized successfully.');
    return db;
}

function getDb() {
    return db;
}

module.exports = { setupDatabase, getDb };
