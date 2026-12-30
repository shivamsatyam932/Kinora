CREATE TABLE IF NOT EXISTS accounts(id TEXT PRIMARY KEY,email TEXT UNIQUE NOT NULL, name TEXT NOT NULL, password_hash TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS communities(id TEXT PRIMARY KEY,invite TEXT UNIQUE NOT NULL, state TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS memberships(account_id TEXT NOT NULL REFERENCES accounts(id),community_id TEXT NOT NULL REFERENCES communities(id),role TEXT NOT NULL, PRIMARY KEY(account_id,community_id));
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS sessions(id TEXT PRIMARY KEY,account_id TEXT,community_id TEXT,demo_state TEXT NOT NULL,expires INTEGER NOT NULL);
