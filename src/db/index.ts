import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import { migrate } from 'drizzle-orm/better-sqlite3/migrator'
import { sql } from 'drizzle-orm'
import * as schema from './schema'

const sqlite = new Database('sqlite.db')
export const db = drizzle(sqlite, { schema })

// Initialize the database with proper migrations
sqlite.exec(`
  -- Create projects table
  CREATE TABLE IF NOT EXISTS projects (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  -- Create todos table or add project_id column if it doesn't exist
  CREATE TABLE IF NOT EXISTS todos (
    id TEXT PRIMARY KEY,
    text TEXT NOT NULL,
    completed INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  -- Add project_id column if it doesn't exist (for migration)
  PRAGMA table_info(todos);
`)

// Check if project_id column exists, if not add it
try {
  const columns = sqlite.prepare("PRAGMA table_info(todos)").all() as any[]
  const hasProjectId = columns.some((col: any) => col.name === 'project_id')
  
  if (!hasProjectId) {
    console.log('Adding project_id column to todos table...')
    sqlite.exec(`
      ALTER TABLE todos ADD COLUMN project_id TEXT REFERENCES projects(id);
    `)
  }
} catch (error) {
  console.error('Error checking/adding project_id column:', error)
}

// Create default project and update existing todos
sqlite.exec(`
  -- Create a default project if none exists
  INSERT OR IGNORE INTO projects (id, name) VALUES ('default', 'Default Project');
  
  -- Set default project for todos that don't have one
  UPDATE todos SET project_id = 'default' WHERE project_id IS NULL;
`)

export { schema }